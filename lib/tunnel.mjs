// cloudflared 隧道：把本机代理暴露成公网 https URL
//
// 两种模式：Quick（随机 trycloudflare.com，零配置）| Named（用户自带 Token + 固定域名，重启不变）。
//
// 手机在任何网络都能访问。公网一律要求访问密码（dsh web 能执行代码，请勿泄露二维码/URL）。

import { spawn, execSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { mkdir, access, chmod, rm, stat, rename, open } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import { createWriteStream } from 'node:fs';

// 快速隧道 URL：https://<随机子域>.trycloudflare.com
// (?!api\.) 负向前瞻排除保留子域 api（issue #32）：某些 cloudflared 版本/网络环境下
// 进程输出会先出现 https://api.trycloudflare.com（Cloudflare API 注册地址），原正则
// [a-z0-9-]+ 会把它误当隧道 URL → 设置页/二维码给出 api 地址 → 扫码打开返回
// {"code":10005,"message":"Method Not Allowed"}。api.trycloudflare.com 访问 GET 实测
// 正是该错误体，与 issue 完全一致。
export const QUICK_TUNNEL_URL_RE = /https:\/\/(?!api\.)[a-z0-9-]+\.trycloudflare\.com/i;

// cloudflared 必须直连 Cloudflare 边缘，不能继承本机拦截代理：
// 本机常挂着 HTTP_PROXY/HTTPS_PROXY（指向 127.0.0.1 的本地代理，如 Clash 透明代理/
// 各类代理软件注入的 env），一旦 cloudflared 继承这些变量，隧道边缘数据面会被绕进
// 本地代理而连不上 → 手机端 error 1033（Tunnel error）。TUN 模式卸载、系统级代理关闭
// 都不影响 shell 里的 env 变量，故这里主动剥离，强制 cloudflared 直连。
const PROXY_ENV_KEYS = ['HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'http_proxy', 'https_proxy', 'all_proxy', 'NO_PROXY', 'no_proxy'];

/** 给 cloudflared 子进程用的环境：复制当前环境但剥离所有代理变量，强制直连边缘。 */
export function cloudflaredEnv(extra = {}) {
  const env = { ...process.env, ...extra };
  for (const k of PROXY_ENV_KEYS) delete env[k];
  return env;
}

/** cloudflared 的“快速隧道被 Cloudflare 限流”输出（HTTP 429）。 */
export const QUICK_TUNNEL_RATE_LIMIT_RE = /status\s*429\b|HTTP\s*429\b|\b429\s+too\s+many\s+requests\b/i;

const USAGE_ERROR_RE = /^(?:Incorrect Usage|flag provided but not defined|unknown flag|unknown command)/i;
const FAILURE_LINE_RE = /\b(?:ERR|FTL|error|failed|failure|invalid|not\s+valid|status\s*[45]\d\d|[45]\d\d|timeout|timed out|refused|denied|unauthorized|rate.?limit|too many requests)\b/i;

/** 从尾部挑最多 4 行、总长不超过 limit；超长单行只保留尾部。 */
function tailLines(lines, limit) {
  const out = [];
  let len = 0;
  for (let i = lines.length - 1; i >= 0 && out.length < 4; i--) {
    const line = lines[i];
    const add = (out.length ? 1 : 0) + line.length;
    if (out.length && len + add > limit) break;
    out.unshift(line);
    len += add;
  }
  const text = out.join('\n');
  return text.length > limit ? text.slice(-limit) : text;
}

/**
 * 从 cloudflared 输出里提取最有诊断价值的一段（issue #78）。
 *
 * cloudflared 参数错误（如 "Incorrect Usage: flag provided but not defined"）的
 * 关键信息在输出**开头**，尾部整段都是 usage 帮助文本（对用户没用）；而运行期错误
 * （403 / 协议 / 网络）的关键信息在**尾部**。所以：参数错误取该行，其它仍取尾部。
 * 最多 500 字符，与历史上限一致。
 *
 * 注意：版本横幅本身就有 500+ 字符；旧实现把最后 4 行拼起来再 slice(0,500)，
 * 横幅会把真正的错误行（如 429）挤出截断窗口，用户只看到 “Thank you for trying...”。
 * 现在优先挑真正的错误行，并从尾部截断，保证最新错误一定保留。
 */
export function firstMeaningfulErrorLine(buf) {
  const lines = String(buf ?? '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const usage = lines.find((l) => USAGE_ERROR_RE.test(l));
  if (usage) return usage.slice(0, 500);
  const failures = lines.filter((l) => FAILURE_LINE_RE.test(l));
  return tailLines(failures.length ? failures : lines, 500);
}

/**
 * 快速隧道进程在拿到 URL 前退出的错误。
 *
 * 429 是 Cloudflare 对无账号快速隧道的网络级限流：频繁重试只会延长封禁，
 * 必须给用户可操作的提示，而不是只回显 500 字符的欢迎横幅。
 * @param {string} buf cloudflared 的 stdout+stderr
 * @param {number|null} code 退出码
 */
export function quickTunnelExitError(buf, code) {
  const tail = firstMeaningfulErrorLine(buf);
  if (QUICK_TUNNEL_RATE_LIMIT_RE.test(String(buf ?? ''))) {
    const err = new Error(
      'Cloudflare 正在限流随机域名隧道（HTTP 429）：请等待数分钟至 1 小时后再试；'
      + '频繁重试会延长限流时间。需要稳定地址请改用「固定域名」模式 | '
      + 'Cloudflare is rate-limiting quick tunnels (HTTP 429): wait several minutes to an hour before retrying; '
      + 'repeated attempts extend the limit. Use a named tunnel for a stable hostname.'
      + (tail ? ` | ${tail}` : ''),
    );
    err.code = 'QUICK_TUNNEL_RATE_LIMITED';
    return err;
  }
  return new Error(`cloudflared 退出（code=${code}）${tail ? '：' + tail : ''}`);
}

/**
 * 隧道进程进入 ready 之后的退出追踪：
 * - 继续消费 stdout/stderr，避免 64KB 管道缓冲塞满阻塞 cloudflared；
 * - 只保留末尾输出（滚动窗口），异常退出时交给 Supervisor 判断是否属于
 *   鉴权/参数等致命错误（v4.0 守护器依赖这个 detail）。
 */
function trackTunnelExit(child, exitListeners) {
  let runtimeTail = '';
  const appendRuntimeTail = (chunk) => {
    runtimeTail += String(chunk);
    if (runtimeTail.length > 4096) runtimeTail = runtimeTail.slice(-2048);
  };
  child.stdout?.on('data', appendRuntimeTail);
  child.stderr?.on('data', appendRuntimeTail);
  // 用 close 而不是 exit：exit 可能早于最后一段管道输出到达，导致 runtimeTail
  // 缺掉真正的错误行（429/403 等）。close 在 stdio 全部关闭后才触发。
  child.on('close', (code) => {
    child.stdout?.off('data', appendRuntimeTail);
    child.stderr?.off('data', appendRuntimeTail);
    const detail = runtimeTail ? firstMeaningfulErrorLine(runtimeTail) : '';
    for (const cb of exitListeners) cb(code, detail);
  });
}

function platformBinary() {
  const archMap = { x64: 'amd64', arm64: 'arm64', ia32: '386', arm: 'arm' };
  const a = archMap[process.arch] ?? process.arch;
  const os = process.platform === 'darwin' ? 'darwin' : process.platform === 'win32' ? 'windows' : 'linux';
  return { os, a, ext: os === 'windows' ? '.exe' : '' };
}

/**
 * 候选发布资产名，按优先级排列（issue #45）。
 *
 * cloudflared 现在的发布布局是**按平台分**：
 * - linux：只有裸二进制 `cloudflared-linux-amd64`（没有 .tgz）
 * - darwin：只有 `cloudflared-darwin-<arch>.tgz`
 * - windows：只有 `cloudflared-windows-<arch>.exe`
 *
 * 我们以前给 linux 拼的是 `cloudflared-linux-amd64.tgz`，而它**根本不存在**
 * （GitHub 返回 404），五个镜像全指向同一个 404 地址，于是必然"所有源都不通"
 * —— 表现就是 Linux 服务器上开了公网访问一直报"无法安装"，而 macOS/Windows
 * 一切正常。Linux 下裸二进制还有个额外好处：不用解压，也就不再依赖系统装了
 * `tar`（Alpine / slim 镜像 / 容器里常常没有）。
 *
 * linux 仍把 .tgz 留在候选里作为回退，万一上游改回打包方式也不会直接躺平。
 *
 * @returns {string[]} 资产名列表，越靠前越优先。
 */
export function platformAssets() {
  const { os, a } = platformBinary();
  if (os === 'windows') return [`cloudflared-windows-${a}.exe`];
  if (os === 'darwin') return [`cloudflared-darwin-${a}.tgz`];
  return [`cloudflared-linux-${a}`, `cloudflared-linux-${a}.tgz`];
}

/**
 * cloudflared 下载源。
 * 平台策略：macOS 优先清华 TUNA 镜像的 Homebrew bottle（国内 CDN，实测 ~3MB/s），
 * 拿不到再回退；Linux / Windows 直接走官方源优先（见 downloadCloudflared 里的说明）。
 * 兜底：官方 GitHub + 国内加速源（ghproxy.net / gh.ddlc.top / gh-proxy.com，2026-08
 * 实测可达）。npmmirror（淘宝）没有 cloudflared 镜像（已实测 404）。
 */
const CLOUDFLARED_MIRRORS = [
  (asset) => `https://github.com/cloudflare/cloudflared/releases/latest/download/${asset}`,
  (asset) => `https://ghproxy.net/https://github.com/cloudflare/cloudflared/releases/latest/download/${asset}`,
  (asset) => `https://gh.ddlc.top/https://github.com/cloudflare/cloudflared/releases/latest/download/${asset}`,
  (asset) => `https://gh-proxy.com/https://github.com/cloudflare/cloudflared/releases/latest/download/${asset}`,
];

const TUNA_BOTTLES = 'https://mirrors.tuna.tsinghua.edu.cn/homebrew-bottles/';

/** 多线程分块下载的并发段数（Windows 官方源单线程 ~200KB/s，8 并发 ≈ 1.6MB/s）。 */
const PARALLEL_SEGMENTS = 8;
/** 小于该字节数的文件不值得分块（直接用单线程）。 */
const MIN_PARALLEL_SIZE = 8 * 1024 * 1024;
/** 探针大小：单线程先下这么多测速。 */
const PROBE_SIZE = 2 * 1024 * 1024;
/** 探针测速阈值（bytes/ms）：低于它认为慢网络，切多线程。300KB/s = 0.3。 */
const SLOW_SPEED_THRESHOLD = 0.3;

function hostOf(url) {
  try { return new URL(url).host; } catch { return url; }
}

/** GitHub 最新 release 元数据（拿官方资产 sha256 digest 用）。 */
const GITHUB_RELEASE_API = 'https://api.github.com/repos/cloudflare/cloudflared/releases/latest';

/**
 * 取官方资产的 sha256 摘要（`sha256:<hex>`）。
 *
 * 为什么需要：这条链路上我们最终会 spawn 下载来的二进制。此前唯一的校验是
 * "文件不小于 1MB"，任何镜像返回一个 20MB 的恶意 PE/ELF 都能过——属于供应链
 * 里最致命的一环。GitHub Releases API 自 2025 起为每个资产发布 `digest` 字段，
 * 可以零额外依赖拿到官方哈希（无需另建 checksums 文件）。
 *
 * 只对**官方资产字节**有意义：清华 Homebrew bottle 是 Homebrew 另建的构件，
 * 字节不同，不能拿这个哈希比（见调用处 verifyDigest 标记）。
 *
 * API 不通（企业网/离线/被墙）时返回 null，由调用方降级为「仅尺寸校验 + 明确告警」，
 * 不能因此让首次启动的下载彻底不可用。
 * @returns {Promise<{asset:string, digest:string}|null>}
 */
async function fetchOfficialDigest(asset, signal) {
  try {
    const res = await fetch(GITHUB_RELEASE_API, {
      signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(15_000)]) : AbortSignal.timeout(15_000),
      headers: { 'user-agent': 'dsh-pocket', accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return null;
    const body = await res.json();
    const hit = Array.isArray(body?.assets)
      ? body.assets.find((x) => x?.name === asset && typeof x?.digest === 'string')
      : null;
    return hit ? { asset, digest: hit.digest } : null;
  } catch {
    return null;
  }
}

/** 流式计算文件 sha256（hex）。 */
async function sha256File(path) {
  const { createReadStream } = await import('node:fs');
  const hash = createHash('sha256');
  await pipeline(createReadStream(path), hash);
  return hash.digest('hex');
}

/**
 * 校验已下载文件的 sha256。
 * @param {string} path 文件路径
 * @param {string} expected 期望值，形如 `sha256:<hex>` 或裸 hex
 * @returns {Promise<{ok:boolean, actual:string, expected:string}>}
 */
export async function verifySha256(path, expected) {
  const want = String(expected ?? '').trim().toLowerCase().replace(/^sha256:/, '');
  const actual = await sha256File(path);
  return { ok: want.length === 64 && actual === want, actual, expected: want };
}

/** 合并多个分段文件为一个目标文件（顺序拼接后统一结束）。 */
async function mergeParts(partFiles, dest) {
  const { createReadStream } = await import('node:fs');
  const out = createWriteStream(dest);
  try {
    for (const f of partFiles) {
      await new Promise((resolve, reject) => {
        const rs = createReadStream(f);
        rs.on('error', reject);
        rs.pipe(out, { end: false });
        rs.on('end', resolve);
      });
    }
  } finally {
    await new Promise((r) => out.end(r));
  }
}

/**
 * 下载文件到 dest（自适应）：
 * 1. 服务器不支持 Range 或文件小 → 单线程；
 * 2. 单线程下载探针（PROBE_SIZE）测速——速度够快 → 继续单线程（多线程在部分网络/
 *    服务器上反而更慢，如 GitHub CDN 并发限速）；
 * 3. 探针速度低于阈值（典型慢网络，如 Windows 用户官方源 ~200KB/s）→ 丢弃探针，
 *    改 8 段并发分块（可把 200KB/s 拉到 1.6MB/s）。
 * 返回实际下载字节数。
 */
export async function downloadFile(url, dest, {
  signal,
  segments = PARALLEL_SEGMENTS,
  // 下面是测试用的可调阈值：默认值与生产一致（见常量定义处说明）
  minParallelSize = MIN_PARALLEL_SIZE,
  probeSize = PROBE_SIZE,
  slowSpeedThreshold = SLOW_SPEED_THRESHOLD,
} = {}) {
  // HEAD 探测：Content-Length + Accept-Ranges
  let head = null;
  try { head = await fetch(url, { method: 'HEAD', signal }); } catch { head = null; }
  const len = head ? Number(head.headers.get('content-length') || 0) : 0;
  const acceptsRanges = head ? String(head.headers.get('accept-ranges') || '').toLowerCase() === 'bytes' : false;

  if (!head || !acceptsRanges || len < minParallelSize) {
    // 单线程
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
    return len || 0;
  }

  // 探针测速：单线程下载前 probeSize 字节，计时
  const probeBytes = Math.min(probeSize, len);
  const probeStart = Date.now();
  try {
    const probeRes = await fetch(url, { signal, headers: { Range: `bytes=0-${probeBytes - 1}` } });
    if (!probeRes.ok) throw new Error(`HTTP ${probeRes.status} (probe)`);
    const probeBody = await probeRes.arrayBuffer();
    const probeMs = Date.now() - probeStart;
    const probeSpeed = probeMs > 0 ? probeBytes / probeMs : Infinity; // bytes/ms
    if (probeMs < 500 || probeSpeed >= slowSpeedThreshold) {
      // 够快 → 单线程下完剩余部分（探针字节已拿到，写入 dest）
      const { createWriteStream, createReadStream } = await import('node:fs');
      const w = createWriteStream(dest);
      await new Promise((resolve, reject) => {
        w.on('error', reject);
        w.write(Buffer.from(probeBody));
        w.end(resolve);
      });
      const restRes = await fetch(url, { signal, headers: { Range: `bytes=${probeBytes}-${len - 1}` } });
      if (!restRes.ok) throw new Error(`HTTP ${restRes.status} (rest)`);
      await pipeline(Readable.fromWeb(restRes.body), createWriteStream(dest, { flags: 'a' }));
      return len;
    }
    // 慢 → 丢弃探针，转分块并发（从 0 开始全量分块）
    await rm(dest, { force: true }).catch(() => {});
  } catch (err) {
    await rm(dest, { force: true }).catch(() => {});
    if (!/HTTP|fetch/i.test(String(err?.message ?? ''))) throw err; // 探针网络异常 → 抛给上层换源
    // 探针 HTTP 错误（部分服务器 HEAD 与 GET 行为不一致）→ 直接分块
  }

  // 分块并发
  const parts = [];
  const chunk = Math.ceil(len / segments);
  for (let i = 0; i < segments; i++) {
    const start = i * chunk;
    const end = i === segments - 1 ? len - 1 : Math.min(start + chunk - 1, len - 1);
    if (start > end) break;
    parts.push({ start, end, file: `${dest}.part${i}` });
  }
  try {
    await Promise.all(parts.map(async (p) => {
      const res = await fetch(url, { signal, headers: { Range: `bytes=${p.start}-${p.end}` } });
      if (!res.ok) throw new Error(`HTTP ${res.status} (range ${p.start}-${p.end})`);
      await pipeline(Readable.fromWeb(res.body), createWriteStream(p.file));
    }));
    await mergeParts(parts.map((p) => p.file), dest);
  } finally {
    await Promise.all(parts.map((p) => rm(p.file, { force: true }).catch(() => {})));
  }
  return len;
}

/**
 * 清华 TUNA 镜像的 cloudflared Homebrew bottle URL（国内 CDN，实测 ~3MB/s）。
 * **仅 macOS**——Linux 的 Homebrew bottle 其 ELF 解释器是 `@@HOMEBREW_PREFIX@@`
 * 占位符（需 brew install 时 patchelf 替换），没装 Homebrew 的机器直接 spawn 会
 * ENOENT（issue #22）；Linux 走官方 GitHub 裸二进制（无需解压）+ 加速源。
 * 匹配按 CPU 架构取清华目录里版本号最新的 bottle——Homebrew 构建时部署目标
 * 设得较老、向后兼容，所以旧系统（如 Ventura）也能用新一点的 bottle。
 * 抓目录失败/无匹配 → null（调用方回退 GitHub/加速源，不影响可用性）。
 */
async function tsinghuaBottleUrl({ os, a }) {
  if (os !== 'darwin') return null;
  let res;
  try {
    res = await fetch(TUNA_BOTTLES, { signal: AbortSignal.timeout(20_000) });
  } catch { return null; }
  if (!res.ok) return null;
  let html;
  try { html = await res.text(); } catch { return null; }
  // macOS: arm64_<代号> 或 <代号>（Intel 无前缀），代号白名单排除 linux；Linux: arm64_linux / x86_64_linux
  const MACOS_CODES = 'monterey|ventura|sonoma|sequoia|tahoe';
  const macTag = `${a === 'arm64' ? 'arm64_' : ''}(?:${MACOS_CODES})`;
  const pattern = os === 'darwin'
    ? new RegExp(`cloudflared-([0-9.]+)\\.(${macTag})\\.bottle\\.tar\\.gz`, 'g')
    : new RegExp(`cloudflared-([0-9.]+)\\.${a === 'arm64' ? 'arm64' : 'x86_64'}_linux\\.bottle\\.tar\\.gz`, 'g');
  let best = null;
  let bestV = '';
  for (const m of html.matchAll(pattern)) {
    // 版本号必须按数字段比较：`2025.10.0` 字符串比较小于 `2025.9.1`，会选中旧 bottle。
    if (bestV === '' || compareVersionParts(m[1], bestV) > 0) {
      bestV = m[1];
      // m[2] 是 Homebrew 的 bottle tag（如 arm64_sonoma / ventura），
      // 查官方校验和时要用它做键。
      best = { file: m[0], tag: m[2] };
    }
  }
  return best ? { url: `${TUNA_BOTTLES}${best.file}`, tag: best.tag } : null;
}

/** 按数字段比较点分版本号（返回 >0 表示 a 更新）。 */
function compareVersionParts(a, b) {
  const pa = String(a).split('.').map((n) => Number.parseInt(n, 10) || 0);
  const pb = String(b).split('.').map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d !== 0) return d;
  }
  return 0;
}

/**
 * Homebrew 官方 bottle 校验和（sha256）。bottle 是 Homebrew 自家构建的产物，
 * 与 GitHub Release 二进制哈希不同，不能拿 GitHub 的 digest 去比；正确做法是
 * 用 Homebrew formula API 里对应 tag 的 sha256 校验镜像下载的同一份字节。
 * 拿不到（离线/API 不可达）返回 null，调用方退化为尺寸校验 + 显式告警。
 */
async function fetchHomebrewBottleDigest(tag) {
  if (!tag) return null;
  try {
    const res = await fetch(`https://formulae.brew.sh/api/formula/cloudflared.json`, {
      signal: AbortSignal.timeout(15_000),
      headers: { accept: 'application/json' },
    });
    if (!res.ok) return null;
    const meta = await res.json();
    const entry = meta?.bottle?.stable?.files?.[tag];
    const digest = typeof entry?.sha256 === 'string' ? entry.sha256.trim().toLowerCase() : '';
    return /^[0-9a-f]{64}$/.test(digest) ? digest : null;
  } catch {
    return null;
  }
}

/**
 * 某个下载源应该用哪个 sha256 校验。
 * Homebrew bottle 与 GitHub Release 是两份不同构建，哈希不可互相替代：
 * bottle 源拿不到 Homebrew digest 时必须退化为「只校验尺寸 + 告警」，不能回退到
 * GitHub digest——那会把正品误判成「投毒」直接丢弃（审计实测：formulae.brew.sh
 * 一次不可达，国内镜像就 100% 装不上）。
 * @param {{ expectedDigest?: string|null, digestSource?: 'homebrew'|'github' }} source
 * @param {string|null} officialDigest GitHub Release 的 sha256
 */
export function expectedDigestFor(source, officialDigest) {
  if (source?.expectedDigest) return source.expectedDigest;
  if (source?.digestSource === 'homebrew') return null;
  return officialDigest ?? null;
}

/** 缓存文件的最小合理尺寸：小于它视为镜像错误页 / 半截文件。 */
const MIN_CACHED_BYTES = 1024 * 1024;

/**
 * 同目录唯一临时名。
 *
 * desktop 与 web 可能共享同一个 $DSH_HOME（同一份 cloudflared 缓存）。两边若同时
 * 首次下载，固定名临时文件会被对方截断/删除，最终还可能互相覆盖发布路径。
 * pid + randomUUID 保证每次下载（以及每个进程）独占自己的临时文件。
 */
function uniqueCachePath(dir, prefix, ext = '') {
  return join(dir, `${prefix}-${process.pid}-${randomUUID()}${ext}`);
}

/**
 * 最终缓存是否已经是一个可复用的完整文件。
 *
 * 原子发布保证 final 只会由 rename 出现，读者不会看到半截文件；这里再做一层复核：
 * - 有摘要（官方 digest，或本次下载/解压字节的 sha256）时以摘要为准，最强；
 * - 没有摘要时要求尺寸与本次已校验的下载一致（挡住尺寸不符的残缺文件）；
 * - **摘要和尺寸都没有时一律不复用**（无法证明完整，绝不猜）。
 */
async function reusableBinary(finalPath, { digest = null, size = 0 } = {}) {
  try {
    const st = await stat(finalPath);
    if (!st.isFile() || st.size < MIN_CACHED_BYTES) return false;
    if (digest) return (await verifySha256(finalPath, digest)).ok;
    if (size > 0) return st.size === size;
    return false;
  } catch {
    return false;
  }
}

/**
 * 把已校验的临时文件原子发布到最终路径。
 *
 * 跨进程共享缓存目录时的核心保证：
 * - 最终路径已存在且通过校验（摘要优先，其次尺寸）→ 复用并丢弃自己的临时文件；
 * - 否则同目录 rename（POSIX/Windows 通常都能原子覆盖；目标只读或被锁定时会失败）；
 * - rename 失败时先复核 final：另一进程刚好发布成功 → 复用；
 *   final 是无效残留（旧版本 cp 覆盖 / 半截文件）→ 删除后重试 rename；
 * - **永不 cp 覆盖 final**：final 只能通过 rename 出现，另一个进程不会在写它。
 *
 * @returns {Promise<boolean>} true = 本次发布了新文件，false = 复用了已有文件
 */
async function publishVerified(tempPath, finalPath, opts = {}) {
  if (await reusableBinary(finalPath, opts)) return false;
  let lastErr = null;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      await rename(tempPath, finalPath);
      return true;
    } catch (err) {
      lastErr = err;
      // 竞争窗口：另一个进程可能刚好发布了完整文件
      if (await reusableBinary(finalPath, opts)) return false;
      // final 存在但不是可复用文件（旧版本残留 / 只读 / 非普通文件）：移除后重试
      const st = await stat(finalPath).catch(() => null);
      if (st) await rm(finalPath, { force: true }).catch(() => {});
      await new Promise((r) => setTimeout(r, 25 * (attempt + 1)));
    }
  }
  // 兜底：final 仍存在且通过**完整**校验（摘要/尺寸）才复用；可能正被别的进程
  // 使用、删不掉。绝不为了替换而 cp 覆盖，也绝不因为“文件够大”就复用无法校验的文件。
  if (await reusableBinary(finalPath, opts)) return false;
  throw lastErr ?? new Error(`无法发布 cloudflared 到 ${finalPath} | failed to publish cloudflared`);
}

