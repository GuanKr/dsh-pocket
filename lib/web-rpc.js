// dsh-pocket Web RPC（loopback-only）：设置页 ⇄ Host 的手机访问通道
//
// 兼容两条路径：
//   1. dsh v0.1.5-alpha.1+（client-connection inject 收缩为 ['credentials']，
//      rpc.handle 内部访问 owner.webServer 必抛 "cannot get property without inject"）
//      → 直接挂到本插件 inject 的 webServer 上，逐分支复刻 Connection /api 传输语义。
//   2. 旧版 dsh / 无 webServer 服务（headless）→ 回退 ctx.connection.rpc.handle(...)。

import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import QRCode from 'qrcode';
import { POCKET_RPC_CHANNEL, POCKET_ENDPOINTS, redactStatus } from '../client/api.js';

/** 单次读取上限：4 MB，避免把大文件塞进剪贴板 / 内存。 */
const FILE_READ_MAX = 4 * 1024 * 1024;

/** RPC 请求体上限：8 MB。dsh-pocket 的所有 endpoint 都是小控制 JSON（status / 隧道开关 /
 *  自定义密码等），不存在大载荷；413 直接拒绝避免无界缓冲。 */
const POCKET_RPC_BODY_MAX = 8 * 1024 * 1024;

/** endpoint 段字符（与 dsh-client-connection 的 ENDPOINT_SEGMENT_PATTERN 对齐）。 */
const ENDPOINT_SEGMENT_PATTERN = /^[A-Za-z0-9_$.-]+$/;

/** client-request 信封校验失败时使用的兜底 rpcId（与 dsh 内部 INVALID_REQUEST_RPC_ID 对齐）。 */
const INVALID_REQUEST_RPC_ID = 'invalid-request';

// ---------- fileRead 权限边界（issue #17 审计修正） ----------
// 手机「复制文件内容」能读主机任意文件，一旦聊天内容里出现一段「像路径」的文字，
// 用户点一下复制就把它读进手机剪贴板——提示注入 → 任意文件读取的通路是通的。
// 两道闸：
//   1) 凭据/密钥类路径一律拒绝（不依赖环境，永远生效）；
//   2) 能枚举出工作区时，只允许读工作区内的文件。
// 枚举不到工作区服务（旧版 dsh / headless）时退化为「仅凭据拒绝」，
// 避免因为服务形状差异把功能整体打死。
const SENSITIVE_DIR_NAMES = new Set(['.ssh', '.aws', '.gnupg', '.kube', '.dsh', '.password-store', '.docker']);
const SENSITIVE_FILE_NAMES = new Set([
  '.git-credentials', '.netrc', '_netrc', '.npmrc', '.pypirc', '.pgpass', '.htpasswd',
  'id_rsa', 'id_dsa', 'id_ecdsa', 'id_ed25519', 'token', 'token-lan', 'credentials',
  // 审计补充：这些也都是「拿到就等于拿到某套系统的钥匙」的文件名。
  'deploy_key', 'hosts.yml', 'hosts.yaml', 'secrets.yml', 'secrets.yaml',
  'service-account.json', 'gcp-service-account.json', 'azure-credentials.json',
]);
const SENSITIVE_FILE_RE = /^(?:\.env(?:\..+)?|.+\.(?:pem|key|pfx|p12|jks|keystore|ppk|kdbx))$/i;

/** 路径是否落在凭据/密钥类位置（只看路径形状，不访问文件系统）。 */
function isSensitivePath(abs) {
  const parts = String(abs).split(/[\\/]+/).filter(Boolean).map((p) => p.toLowerCase());
  if (parts.some((p) => SENSITIVE_DIR_NAMES.has(p))) return true;
  const base = parts[parts.length - 1] ?? '';
  return SENSITIVE_FILE_NAMES.has(base) || SENSITIVE_FILE_RE.test(base);
}

/** 收集工作区根目录。
 *
 * 返回值带两个信号，供调用方区分「确实没有工作区服务（旧版 dsh / headless，功能
 * 退化为仅凭据拦截）」与「服务在、但枚举失败/形状不对（必须 fail-closed）」。
 * 旧实现把所有异常都吞成空数组，于是 `list()` 抛错、返回 `{value:[]}` 之外的
 * 形状、或插件 fiber 未激活时，工作区边界会**悄悄整体失效**，只剩文件名黑名单
 * ——审计用 mock ctx 复现了任意文本文件可读（deploy_key、gcp-service-account.json）。
 */
async function workspaceRoots(ctx) {
  const roots = new Set();
  let serviceSeen = false;
  let failed = false;
  const add = (value) => {
    if (typeof value === 'string' && value.trim()) roots.add(path.resolve(value));
  };
  for (const key of ['workspaces', 'workspaceRegistry']) {
    let svc;
    try {
      svc = ctx?.get?.(key);
    } catch {
      // strict get 对未激活 fiber 会抛错：当作「服务存在但不可用」，不能当成没有。
      failed = true;
      continue;
    }
    if (!svc) continue;
    serviceSeen = true;
    try {
      const list = typeof svc.list === 'function' ? await svc.list() : svc.list;
      if (Array.isArray(list)) {
        for (const workspace of list) add(workspace?.cwd ?? workspace?.root ?? workspace?.path);
      } else if (Array.isArray(list?.value)) {
        for (const workspace of list.value) add(workspace?.cwd ?? workspace?.root ?? workspace?.path);
      } else {
        // 既不是数组也没有 value 数组：形状变了，边界不可信。
        failed = true;
      }
    } catch {
      failed = true;
    }
  }
  return { roots: [...roots], serviceSeen, failed };
}