async function downloadCloudflared(binPath, signal) {
  const { os, a, ext } = platformBinary();
  const dir = dirname(binPath);
  // 每次下载独占临时名：并发进程各写各的，失败也只清理自己的文件。
  const tmpFile = uniqueCachePath(dir, 'cloudflared.download');
  const isWindows = os === 'windows';
  const fetchSignal = signal
    ? AbortSignal.any([signal, AbortSignal.timeout(120_000)])
    : AbortSignal.timeout(120_000);
  // 源的顺序按平台定（issue #45）：
  // - macOS：清华 Homebrew bottle 排第一（国内 CDN 实测 ~3MB/s，给家用网络省几分钟），
  //   拿不到再退回官方源 + 国内加速源。
  // - Linux / Windows：不走 bottle，直接官方源优先。这两类环境网络差异太大
  //   （服务器、容器、 corporate 网络），多一层镜像就多一层失败模式；官方源
  //   拿不到时，再用国内加速源兜底。
  // bottle 与资产名无关，只算一次。
  const bottle = os === 'darwin' ? await tsinghuaBottleUrl({ os, a }).catch(() => null) : null;
  // bottle 是 Homebrew 自家构建，哈希与 GitHub Release 不同；用 Homebrew API 里
  // 对应 tag 的 sha256 校验。拿不到就退回「只校验尺寸 + 显式告警」。
  const bottleDigest = bottle ? await fetchHomebrewBottleDigest(bottle.tag) : null;

  // 逐个资产试（linux 首选裸二进制，.tgz 只是回退），每个资产再逐个源试
  const assets = platformAssets();
  let lastErr = null;
  let usedAsset = null;
  let usedSize = 0;
  let usedDigest = null;

  for (let ai = 0; ai < assets.length && usedAsset === null; ai++) {
    const asset = assets[ai];
    const sources = [];
    if (bottle && asset.endsWith('.tgz')) {
      // digestSource 标明「哈希属于哪个发布方」：bottle 只能比 Homebrew 的 sha256，
      // 不能拿 GitHub 资产的 digest 去比（同一版本但构建产物不同 → 必然不匹配）。
      sources.push({ url: bottle.url, host: 'mirrors.tuna.tsinghua.edu.cn', verifyDigest: true, expectedDigest: bottleDigest, digestSource: 'homebrew' });
    }
    for (const m of CLOUDFLARED_MIRRORS) sources.push({ url: m(asset), host: hostOf(m(asset)), verifyDigest: true });

    // 只有存在「需要 GitHub digest」的源时才查 API：全走 bottle 的 macOS 场景不必打这个请求
    const official = sources.some((s) => s.verifyDigest && !s.expectedDigest)
      ? await fetchOfficialDigest(asset, fetchSignal)
      : null;

    for (let i = 0; i < sources.length; i++) {
      const { url, host, verifyDigest } = sources[i];
      console.log(`⬇️  下载 cloudflared（${asset}，源 ${i + 1}/${sources.length}：${host}）…`);
      try {
        // 多线程分块（官方 GitHub 支持 Range，Windows 50MB 从几分钟降到几十秒）；
        // 不支持 Range 的源自动回退单线程
        await downloadFile(url, tmpFile, { signal: fetchSignal });
        // 尺寸兜底：空文件/极小文件视为下载失败（可能是镜像返回了错误页）
        const st = await stat(tmpFile);
        if (st.size < MIN_CACHED_BYTES) throw new Error(`文件异常小（${st.size} 字节），疑似镜像错误页`);
        // 真实性（供应链）：每个源都校验发布方自己的哈希——
        //  - GitHub 资产 / 转发镜像：GitHub Release 的 sha256；
        //  - 清华 Homebrew bottle：Homebrew formula API 里同 tag 的 sha256。
        // 哈希不可得时只告警不拦截（否则离线/企业网首次安装会彻底失败），
        // 但告警必须显式可见，不能静默降级。
        let attemptDigest = null;
        if (verifyDigest) {
          // Homebrew bottle 与 GitHub Release 是两份不同构建，哈希不可互相替代：
          // bottle 源拿不到 Homebrew digest 时必须退化为「只校验尺寸 + 告警」，
          // 不能回退到 GitHub digest——那会把正品误判成「投毒」直接丢弃（审计实测：
          // formulae.brew.sh 一次不可达，国内镜像就 100% 装不上）。
          const expected = expectedDigestFor(sources[i], official?.digest ?? null);
          if (expected) {
            const got = await verifySha256(tmpFile, expected);
            if (!got.ok) {
              throw new Error(
                `校验失败：sha256 不匹配（期望 ${got.expected.slice(0, 16)}… 实际 ${got.actual.slice(0, 16)}…），`
                + `镜像可能被投毒或文件损坏，已丢弃 | sha256 mismatch`,
              );
            }
            attemptDigest = expected;
          } else {
            console.warn('  ⚠️ 拿不到该源的官方 sha256（GitHub API / Homebrew API 不可达），本次只做了尺寸校验');
          }
        }
        usedAsset = asset;
        usedSize = st.size;
        usedDigest = attemptDigest;
        lastErr = null;
        break; // 下载成功
      } catch (err) {
        lastErr = err;
        await rm(tmpFile, { force: true }).catch(() => {}); // 清掉半截文件
        console.warn(`  ⚠️ 源 ${i + 1} 失败：${err?.message ?? err}，尝试下一个…`);
      }
    }
  }
  if (usedAsset === null) {
    throw new Error(
      `cloudflared 下载失败：所有源都不通（最后错误：${lastErr?.message ?? lastErr}）。`
      + (isWindows
        ? `Windows 可手动安装后重试：winget install cloudflared；或下载 ${assets[0]} 放到 ${dir} 目录 | download failed — try: winget install cloudflared, or put the exe into ${dir}`
        : `也可以自己装好后在 settings.json 写 "cloudflaredPath": "/path/to/cloudflared" 跳过下载（或用环境变量 DSH_POCKET_CLOUDFLARED）；或用包管理器安装：apt/dnf install cloudflared | all mirrors failed — install cloudflared manually and set "cloudflaredPath" in settings.json, or: apt/dnf install cloudflared`),
    );
  }

  const extracted = join(dir, `cloudflared${ext}`);
  const isTgz = usedAsset.endsWith('.tgz');
  // 发布校验摘要：有官方摘要用官方；没有时用本次下载字节的 sha256。
  // 只比尺寸挡不住「同尺寸但内容损坏/陈旧」的 final，字节摘要才可靠。
  let publishDigest = usedDigest;
  if (!isTgz && !publishDigest) {
    try { publishDigest = await sha256File(tmpFile); } catch { publishDigest = null; }
  }
  // 非 tgz：tmpFile 就是同目录唯一 staging，可直接按字节判断能否复用。
  // .tgz 不在解压前复用——归档摘要不等于解压产物摘要，必须解压后按 staging 校验。
  if (!isTgz && await reusableBinary(extracted, { digest: publishDigest, size: usedSize })) {
    await rm(tmpFile, { force: true }).catch(() => {});
    if (!isWindows) await chmod(extracted, 0o755);
    return extracted;
  }
  try {
    // 只有 .tgz 才需要解压：Windows 的 .exe 和 linux 的裸二进制本身就可直接执行
    // （linux 用裸二进制还有个好处——不依赖系统装了 tar，见 platformAssets 的说明）
    if (!isTgz) {
      // tmpFile 本身就是同目录、已校验的唯一 staging → 原子 rename 发布
      await publishVerified(tmpFile, extracted, { digest: publishDigest, size: usedSize });
    } else {
      // 解压到独立临时子目录（bottle 解压产物会占用 cacheDir/cloudflared 这个名字，
      // 直接解压到 dir 会让目标路径变成目录，rename 失败）
      const extractDir = uniqueCachePath(dir, '.extract');
      // 解压出的二进制先搬到同目录唯一 staging，再原子发布；绝不 cp 覆盖 final
      const staging = uniqueCachePath(dir, '.cloudflared.publish', ext);
      await mkdir(extractDir, { recursive: true });
      try {
        await new Promise((resolve, reject) => {
          const child = spawn('tar', ['-xzf', tmpFile, '-C', extractDir], { stdio: 'ignore', windowsHide: true });
          child.once('exit', (code) => code === 0 ? resolve() : reject(new Error(`cloudflared 解压失败（code=${code}）`)));
          // spawn 失败（Alpine / slim 镜像 / 容器里常见：根本没有 tar）时 err.code 是
          // ENOENT，直接抛出来只有一句 "spawn tar ENOENT"，看不出该怎么办
          child.once('error', (err) => reject(
            err?.code === 'ENOENT'
              ? new Error(`系统里没有 tar 命令，无法解压 ${usedAsset} —— 可改用 linux 裸二进制（默认已如此）或手动安装后设置 cloudflaredPath | no tar on this system`)
              : err,
          ));
        });
        // 找真实的二进制**文件**（排除目录）：
        // - GitHub tgz：extractDir/cloudflared
        // - Homebrew bottle（清华）：extractDir/cloudflared/<版本>/bin/cloudflared
        const { readdir } = await import('node:fs/promises');
        let found = null;
        const direct = join(extractDir, `cloudflared${ext}`);
        try { if ((await stat(direct)).isFile()) found = direct; } catch { /* 不存在 */ }
        if (!found) {
          const verDir = join(extractDir, 'cloudflared');
          try {
            const vers = await readdir(verDir);
            for (const v of vers) {
              const bin = join(verDir, v, 'bin', `cloudflared${ext}`);
              try { if ((await stat(bin)).isFile()) { found = bin; break; } } catch { /* 继续 */ }
            }
          } catch { /* 无此目录 */ }
        }
        if (!found) throw new Error('cloudflared 解压成功但未找到二进制 | binary not found after extract');
        // extractDir 就在 dir 下，同一文件系统 → rename 原子搬出，再做原子发布
        await rename(found, staging);
        // 解压产物没有发布方摘要：用 staging 自身的 sha256 + 实际尺寸校验 final，
        // 避免 >=1MB 的陈旧/截断/损坏文件被当成「有效」复用
        const stagingSize = (await stat(staging)).size;
        const stagingDigest = await sha256File(staging);
        await publishVerified(staging, extracted, { digest: stagingDigest, size: stagingSize });
      } finally {
        await rm(extractDir, { recursive: true, force: true }).catch(() => {});
        await rm(staging, { force: true }).catch(() => {});
      }
    }
    if (!isWindows) await chmod(extracted, 0o755);
    return extracted;
  } finally {
    // 无论发布成功/复用/失败，都只清理本次下载自己的临时文件
    await rm(tmpFile, { force: true }).catch(() => {});
  }
}

/** PATH 里是否已有 cloudflared。 */
function cloudflaredOnPath() {
  try {
    // 同样要 windowsHide：detached 宿主下 execSync 会经 cmd.exe 执行 where，
    // 不隐藏会在 Quick Tunnel 自动恢复路径上闪一个可见控制台窗口。
    execSync(process.platform === 'win32' ? 'where cloudflared' : 'command -v cloudflared', { stdio: 'ignore', windowsHide: true });
    return true;
  } catch {
    return false;
  }
}

/**
 * 探测一个文件是否真的能作为 cloudflared 执行（`--version` 退出码 0）。
 *
 * 缓存命中不能只看「文件存在且够大」：12 字节垃圾、下坏的半截文件、别的程序
 * 改名的文件都满足 access()+size，但 spawn 时会 ENOENT/ENOEXEC/非 0。
 * 这里做最终功能校验：任何 error / 超时 / 非 0 都算不可用。
 *
 * @param {string} bin
 * @param {{timeoutMs?: number}} [opts] 仅供测试缩短超时
 * @returns {Promise<boolean>}
 */
export async function probeCloudflaredBinary(bin, { timeoutMs = 5_000 } = {}) {
  return new Promise((resolve) => {
    let settled = false;
    let timer = null;
    // error 与 exit 可能先后到达；settle 保证只结算一次（超时后迟到的 exit 也不会再 resolve）
    const settle = (ok) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      resolve(ok);
    };
    let child;
    try {
      child = spawn(bin, ['--version'], { stdio: 'ignore', windowsHide: true });
    } catch {
      settle(false);
      return;
    }
    timer = setTimeout(() => {
      try { child.kill(); } catch { /* 已退出 */ }
      settle(false);
    }, timeoutMs);
    child.once('error', () => settle(false));
    child.once('exit', (code) => settle(code === 0));
  });
}