/** 是否在某个根目录内（path.relative 判前缀，避免 C:\foo 误匹配 C:\foobar）。 */
function isInsideRoot(root, abs) {
  const rel = path.relative(root, abs);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

/**
 * 会话自己记录的工作目录（header.cwd，主机侧权威值）。
 *
 * 客户端传上来的 cwd 只是「手机猜的」：多工作区下 mobile-apply 的
 * getWorkspaceCwd 取的是 workspaces.list 的第一项，跟当前会话没有关系，
 * 于是 B 会话里点 A 项目的相对路径会被解析到别处（读错文件或直接报找不到）。
 * 会话 id 是客户端确实知道的，cwd 由主机按 id 查回来，来源才对得上。
 * 查不到（旧会话/已删除/服务缺失）返回 null，调用方再退回客户端传值。
 */
async function sessionCwdOf(ctx, sessionId) {
  if (typeof sessionId !== 'string' || sessionId === '') return null;
  const pick = (candidate) => (typeof candidate === 'string' && path.isAbsolute(candidate)
    ? path.resolve(candidate)
    : null);
  for (const key of ['sessions', 'sessionRegistry']) {
    let svc;
    try { svc = ctx?.get?.(key); } catch { continue; }
    if (!svc) continue;
    try {
      const live = typeof svc.get === 'function' ? await svc.get(sessionId) : undefined;
      const cwd = pick(live?.header?.cwd ?? live?.cwd);
      if (cwd !== null) return cwd;
    } catch { /* 该会话不在本进程 / 服务形状不同 */ }
    try {
      const stored = typeof svc.stat === 'function' ? await svc.stat(sessionId) : undefined;
      const cwd = pick(stored?.header?.cwd ?? stored?.cwd);
      if (cwd !== null) return cwd;
    } catch { /* 持久化层不可用 */ }
  }
  return null;
}

const LOOPBACK_HOSTNAMES = new Set(['127.0.0.1', 'localhost', '::1']);

/** 从 Host 头取主机名。IPv6 必须先去方括号：`[::1]:3080`.split(':')[0] 得到的是 `[`。 */
function hostNameOf(host) {
  const raw = String(host ?? '').trim().toLowerCase();
  if (raw.startsWith('[')) {
    const end = raw.indexOf(']');
    return end > 0 ? raw.slice(1, end) : raw;
  }
  return raw.replace(/:\d+$/, '');
}

/** 127.0.0.0/8 整段都算 loopback（与 proxy.mjs 的 isLoopbackHost / classifyHost 保持一致）。 */
function isLoopbackHostName(name) {
  return LOOPBACK_HOSTNAMES.has(name) || /^127(?:\.\d{1,3}){3}$/.test(name);
}

/**
 * 从 `${channel}/<endpoint>` 路径里取出 endpoint，段非法时返回 undefined。
 * 与 dsh-client-connection 的 endpointFromPath 字段对字段一致。
 */
function endpointFromPath(channel, pathname) {
  if (!pathname.startsWith(`${channel}/`)) return undefined;
  const endpoint = pathname.slice(channel.length + 1);
  if (endpoint.split('/').some((seg) => seg === '' || seg === '.' || seg === '..' || !ENDPOINT_SEGMENT_PATTERN.test(seg))) {
    return undefined;
  }
  return endpoint;
}

/** 构造 server-response JSON 串（与 dsh-client-connection 的 fullResponse 字段对齐）。 */
function serverResponseJson(rpcId, result) {
  return JSON.stringify({ type: 'server-response', rpcId, result });
}

/**
 * 旧版 dsh / 无 connection.requestRejection 时的最小信任栅栏：仅放行 loopback Host，
 * 拒 cross-site fetch 与 Origin 不匹配（与 isTrustedApiRequest 的 loopback 分支对齐）。
 * 新版 dsh 走 ctx.connection.requestRejection(req)（401/403 都在那里），本函数只是兜底。
 */
export function isTrustedLoopbackRequest(req) {
  const host = req.headers?.host;
  if (!host) return false;
  if (!isLoopbackHostName(hostNameOf(host))) return false;
  if (req.headers['sec-fetch-site'] === 'cross-site') return false;
  const origin = req.headers.origin;
  if (origin === undefined) return true;
  try { return new URL(origin).host === host; } catch { return false; }
}

const MOBILE_CHUNK_FILE_URL = new URL('../client/client.mobile.js', import.meta.url);

/**
 * 把 RPC handler 包装成 fetch-shaped handler，逐分支复刻 dsh-client-connection 的
 * rpcFetchHandler：404（非 POST / 无 endpoint）、415（content-type）、400（非 JSON）、
 * gateway/bad-request（信封非法 / method 与 endpoint 不匹配）、500（handler 抛错），
 * 成功返回 server-response JSON（200）。wire 协议与原 /api 通道逐字节一致。
 * 同时为 DSH 0.2.0–0.2.1（尚无 require.async）提供 GET/HEAD `${channel}/client.mobile.js` 分块资源兜底。
 */
function pocketFetchHandler(channel, handler, log) {
  return {
    async fetch(request) {
      const pathname = new URL(request.url).pathname;
      if ((request.method === 'GET' || request.method === 'HEAD') && pathname === `${channel}/client.mobile.js`) {
        try {
          const chunkBuf = await fs.readFile(MOBILE_CHUNK_FILE_URL);
          return new Response(request.method === 'HEAD' ? null : chunkBuf, {
            status: 200,
            headers: {
              'content-type': 'application/javascript; charset=utf-8',
              'cache-control': 'no-cache',
            },
          });
        } catch {
          return new Response('not found', { status: 404 });
        }
      }
      const endpoint = endpointFromPath(channel, pathname);
      if (request.method !== 'POST' || endpoint === undefined) {
        return new Response('not found', { status: 404 });
      }
      const mediaType = request.headers.get('content-type')?.split(';', 1)[0]?.trim().toLowerCase();
      if (mediaType !== 'application/json') {
        return new Response('content type must be application/json', { status: 415 });
      }
      let body;
      try {
        body = await request.json();
      } catch {
        return new Response('body is not JSON', { status: 400 });
      }
      // 最小信封校验（不依赖 @deepseek-ai/dsh-host-apiproxy 的 clientRequestSchema，
      // 形状稳定：{ rpcId: string, method: string, payload?: any }）。
      const rpcId = body && typeof body.rpcId === 'string' ? body.rpcId : INVALID_REQUEST_RPC_ID;
      const method = body && typeof body.method === 'string' ? body.method : null;
      if (rpcId === INVALID_REQUEST_RPC_ID || method === null) {
        return new Response(
          serverResponseJson(INVALID_REQUEST_RPC_ID, {
            ok: false,
            error: { code: 'bad-request', message: 'invalid client-request message', details: { issues: [] } },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      if (method !== endpoint) {
        return new Response(
          serverResponseJson(rpcId, {
            ok: false,
            error: {
              code: 'bad-request',
              message: `method ${JSON.stringify(method)} does not match endpoint ${JSON.stringify(endpoint)}`,
              details: { issues: [] },
            },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      try {
        // 第 4 个参数：来源分级（loopback / lan / public），由代理按不可伪造的
        // 源地址写入；直连本机（无代理）时没有该头，按 loopback 处理。
        const origin = request.headers.get('x-dsh-pocket-origin');
        const result = await handler(endpoint, body.payload, request.signal, origin);
        return new Response(serverResponseJson(rpcId, result), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      } catch (err) {
        log.error?.('dsh-pocket: rpc %s failed | RPC 失败: %s', endpoint, err?.message ?? err);
        // 内部错误文本（含绝对路径、上游消息）不进响应：已认证客户端也不需要它，
        // 而未认证者连不到这里（路由前有 requestRejection）。
        return new Response('handler failure', { status: 500 });
      }
    },
  };
}

/**
 * node:http 请求 → fetch-shaped handler → node:http 响应的桥接。
 * 与 dsh-client-connection 的 bridge 行为一致：
 *   - res.close 时若响应未结束 → abort（client 主动断开不再等 handler）；
 *   - 声明 content-length 超 maxBodyBytes → 413 + 销毁 socket；
 *   - 流式读取超 maxBodyBytes → 413 + 销毁 socket（防无界缓冲）；
 *   - 把请求头里 string 值原样传给 fetch handler（数组头被丢弃，与原实现一致）；
 *   - 响应 body 流式回写，遇背压等 drain / close。
 */
async function pocketHttpBridge(req, res, fetchHandler, maxBodyBytes) {
  const abort = new AbortController();
  res.on('close', () => { if (!res.writableEnded) abort.abort(); });

  const declaredLen = req.headers['content-length'];
  if (declaredLen !== undefined && Number(declaredLen) > maxBodyBytes) {
    res.writeHead(413, { connection: 'close' });
    res.end();
    req.destroy();
    return;
  }
  const chunks = [];
  let received = 0;
  let tooLarge = false;
  for await (const chunk of req) {
    received += chunk.length;
    if (received > maxBodyBytes) { tooLarge = true; break; }
    chunks.push(chunk);
  }
  if (tooLarge) {
    res.writeHead(413, { connection: 'close' });
    res.end();
    req.destroy();
    return;
  }

  const url = `http://${req.headers.host ?? '127.0.0.1'}${req.url}`;
  const init = {
    method: req.method ?? 'GET',
    headers: Object.fromEntries(
      Object.entries(req.headers).filter(([, v]) => typeof v === 'string'),
    ),
    signal: abort.signal,
  };
  if (chunks.length > 0) init.body = Buffer.concat(chunks);
  // 畸形请求目标（端口越界、非法绝对形式）会让 Request 构造抛错——回 bad-request
  // 信封，别让异常穿透桥接函数崩掉宿主请求回调。
  let request;
  try {
    request = new Request(url, init);
  } catch (err) {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(serverResponseJson(INVALID_REQUEST_RPC_ID, {
      ok: false,
      error: { code: 'bad-request', message: `invalid request target: ${err?.message ?? err}`, details: { issues: [] } },
    }));
    return;
  }

  let response;
  try {
    response = await fetchHandler.fetch(request);
  } catch (err) {
    // handler 抛错不能穿出路由回调：那会变成未处理拒绝，宿主请求回调里没人接。
    // 与 handler 侧一致：错误细节只进日志，不进响应体。
    if (!res.headersSent) {
      res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
      res.end('bridge failure');
    } else {
      try { res.destroy(); } catch { /* 已断开 */ }
    }
    return;
  }
  try {
    const headers = Object.fromEntries(response.headers.entries());
    // 不写 content-length（流式响应长度未知），交由 Node 自动分块。
    res.writeHead(response.status, headers);
    if (response.body === null) { res.end(); return; }
    for await (const chunk of response.body) {
      if (!res.write(chunk)) {
        await new Promise((resolve) => {
          const done = () => { res.off('drain', done); res.off('close', done); resolve(); };
          res.once('drain', done);
          res.once('close', done);
        });
      }
      if (res.writableEnded) break;
    }
    res.end();
  } catch (err) {
    // 流式回写中途失败（上游中断 / 客户端断开）：能补状态码就补，已发头则直接断开。
    if (!res.headersSent) {
      try {
        res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
        // 内部错误细节只进日志，不回给客户端（与顶层 handler failure 一致）
        res.end('bridge failure');
      } catch { /* 忽略 */ }
    } else {
      try { res.destroy(); } catch { /* 忽略 */ }
    }
  }
}

/**
 * 直接把 /dsh-pocket 通道挂到插件自己 inject 的 webServer 上。
 * 返回 disposer（同步或异步均可调用），返回 null 表示环境无 webServer（调用方应回退 rpc.handle）。
 *
 * 行为分支与 dsh-client-connection 的 register() /api 路由 1:1 对齐：
 *   - connection.requestRejection(req) 可用时（dsh v0.1.5-alpha.1+）→ 走它，
 *     401 unauthorized / 403 forbidden 都在那里判定（浏览器 cookie + Host/Origin 栅栏）；
 *   - 不可用时（旧版 dsh）→ 用 isTrustedLoopbackRequest 兜底，仅做 loopback 信任栅栏，
 *     浏览器 cookie 认证旧版本就没有，行为与原 rpc.handle({authority:'loopback'}) 一致；
 *   - 之后交给 pocketHttpBridge + pocketFetchHandler，复刻 /api 的 4xx/5xx/200 分支。
 */
function mountPocketWebRoute(ctx, { channel, handler, log }) {
  const webServer = ctx?.webServer;
  if (!webServer || typeof webServer.register !== 'function') return null;
  // 必须持有 connection 本体并以**方法形式**调用 requestRejection（issue #117）：
  // dsh 的 HostConnectionService.requestRejection 是类方法，内部读 this.trustedHosts /
  // this.browserAuth。先把方法抽成裸函数（`const fn = ctx.connection.requestRejection`）
  // 再调用会丢失 this → TypeError → 被下面的 catch 兜底成 403，于是**任何**请求
  // （本机、带会话 cookie 的浏览器、移动端）都被判 forbidden，设置页 status RPC 全挂
  // （用户可见症状：局域网区块一直显示「代理未就绪…」，公网隧道开启报 403）。
  // dsh 自己的 /api 路由也是以方法形式调用的（见 client-connection 的 register()）；
  // 本仓库 lib/index.js 处理 authenticatedUrl 时同样用 fn.call(ctx.connection, ...) 绑定。
  // 等价写法：requestRejection.call(ctx.connection, req)（issue #117 报告者的建议）。
  const connection = ctx?.connection;
  const fetchHandler = pocketFetchHandler(channel, handler, log);
  const route = {
    kind: 'prefix',
    path: channel,
    auth: 'required',
    handler: async (req, res, peer) => {
      // DSH 0.2.2+ 依据 auth: 'required' 在路由分发前完成鉴权并注入 Peer；
      // peer === undefined 时为 DSH 0.2.0–0.2.1 或单测桩，走既有 requestRejection / loopback 栅栏。
      if (peer === undefined) {
        let rejection;
        if (typeof connection?.requestRejection === 'function') {
          try { rejection = connection.requestRejection(req); } catch { rejection = 403; }
        } else if (!isTrustedLoopbackRequest(req)) {
          rejection = 403;
        }
        if (rejection !== undefined) {
          res.writeHead(rejection, { 'content-type': 'text/plain; charset=utf-8' });
          res.end(rejection === 401 ? 'unauthorized' : 'forbidden');
          return;
        }
      }
      await pocketHttpBridge(req, res, fetchHandler, POCKET_RPC_BODY_MAX);
    },
  };
  const registered = webServer.register(route);
  // register 可能返回 disposer、Promise<disposer> 或 undefined（仅写入路由表）。
  // 统一规整成「可幂等调用的清理函数」。
  const cleanup = typeof registered === 'function'
    ? () => { try { registered(); } catch { /* 已清理 */ } }
    : (registered && typeof registered.then === 'function')
      ? (() => { let done = false; return async () => { if (done) return; done = true; try { const d = await registered; if (typeof d === 'function') d(); } catch { /* 已清理 */ } }; })()
      : () => {};
  return cleanup;
}

function ok(value) {
  return { ok: true, value };
}

/**
 * 构造符合 DSH rpcErrorSchema 的错误（按 code 的 discriminated union，
 * details 必填且分分支定形；'internal' 不在合法 code 集合里）。
 */
function fail(code, message) {
  if (code === 'cancelled') return { ok: false, error: { code: 'cancelled', message, details: {} } };
  // forbidden：跨通道操作（公网访客动局域网 PIN/开关）要能和普通参数错误区分，
  // 否则客户端只能把「没有权限」当「参数不对」展示。
  if (code === 'forbidden') {
    return { ok: false, error: { code: 'forbidden', message, details: { issues: [{ message }] } } };
  }
  // 其余一律归入 bad-request（issues 是自由数组）
  return { ok: false, error: { code: 'bad-request', message, details: { issues: [{ message }] } } };
}

/** 各平台停止 dsh web 进程的命令（Windows 没有 lsof/kill）。 */
export function killHint(port) {
  if (process.platform === 'win32') {
    return `netstat -ano | findstr :${port}（找 LISTENING 的 PID）→ taskkill /PID <PID> /F`;
  }
  return `lsof -ti :${port} | xargs kill -9`;
}

/** 注册 /dsh-pocket 逻辑通道（仅本机 loopback 可调）。
 * 优先直接挂到本插件 inject 的 webServer 上（dsh v0.1.5-alpha.1+ 兼容路径），
 * 不可用时回退 ctx.connection.rpc.handle（旧版 dsh 兼容路径）。
 * wire 协议两条路径完全一致：client-request → handler → server-response。 */
export function installPocketRpc(ctx, { service, log = console, desktop = false, version = null, cache = null, restart = null, restartNotice = null, getToken = null, getLanToken = null, refreshLanToken = null, getLanAuthEnabled = null, setLanAuthEnabled = null, getLanEnabled = null, setLanEnabled = null, getMobileRightbarEnabled = null, setMobileRightbarEnabled = null, getMobilePinchZoomEnabled = null, setMobilePinchZoomEnabled = null, getMobileFontSize = null, setMobileFontSize = null, getMobileFilePreviewEnabled = null, setMobileFilePreviewEnabled = null, getLanIpOverride = null, setLanIpOverride = null, getPinCustom = null, setCustomPin = null, pinWriteWarning = null, getTunnelConfig = null, setTunnelConfig = null, resetPocket = null, deviceStore = null, pairing = null, encodeQr = null }) {
  const pocketRpcHandler = async (endpoint, payload = {}, signal, originHeader = null) => {
    if (signal?.aborted) return fail('cancelled', 'The request was cancelled.');
    // 来源分级只信代理写入的头；缺省（本机直连 dsh web / 旧宿主）按 loopback。
    const origin = originHeader === 'public' || originHeader === 'lan' ? originHeader : 'loopback';

    // status 响应：服务状态 + 重启提示 + 停止命令 + 桌面端标志 + 公网/局域网访问密码 + 已授权设备 + 偏好开关
    const statusPayload = async () => {
      let notice = null;
      try { notice = (await restartNotice?.()) ?? null; } catch { notice = null; }
      const s = await service.status();
      return ok({
        ...redactStatus(s),
        desktop,
        origin,
        restartNotice: notice,
        killHint: killHint(s.dshPort ?? 3080),
        // 公网 PIN 只回给本机（loopback）客户端
        accessToken: origin === 'loopback' ? (getToken?.() ?? null) : null,
        // 局域网 PIN 只回给本机/局域网客户端
        lanToken: origin === 'public' ? null : (getLanToken?.() ?? null),
        lanAuthEnabled: getLanAuthEnabled?.() ?? true,
        lanEnabled: getLanEnabled?.() ?? true,
        mobileRightbarEnabled: getMobileRightbarEnabled?.() ?? true,
        mobilePinchZoomEnabled: getMobilePinchZoomEnabled?.() ?? false,
        mobileFontSize: getMobileFontSize?.() ?? 0,
        mobileFilePreviewEnabled: getMobileFilePreviewEnabled?.() ?? true,
        publicPinCustom: getPinCustom?.('public') ?? false,
        lanPinCustom: getPinCustom?.('lan') ?? false,
        tunnelConfig: getTunnelConfig?.() ?? { mode: 'quick', hostname: '', tokenSet: false },
        devices: origin === 'public' ? [] : (deviceStore?.listDevices?.() ?? []),
        cache: cache?.stats?.() ?? null,
      });
    };

    try {
      if (endpoint === POCKET_ENDPOINTS.status) {
        return await statusPayload();
      }
      if (endpoint === POCKET_ENDPOINTS.lanTokenRefresh) {
        // 公网客户端刷新局域网 PIN：既不该看到它，更不该换掉它（会把正在用的
        // 局域网设备踢下线，且公网访客本来就不是局域网通道的主人）。
        if (origin === 'public') return fail('forbidden', '公网访问不能操作局域网密码 | LAN PIN is not available over the tunnel');
        const fresh = refreshLanToken?.() ?? null;
        if (!fresh) return fail('bad-request', '局域网密码刷新不可用 | LAN PIN refresh unavailable');
        return ok({ lanToken: fresh });
      }
      if (endpoint === POCKET_ENDPOINTS.lanAuthSetEnabled) {
        if (origin === 'public') return fail('forbidden', '公网访问不能修改局域网密码开关 | LAN PIN switch is local-only');
        const enabled = setLanAuthEnabled?.(payload?.on === true);
        if (enabled === undefined) return fail('bad-request', '局域网密码开关不可用 | LAN PIN switch unavailable');
        return ok({ lanAuthEnabled: enabled });
      }
      if (endpoint === POCKET_ENDPOINTS.lanSetEnabled) {
        if (origin === 'public') return fail('forbidden', '公网访问不能开关局域网入口 | LAN access switch is local-only');
        const enabled = setLanEnabled?.(payload?.on === true);
        if (enabled === undefined) return fail('bad-request', '局域网访问开关不可用 | LAN access switch unavailable');
        return ok({ lanEnabled: enabled });
      }
      if (endpoint === POCKET_ENDPOINTS.mobileRightbarSetEnabled) {
        const enabled = setMobileRightbarEnabled?.(payload?.on === true);
        if (enabled === undefined) return fail('bad-request', '手机端右边栏开关不可用 | mobile right sidebar switch unavailable');
        return ok({ mobileRightbarEnabled: enabled });
      }
      if (endpoint === POCKET_ENDPOINTS.mobilePinchZoomSetEnabled) {
        const enabled = setMobilePinchZoomEnabled?.(payload?.on === true);
        if (enabled === undefined) return fail('bad-request', '手机端捏合缩放开关不可用 | mobile pinch-zoom switch unavailable');
        return ok({ mobilePinchZoomEnabled: enabled });
      }
      if (endpoint === POCKET_ENDPOINTS.mobileFontSetSize) {
        try {
          const size = setMobileFontSize?.(payload?.size ?? 0);
          if (size === undefined) return fail('bad-request', '手机端字号设置不可用 | mobile font-size setting unavailable');
          return ok({ mobileFontSize: size });
        } catch (err) {
          return fail('bad-request', err?.message ?? String(err));
        }
      }
      if (endpoint === POCKET_ENDPOINTS.mobileFilePreviewSetEnabled) {
        const enabled = setMobileFilePreviewEnabled?.(payload?.on === true);
        if (enabled === undefined) return fail('bad-request', '手机端文件预览开关不可用 | mobile file preview switch unavailable');
        return ok({ mobileFilePreviewEnabled: enabled });
      }
      if (endpoint === POCKET_ENDPOINTS.pairingIssue) {
        if (origin !== 'loopback') {
          return fail('forbidden', '仅允许在电脑本机签发扫码配对码 | pairing tickets can only be issued on localhost');
        }
        if (!pairing || typeof pairing.issue !== 'function') {
          return fail('bad-request', '扫码配对服务不可用 | pairing service unavailable');
        }
        const channel = payload?.channel === 'public' ? 'public' : 'lan';
        const s = await service.status();
        const baseUrl = channel === 'public'
          ? (s?.tunnelUrl ?? null)
          : (getLanEnabled?.() !== false ? (s?.lanUrl ?? null) : null);
        if (!baseUrl) {
          return fail('bad-request', '当前通道未就绪，无法生成配对码 | channel URL unavailable');
        }
        const issued = pairing.issue({ channel, baseUrl });
        const qr = typeof encodeQr === 'function'
          ? await encodeQr(issued.url)
          : await QRCode.toDataURL(issued.url, { margin: 1, width: 240 });
        return ok({
          channel,
          ticket: issued.ticket,
          url: issued.url,
          qr,
          expiresAt: issued.expiresAt,
          ttlMs: issued.ttlMs,
        });
      }
      if (endpoint === POCKET_ENDPOINTS.devicesList) {
        if (origin === 'public') {
          return fail('forbidden', '公网访客不可查看设备列表 | device list is local-only');
        }
        return ok({ devices: deviceStore?.listDevices?.() ?? [] });
      }
      if (endpoint === POCKET_ENDPOINTS.devicesRename) {
        if (origin === 'public') {
          return fail('forbidden', '公网访客不可管理设备 | device management is local-only');
        }
        const id = typeof payload?.id === 'string' ? payload.id.trim() : '';
        if (!id) return fail('bad-request', '缺少设备 ID | missing device id');
        if (!deviceStore?.renameDevice) return fail('bad-request', '设备管理服务不可用 | device store unavailable');
        const device = deviceStore.renameDevice(id, payload?.name ?? '');
        if (!device) return fail('bad-request', '设备不存在或已移除 | device not found');
        return ok({ device, devices: deviceStore.listDevices() });
      }
      if (endpoint === POCKET_ENDPOINTS.devicesRevoke) {
        if (origin === 'public') {
          return fail('forbidden', '公网访客不可撤销设备 | device revocation is local-only');
        }
        const id = typeof payload?.id === 'string' ? payload.id.trim() : '';
        if (!id) return fail('bad-request', '缺少设备 ID | missing device id');
        if (!deviceStore?.revokeDevice) return fail('bad-request', '设备管理服务不可用 | device store unavailable');
        deviceStore.revokeDevice(id);
        return ok({ revoked: true, devices: deviceStore.listDevices() });
      }
      if (endpoint === POCKET_ENDPOINTS.devicesRevokeAll) {
        if (origin === 'public') {
          return fail('forbidden', '公网访客不可撤销设备 | device revocation is local-only');
        }
        if (!deviceStore?.revokeAllDevices) return fail('bad-request', '设备管理服务不可用 | device store unavailable');
        const channel = payload?.channel === 'lan' || payload?.channel === 'public' ? payload.channel : undefined;
        const res = deviceStore.revokeAllDevices({ channel });
        return ok({ removed: res?.removed ?? 0, devices: deviceStore.listDevices() });
      }
      if (endpoint === POCKET_ENDPOINTS.lanSetOverride) {
        if (origin === 'public') return fail('forbidden', '公网访问不能修改局域网地址 | LAN address is local-only');
        // 返回完整 status：前端 setStatus(await call(...)) 直接替换 status 对象，
        // 若只返回 { lanIpOverride } 会丢掉 accessToken/lanToken/tunnelUrl 等字段，
        // 且 lanUrl/二维码不会随新 IP 刷新（PR #47 的客户端写法依赖完整 status）。
        try {
          const ip = setLanIpOverride?.(payload?.ip ?? '');
          if (ip === undefined) return fail('bad-request', '局域网地址设置不可用 | LAN address setting unavailable');
          return await statusPayload();
        } catch (err) {
          return fail('bad-request', err?.message ?? String(err));
        }
      }
      if (endpoint === POCKET_ENDPOINTS.pinSetCustom) {
        const which = payload?.which === 'public' || payload?.which === 'lan' ? payload.which : null;
        if (!which) return fail('bad-request', '未知密码类型 | unknown PIN kind');
        // 公网通道只能改自己的密码：局域网 PIN 归局域网/本机管，公网访客改它
        // 等于把同一 WiFi 下的其他设备踢下线（审计 F3 的横向版本）。
        if (origin === 'public' && which !== 'public') {
          return fail('forbidden', '公网访问不能修改局域网密码 | LAN PIN is local-only');
        }
        try {
          const pin = setCustomPin?.(which, payload?.value);
          if (pin === undefined) return fail('bad-request', '自定义密码不可用 | custom PIN unavailable');
          // 写盘失败仍会用内存值继续服务，但必须让设置页知道「重启后会变」，
          // 否则用户以为改成功了，重启后再也登不上。
          const warning = pinWriteWarning?.(which) ?? null;
          return ok({ which, pin, custom: Boolean(getPinCustom?.(which)), persisted: warning === null, ...(warning === null ? {} : { warning }) });
        } catch (err) {
          return fail('bad-request', err?.message ?? String(err));
        }
      }
      if (endpoint === POCKET_ENDPOINTS.tunnelSetConfig) {
        // 公网访客不能改隧道配置：它能写 tunnelToken/hostname，等于把隧道
        // 指向任意 Cloudflare 账号（劫持/钓鱼），或直接停掉主人的公网入口。
        if (origin === 'public') return fail('forbidden', '公网访问不能修改隧道配置 | tunnel config is local-only');
        // 命名隧道配置（issue #66）：{ mode, hostname, token }——token 只写不读，
        // 留空表示保持不变（undefined 不覆盖）；返回完整 status 供前端直接替换。
        if (!setTunnelConfig) return fail('bad-request', '隧道配置不可用 | tunnel config unavailable');
        try {
          // 隧道正在跑：改完配置必须用新 Token/域名重启，否则 status 会同时返回
          // 「旧的 tunnelUrl + 新的 hostname」——二维码指向一个已经不对的域名。
          // 「运行中」不仅是 ready：首次下载 / 启动 / 注册阶段也必须算，否则用户在这段时间
          // 切换模式只会落盘配置，实际隧道仍按旧 mode 跑完，造成设置与公网入口不一致。
          // reconnecting 同样算：否则 Supervisor 会继续用旧模式重连。
          const st = typeof service.status === 'function' ? await service.status() : null;
          const activePhase = ['downloading', 'starting', 'registering', 'ready', 'reconnecting']
            .includes(String(st?.tunnelState?.phase ?? ''));
          const wasRunning = Boolean(st?.tunnelRunning) || activePhase;
          setTunnelConfig({ mode: payload?.mode, hostname: payload?.hostname, token: payload?.token });
          try {
            // 配置变化时无条件先停：状态快照可能恰好落在「尚未进入 starting」的窗口，
            // 此时仅凭 wasRunning 会漏掉 in-flight 启动，旧 mode 的隧道稍后仍会 ready。
            // 先 abort 旧模式；标记删除失败不阻塞新配置启动（startTunnel 会重写标记）。
            await service.stopTunnel().catch(() => {});
            if (wasRunning) await service.startTunnel();
          } catch (err) {
            // 配置已经落盘，只是用新配置起不来（Token/域名错误、网络不通）。
            // 返回 status 让前端显示 tunnelState.error，不回滚用户刚保存的配置。
            void err;
          }
          return await statusPayload();
        } catch (err) {
          return fail('bad-request', err?.message ?? String(err));
        }
      }
      if (endpoint === POCKET_ENDPOINTS.pocketReset) {
        if (origin === 'public') return fail('forbidden', '公网访问不能恢复出厂设置 | factory reset is local-only');
        if (payload?.confirm !== true) {
          return fail('bad-request', '恢复出厂设置需要确认 | factory reset requires confirmation');
        }
        if (!resetPocket) return fail('bad-request', '恢复出厂设置不可用 | factory reset unavailable');
        try {
          let stopWarning = null;
          try {
            await service.stopTunnel();
          } catch (err) {
            stopWarning = err?.message ?? String(err);
          }
          pairing?.clear?.();
          const result = resetPocket() ?? {};
          const warnings = [
            ...(Array.isArray(result?.warnings) ? result.warnings : []),
            ...(stopWarning ? [stopWarning] : []),
          ];
          const out = await statusPayload();
          if (warnings.length > 0 && out?.ok) out.value.resetWarnings = warnings;
          return out;
        } catch (err) {
          return fail('bad-request', err?.message ?? String(err));
        }
      }
      if (endpoint === POCKET_ENDPOINTS.cacheStats) {
        return ok({ cache: cache?.stats?.() ?? null });
      }
      if (endpoint === POCKET_ENDPOINTS.cacheClear) {
        const freed = cache?.clear?.() ?? null;
        return ok({ cache: cache?.stats?.() ?? null, freedBytes: freed?.freedBytes ?? 0 });
      }
      if (endpoint === POCKET_ENDPOINTS.tunnelStart) {
        if (origin === 'public') return fail('forbidden', '公网访问不能启停隧道 | tunnel control is local-only');
        if (payload?.disclaimer !== true) {
          return fail('bad-request', '开启公网前请先阅读并勾选安全免责声明 | please accept the security disclaimer before enabling public access');
        }
        await service.startTunnel();
        return await statusPayload();
      }
      if (endpoint === POCKET_ENDPOINTS.tunnelStop) {
        if (origin === 'public') return fail('forbidden', '公网访问不能启停隧道 | tunnel control is local-only');
        let stopWarning = null;
        try {
          await service.stopTunnel();
        } catch (err) {
          // 隧道已停，但自动恢复标记删不掉：必须告诉用户，否则重启后会「自己又开了」。
          stopWarning = err?.message ?? String(err);
        }
        pairing?.clear?.({ channel: 'public' });
        const res = await statusPayload();
        if (stopWarning && res.ok) res.value.stopWarning = stopWarning;
        return res;
      }
      if (endpoint === POCKET_ENDPOINTS.version) {
        // 只报本地事实：current = 磁盘上 package.json 的版本，loaded = 本进程启动时
        // 加载的版本，两者不等即「装好了但还没重启」。插件不再探测 npm registry，
        // 也不再代跑 dsh plugin update——更新契约只有重跑 add 一条（见 README）。
        return ok({ current: version?.current?.() ?? null, loaded: version?.loaded?.() ?? null });
      }
      if (endpoint === POCKET_ENDPOINTS.fileRead) {
        // 移动端「复制文件内容」（issue #17）：手机点复制按钮 → 主机读文件正文返回。
        // 路径三种形态：
        //   - 绝对路径：直接用；
        //   - ~/ 开头：展开为用户 HOME；
        //   - 相对路径：相对「该会话自己的工作目录」优先，其次「客户端传入的
        //     cwd」，最后「DSH 主机进程 cwd = 工作目录」。会话 cwd 由主机按
        //     payload.sessionId 查回（header.cwd），是唯一与「这条消息属于哪个
        //     项目」有因果关系的来源；客户端那个 cwd 在多工作区下可能整个是
        //     别的项目。安全边界同既有 RPC：仅本机/隧道经 PIN 可达，
        //     等同于你自己操作这台机器。
        const pathArg = payload?.path;
        if (typeof pathArg !== 'string') return fail('bad-request', '缺少文件路径 | missing path');
        const raw = pathArg.trim();
        if (!raw) return fail('bad-request', '缺少文件路径 | missing path');
        const ws = await workspaceRoots(ctx);
        const roots = ws.roots;
        // fail-closed：服务在但枚举不出来（抛错 / 形状变了 / 一个工作区都没开）时，
        // 不能把边界当成「没有限制」。旧行为是 roots 为空即跳过边界检查。
        if (ws.failed || (ws.serviceSeen && roots.length === 0)) {
          return fail('bad-request', '无法确定工作区边界，已拒绝读取 | workspace boundary unavailable');
        }
        const isInsideAny = (p) => roots.some((root) => isInsideRoot(root, p));
        let abs;
        try {
          if (/^~[/\\]?/.test(raw)) {
            // 去掉 ~ 及其后的可选斜杠，再相对 HOME 解析
            abs = path.resolve(os.homedir(), raw.replace(/^~[/\\]?/, ''));
          } else if (path.isAbsolute(raw)) {
            abs = path.resolve(raw);
          } else {
            const sessionCwd = await sessionCwdOf(ctx, payload?.sessionId);
            const base = sessionCwd
              ?? (typeof payload?.cwd === 'string' && payload.cwd ? payload.cwd : process.cwd());
            abs = path.resolve(base, raw);
            // 客户端 cwd 可能为空、也可能不是当前工作区（多工作区/手机端缓存）：
            // 相对路径再按各工作区根解析一次，这是「复制文件内容」最常见的失败场景。
            // 但只在没有会话 cwd 时才做——有权威来源时按目录名撞运气只会读错文件。
            if (sessionCwd === null && roots.length > 0 && !isInsideAny(abs)) {
              const hit = roots.map((root) => path.resolve(root, raw)).find((candidate) => isInsideAny(candidate));
              if (hit) abs = hit;
            }
          }
        } catch {
          return fail('bad-request', '路径非法 | invalid path');
        }
        // 权限边界必须先于存在性检查：否则错误信息（文件不存在/是目录）本身
        // 就成了「这个路径存不存在」的探测器。
        if (isSensitivePath(abs)) {
          return fail('bad-request', '该路径属于凭据/密钥类文件，已拒绝读取 | refusing to read a credential file');
        }
        if (roots.length > 0 && !isInsideAny(abs)) {
          return fail('bad-request', '仅允许读取工作区内的文件 | only files inside a workspace can be copied');
        }
        // 上面的词法边界只作用于用户写的路径；文件本身可能是符号链接/目录联接，
        // 指向工作区外的机密。真实路径与边界校验必须先于 fs.stat，防止通过错误文案
        // 差异（不存在 / 是目录 / 文件过大）泄漏工作区外目标的元数据。
        let real;
        try {
          real = await fs.realpath(abs);
        } catch {
          const linkTarget = await fs.readlink(abs).catch(() => null);
          if (typeof linkTarget === 'string' && linkTarget.length > 0) {
            const targetAbs = path.resolve(path.dirname(abs), linkTarget);
            if (isSensitivePath(targetAbs)) {
              return fail('bad-request', '该路径属于凭据/密钥类文件，已拒绝读取 | refusing to read a credential file');
            }
            if (roots.length > 0 && !isInsideAny(targetAbs)) {
              return fail('bad-request', '仅允许读取工作区内的文件 | only files inside a workspace can be copied');
            }
          }
          return fail('bad-request', '文件不存在 | file not found');
        }
        if (isSensitivePath(real)) {
          return fail('bad-request', '该路径属于凭据/密钥类文件，已拒绝读取 | refusing to read a credential file');
        }
        if (roots.length > 0) {
          let realRoots = [];
          try {
            realRoots = (await Promise.all(roots.map((root) => fs.realpath(root).catch(() => null))))
              .filter((root) => typeof root === 'string' && root !== '');
          } catch { realRoots = []; }
          const insideReal = realRoots.some((root) => isInsideRoot(root, real));
          if (!insideReal) {
            return fail('bad-request', '仅允许读取工作区内的文件 | only files inside a workspace can be copied');
          }
        }
        let stat;
        try {
          stat = await fs.stat(real);
        } catch {
          return fail('bad-request', '文件不存在 | file not found');
        }
        if (stat.isDirectory()) return fail('bad-request', '这是目录，不是文件 | it is a directory');
        if (stat.size > FILE_READ_MAX) {
          return fail('bad-request', `文件过大（${(stat.size / 1024 / 1024).toFixed(1)} MB），无法复制 | file too large`);
        }
        let buf;
        try {
          // 用真实路径打开，避免检查后路径被换成指向别处的链接
          buf = await fs.readFile(real);
        } catch (err) {
          return fail('bad-request', '读取失败 | read failed');
        }
        // 二进制检测：前 8KB 含 NUL 字节即视为二进制，文本复制无意义。
        if (buf.subarray(0, 8192).includes(0)) {
          return fail('bad-request', '二进制文件，无法复制文本 | binary file');
        }
        return ok({ content: buf.toString('utf8'), path: real, size: stat.size });
      }
      if (endpoint === POCKET_ENDPOINTS.restart) {
        if (origin === 'public') {
          return fail('forbidden', '公网访问不能重启主机，请在局域网或本机操作 | host restart is local-only');
        }
        // 桌面端：重启由 DSH Desktop 管理，这里关闭（不删除，仅禁用）
        if (desktop) return fail('bad-request', '桌面版重启由 DSH Desktop 管理，已在此环境停用 | restart is managed by DSH Desktop here');
        if (!restart) return fail('bad-request', '重启不可用 | restart unavailable');
        const result = restart();
        // 重启拉起失败（helper 都没 spawn 出来）→ 如实报错，别让 UI 误报成功
        if (!result || result.helperPid == null) {
          return fail('bad-request', `重启失败：${result?.error ?? '未知'} | restart failed`);
        }
        const dshPort = service.dshPort ?? 3080;
        return ok({ ...result, hint: `重启后进程在后台运行；如需停止：${killHint(dshPort)}` });
      }
      return fail('bad-request', `Unknown endpoint: ${endpoint}`);
    } catch (err) {
      log.error?.('dsh-pocket: rpc %s failed | RPC 失败: %s', endpoint, err?.message ?? err);
      return fail('bad-request', err?.message ?? String(err));
    }
  };

  // 优先路径：直接挂到本插件 inject 的 webServer 上（dsh v0.1.5-alpha.1+）。
  // 该路径下 ctx.connection 仅用于 requestRejection（401/403 完整栅栏），即使
  // client-connection 已不再 inject webServer，本插件自己 inject 的 webServer 也照常工作。
  const directMount = mountPocketWebRoute(ctx, { channel: POCKET_RPC_CHANNEL, handler: pocketRpcHandler, log });
  if (directMount) return directMount;

  // 回退路径：旧版 dsh（无 webServer 服务，如 headless / 测试 fixture）走 rpc.handle。
  // { authority: 'loopback' } 旧版用、新版 Connection 从未消费，保留向后兼容。
  if (!ctx?.connection?.rpc?.handle) {
    log.warn?.('dsh-pocket: DSH Host Connection RPC unavailable — settings tab disabled | 无 Connection RPC，设置页不可用');
    return () => {};
  }
  // 回退路径没有 HTTP 请求上下文，拿不到代理写的来源分级头（`x-dsh-pocket-origin`），
  // 只能按 loopback 处理。这类宿主（0.1.5 之前 / 裁剪构建）上「公网访客看不到局域网
  // PIN」的加固不生效：能过代理 PIN 校验的人本来就能执行本机代码，与 README 的
  // 「PIN 持有者等同本机操作者」承诺一致。这里显式告警（无论 webServer 是否存在都打，
  // 便于排障时确认降级原因），并保持 loopback 语义以免把旧宿主机主自己的设置页锁死。
  log.warn?.('dsh-pocket: webServer.register unavailable — pocket RPC falls back to loopback origin (older DSH host) | 宿主缺少 webServer.register，设置页按本机来源降级');
  return ctx.connection.rpc.handle(POCKET_RPC_CHANNEL, pocketRpcHandler, { authority: 'loopback' });
}