/**
 * 缓存文件是否可用：普通文件 + 最小尺寸 + （Linux）排除 Homebrew 占位符 + 实际探测。
 * 只用于缓存命中；DSH_POCKET_CLOUDFLARED 与 PATH 的既有语义不变。
 */
export async function isUsableCachedCloudflared(bin) {
  let st;
  try {
    st = await stat(bin);
  } catch {
    return false;
  }
  if (!st.isFile() || st.size < MIN_CACHED_BYTES) return false;
  // Linux：Homebrew bottle 缓存带 @@HOMEBREW_PREFIX@@ 占位符解释器，spawn 必 ENOENT。
  // 先读头排除，省一次注定失败的 spawn（issue #22）。
  if (process.platform === 'linux') {
    try {
      const fd = await open(bin, 'r');
      try {
        const head = Buffer.alloc(8192);
        await fd.read(head, 0, 8192, 0);
        if (head.includes('@@HOMEBREW_PREFIX@@')) return false;
      } finally {
        await fd.close().catch(() => {});
      }
    } catch { /* 读失败按正常缓存处理 → 交给 probe */ }
  }
  return probeCloudflaredBinary(bin);
}

/** in-flight 下载（单飞）：并发调用复用同一次，防止交错写入损坏 tgz。 */
let downloading = null;

/**
 * 拿一个可用的 cloudflared 路径。
 * 优先：PATH 已有 → 直接用；否则用持久缓存（$DSH_HOME/dsh-pocket/cloudflared），
 * 只有缓存缺失才下载——避免每次开启公网都重新下 20MB。
 */
export { tsinghuaBottleUrl };

export async function resolveCloudflared({ home, onPhase = () => {}, signal } = {}) {
  // 自定义路径（issue #45）：用户可能在 settings.json 写了 cloudflaredPath，
  // 或者在外部注入 process.env.DSH_POCKET_CLOUDFLARED；命中就直接用，绕过
  // PATH 探测与下载（远程 Linux 服务器上下载源不可达时的兜底）。
  const explicit = process.env.DSH_POCKET_CLOUDFLARED;
  if (explicit) {
    try {
      await access(explicit);
      return explicit;
    } catch {
      throw new Error(
        `DSH_POCKET_CLOUDFLARED 指向的路径不可执行：${explicit} | cloudflaredPath is set but not accessible: ${explicit}`,
      );
    }
  }
  if (cloudflaredOnPath()) return 'cloudflared';
  const dshHome = home ?? process.env.DSH_HOME ?? join(homedir(), '.dsh');
  const cacheDir = join(dshHome, 'dsh-pocket', 'bin');
  const { os, a, ext } = platformBinary();
  // 缓存命中，兼容两种文件名（issue #15）：
  // 1) 本插件下载时写入的 bin 名：cloudflared.exe
  // 2) 手动放置的**发布资产名**：cloudflared-windows-amd64.exe（与下载失败的错误提示一致）
  const candidates = [
    join(cacheDir, `cloudflared${ext}`),
    join(cacheDir, `cloudflared-${os}-${a}${ext}`),
  ];
  for (const bin of candidates) {
    if (await isUsableCachedCloudflared(bin)) return bin; // 缓存命中（已通过功能探测）
    const st = await stat(bin).catch(() => null);
    if (!st) continue; // 缓存不存在，静默看下一个候选
    if (!st.isFile()) {
      // 目录/特殊文件会挡住 rename 发布（rename 到目录必失败）；递归清掉。
      console.warn(`dsh-pocket: discarding unusable cloudflared cache entry | 丢弃不可用的 cloudflared 缓存条目：${bin}`);
      await rm(bin, { recursive: true, force: true }).catch(() => {});
      continue;
    }
    // 普通文件但不可用：不删除——它可能是另一进程刚原子发布的有效 final，
    // 删掉会制造竞态。继续看下一个候选；都没有可用缓存时进入下载，
    // 由 publishVerified 按字节校验后原子替换。
    console.warn(`dsh-pocket: ignoring unusable cloudflared cache | 忽略不可用的 cloudflared 缓存：${bin}`);
  }
  await mkdir(cacheDir, { recursive: true });
  if (!downloading) {
    onPhase('downloading'); // 只有真的发起下载才报这个阶段，复用 in-flight 时别把状态刷回去
    downloading = downloadCloudflared(join(cacheDir, `cloudflared${ext}`), signal).finally(() => { downloading = null; });
  }
  return downloading;
}

/**
 * 启动 cloudflared 命名隧道（issue #66：固定公网域名）。
 *
 * 用户在 Cloudflare Zero Trust 后台创建 Tunnel、把域名 ingress 的 Service 指向
 * `http://127.0.0.1:<port>`，复制 Tunnel Token 填进设置页。
 *   - Token 走 `TUNNEL_TOKEN` **环境变量**（不进 argv——长期凭据不该出现在
 *     进程列表/崩溃日志里，issue #66 讨论中的一致意见）；
 *   - URL 固定为用户绑定的域名（cloudflared 输出不打印它），由调用方拼 `https://<域名>`，
 *     所以这里返回 `url: null`；
 *   - 就绪判据是 stderr 出现 `Registered tunnel connection`（边缘连接注册成功即开始服务）。
 * @param {object} opts
 * @param {string} opts.token    Cloudflare Tunnel Token
 * @param {string} [opts.home]   $DSH_HOME（cloudflared 持久缓存）
 * @param {AbortSignal} [opts.signal]
 * @param {(phase:string)=>void} [opts.onPhase] 进度回调：downloading→starting→registering→ready
 * @returns {Promise<{url:null, pid:number, kill:()=>void, onExit:(cb)=>()=>void}>}
 */
export async function startNamedTunnel({ token, home, signal, onPhase = () => {} }) {
  if (typeof token !== 'string' || !token.trim()) {
    throw new Error('请先配置自己的 Tunnel Token | configure your own Tunnel Token first');
  }
  signal?.throwIfAborted();
  const bin = await resolveCloudflared({ home, onPhase, signal });
  signal?.throwIfAborted();
  onPhase('starting');
  // `--protocol auto`：让 cloudflared 连接预检自选传输（quic/http2）。TUN/代理
  // 网络常拦 TCP 7844 而放行 UDP 7844——硬编码 http2 会反复 TLS 超时注册不上
  // 边缘（公网 530），auto 预检失败后自动降级 quic。
  // `--no-autoupdate` 必须在全局位置（子命令之前）：cloudflared 2026.x 移除了
  // `tunnel run` 子命令层级的该 flag，但全局位置仍有效（issue #78）
  const child = spawn(bin, ['--no-autoupdate', 'tunnel', 'run', '--protocol', 'auto'], {
    stdio: ['ignore', 'pipe', 'pipe'],
    // 宿主可能以 detached（无控制台）方式重启；不隐藏会为 cloudflared 新建一个
    // 可见 cmd 窗口（2026-11-04 实测：重启后自动恢复 Quick Tunnel 时弹出）。
    windowsHide: true,
    env: cloudflaredEnv({ TUNNEL_TOKEN: String(token ?? '') }),
  });
  let cleanup = null;
  let rejectErr = null;
  // H1：spawn 失败（缓存二进制损坏等）必须接住，否则 uncaughtException 崩宿主
  child.on('error', (err) => {
    cleanup?.();
    if (!signal?.aborted) onPhase?.('error');
    rejectErr?.(new Error(`cloudflared 启动失败：${err?.message ?? err}（可删除 $DSH_HOME/dsh-pocket/bin 缓存后重试）`));
  });
  onPhase('registering');

  await new Promise((resolve, reject) => {
    let buf = '';
    const onData = (chunk) => {
      buf += String(chunk);
      // 边缘连接注册成功即开始服务（每条连接一行；等第一条就够）
      if (/Registered tunnel connection/i.test(buf)) {
        cleanup();
        onPhase('ready');
        resolve();
      }
    };
    const onClose = (code) => {
      cleanup();
      const tail = firstMeaningfulErrorLine(buf);
      reject(new Error(
        `cloudflared 退出（code=${code}）${tail ? '：' + tail : ''}——请检查 Tunnel Token 是否有效、域名 Service 是否指向本机代理端口 | `
        + `tunnel exited (code=${code})${tail ? ': ' + tail : ''} — check the Tunnel Token and the ingress hostname`,
      ));
    };
    cleanup = () => {
      child.stdout.off('data', onData);
      child.stderr.off('data', onData);
      child.off('close', onClose);
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      // M4：摘掉监听后管道不再消费 → 64KB 缓冲填满会阻塞 cloudflared → 继续吞掉输出
      child.stdout.resume();
      child.stderr.resume();
    };
    const onAbort = () => {
      cleanup();
      child.kill();
      reject(new Error('已取消 | cancelled'));
    };
    const timer = setTimeout(() => {
      cleanup();
      child.kill();
      reject(new Error(
        'cloudflared 启动超时（30s）——请检查 Tunnel Token 是否有效、域名 Service 是否指向本机代理端口，'
        + '以及是否开着代理/VPN（Clash 等 TUN 模式会掐断隧道连接） | timeout — check the token, the ingress hostname, and quit any proxy/VPN (TUN mode)',
      ));
    }, 30_000);

    child.stdout.on('data', onData);
    child.stderr.on('data', onData);
    child.once('close', onClose);
    signal?.addEventListener('abort', onAbort, { once: true });
    rejectErr = reject;
  });

  // M1：隧道进程运行中死亡（崩溃/被杀）→ 通知监听方（service 据此把状态从 ready 打回）；
  // 同时保留末尾输出，供 Supervisor 判断是否属于鉴权/参数等致命错误。
  const exitListeners = new Set();
  trackTunnelExit(child, exitListeners);

  return {
    url: null, // 固定域名由调用方（service）按设置拼 https://<hostname>
    pid: child.pid, // 供 service 写进 tunnel-auto marker，重启后据此清扫孤儿进程
    kill: () => {
      try { child.kill(); } catch { /* 忽略 */ }
    },
    /** 注册「进程已退出」回调，返回取消函数。 */
    onExit: (cb) => {
      exitListeners.add(cb);
      return () => exitListeners.delete(cb);
    },
  };
}

/**
 * 启动 cloudflared 快速隧道（Quick Tunnel），返回随机公网 URL。
 *
 * 这是零配置路径：不需要 Cloudflare 账号、域名或 Tunnel Token。cloudflared 会分配
 * 一个临时 `https://<随机子域>.trycloudflare.com`，关闭/重启后地址即失效。
 * 公网仍必须密码保护（dsh web 能执行代码）。
 *
 * @param {object} opts
 * @param {number} opts.port  本机代理端口
 * @param {string} [opts.host] 代理监听地址（默认 127.0.0.1；0.0.0.0/:: 自动改用 loopback）
 * @param {string} [opts.home] $DSH_HOME（cloudflared 持久缓存）
 * @param {AbortSignal} [opts.signal]
 * @param {(phase:string)=>void} [opts.onPhase] 进度回调：downloading→starting→registering→ready
 * @returns {Promise<{url:string, pid:number, kill:()=>void, onExit:(cb)=>()=>void}>}
 */
export async function startQuickTunnel({ port, host = '127.0.0.1', home, signal, onPhase = () => {} }) {
  const bin = await resolveCloudflared({ home, onPhase, signal });
  signal?.throwIfAborted();
  onPhase('starting');
  // --host 指定非通配监听地址时，cloudflared 必须连同一个地址；0.0.0.0/:: 用 loopback。
  const rawHost = String(host || '127.0.0.1').trim();
  const targetHost = ['0.0.0.0', '::', '::0', '[::]', '[::0]', ''].includes(rawHost) ? '127.0.0.1' : rawHost;
  const target = targetHost.includes(':') && !targetHost.startsWith('[') ? `[${targetHost}]` : targetHost;
  // 与命名隧道一致使用 --protocol auto：让 cloudflared 预检自选 quic/http2。
  // 国内/企业网常屏蔽 UDP 7844，硬编码 http2/TCP 7844 同样可能失效；auto 会自动降级。
  // `--no-autoupdate` 必须在全局位置（子命令之前，见 issue #78 同款修复）。
  const child = spawn(bin, ['--no-autoupdate', 'tunnel', '--url', `http://${target}:${port}`, '--protocol', 'auto'], {
    stdio: ['ignore', 'pipe', 'pipe'],
    // 同命名隧道：detached 宿主下避免新建可见控制台窗口。
    windowsHide: true,
    env: cloudflaredEnv(),
  });
  // H1：spawn 失败（缓存二进制损坏等）必须接住，否则 uncaughtException 崩宿主
  let cleanup = null;
  let rejectErr = null;
  child.on('error', (err) => {
    cleanup?.();
    if (!signal?.aborted) onPhase?.('error');
    rejectErr?.(new Error(`cloudflared 启动失败：${err?.message ?? err}（可删除 $DSH_HOME/dsh-pocket/bin 缓存后重试）`));
  });
  onPhase('registering');

  const url = await new Promise((resolve, reject) => {
    let buf = '';
    const onData = (chunk) => {
      buf += String(chunk);
      const m = buf.match(QUICK_TUNNEL_URL_RE);
      if (m) {
        cleanup();
        onPhase('ready');
        resolve(m[0]);
      }
    };
    const onClose = (code) => {
      cleanup();
      // 带上 cloudflared 自己的输出（参数错误显示开头、运行期错误显示尾部），
      // 否则「code=1」用户无从排查（issue #65 / #78）；429 还要映射成限流提示。
      reject(quickTunnelExitError(buf, code));
    };
    cleanup = () => {
      child.stdout.off('data', onData);
      child.stderr.off('data', onData);
      child.off('close', onClose);
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      // M4：摘掉监听后管道不再消费 → 64KB 缓冲填满会阻塞 cloudflared → 继续吞掉输出
      child.stdout.resume();
      child.stderr.resume();
    };
    const onAbort = () => {
      cleanup();
      child.kill();
      reject(new Error('已取消 | cancelled'));
    };
    const timer = setTimeout(() => {
      cleanup();
      child.kill();
      reject(new Error(
        'cloudflared 启动超时（30s）——请检查是否开着代理/VPN（Clash 等 TUN 模式会掐断隧道连接），退出代理后重试 | '
        + 'timeout — if you run a proxy/VPN (Clash etc., TUN mode), it can block the tunnel; quit it and retry',
      ));
    }, 30_000);

    child.stdout.on('data', onData);
    child.stderr.on('data', onData);
    child.once('close', onClose);
    signal?.addEventListener('abort', onAbort, { once: true });
    rejectErr = reject;
  });

  // M1：隧道进程运行中死亡（崩溃/被杀）→ 通知监听方（service 据此把状态从 ready 打回）；
  // 同时保留末尾输出，供 Supervisor 判断是否属于鉴权/参数等致命错误。
  const exitListeners = new Set();
  trackTunnelExit(child, exitListeners);

  return {
    url,
    pid: child.pid, // 供 service 写进 tunnel-auto marker，重启后据此清扫孤儿进程
    kill: () => {
      try { child.kill(); } catch { /* 忽略 */ }
    },
    /** 注册「进程已退出」回调，返回取消函数。 */
    onExit: (cb) => {
      exitListeners.add(cb);
      return () => exitListeners.delete(cb);
    },
  };
}
