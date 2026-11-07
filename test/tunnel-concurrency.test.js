// cloudflared 下载的跨进程并发测试。
//
// 背景：desktop 与 web 可能共享同一个 $DSH_HOME（同一份 cloudflared 缓存）。
// 旧实现把下载写到固定临时名 cloudflared.download，最终发布失败时还会用 cp
// 直接覆盖最终路径；两个进程同时首次下载时会互相截断/删除/覆盖。
//
// 这里用两个真实子进程 + 本地 HTTP server + stub fetch（把外网 URL 重写到本地）
// 并发跑 resolveCloudflared。断言：
// 1) 两个进程各用唯一临时名（旧固定名实现会红）；
// 2) 两者都拿到同一个完整最终文件，缓存目录无 .download / .part / staging 残留；
// 3) 后发布者复用先发布者的完整文件（旧实现会覆盖成后到者 → 红）；
// 4) 一个进程下载失败只清理自己的临时文件，不破坏另一个进程的下载；
// 5) .tgz 解压路径同样用唯一 extractDir/staging + 原子发布；
// 6) 发布时遇到无效残留（尺寸不符 / 同尺寸垃圾 / tgz 垃圾）会按字节原子替换；
// 7) Windows 只读 final 触发 rename EPERM → rm → retry；锁定 final 无法替换时必须失败，
//    fallback 不得复用无法校验的文件。
//
// 注意：Windows 的 rename 通常能覆盖已存在文件（MoveFileEx REPLACE_EXISTING），
// 只有目标只读/被锁定时才失败——这正是 rm 回退与 fallback 测试要覆盖的场景。
//
// 全程只访问 127.0.0.1，不碰外网。

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { chmod, copyFile, link, mkdtemp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';

import { platformAssets, resolveCloudflared } from '../lib/tunnel.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const TUNNEL_MODULE_URL = pathToFileURL(join(HERE, '..', 'lib', 'tunnel.mjs')).href;
const EXT = process.platform === 'win32' ? '.exe' : '';
const FINAL_NAME = `cloudflared${EXT}`;

// 子进程脚本：stub fetch 把 cloudflared 镜像 URL 重写到本地 server，然后调用
// resolveCloudflared；结果以 __RESULT__ 前缀写到 stdout。
const CHILD_CODE = [
  "const { pathToFileURL } = await import('node:url');",
  'const tunnelUrl = process.env.TUNNEL_MODULE_URL;',
  'const localBase = process.env.LOCAL_BASE;',
  'const home = process.env.TEST_HOME;',
  "const child = process.env.CHILD_ID || '';",
  "if (process.env.FORCE_PLATFORM) Object.defineProperty(process, 'platform', { value: process.env.FORCE_PLATFORM, configurable: true });",
  'const origFetch = globalThis.fetch;',
  'globalThis.fetch = (input, init) => {',
  "  const raw = typeof input === 'string' ? input : String((input && input.url) || input);",
  '  if (raw.startsWith(localBase)) return origFetch(raw, init);',
  "  if (raw.includes('api.github.com')) {",
  "    return Promise.resolve(new Response(JSON.stringify({ assets: [] }), { status: 200, headers: { 'content-type': 'application/json' } }));",
  '  }',
  "  if (/github\\.com\\/cloudflare\\/cloudflared|ghproxy\\.net|gh\\.ddlc\\.top|gh-proxy\\.com/.test(raw)) {",
  "    return origFetch(localBase + '/cloudflared?child=' + encodeURIComponent(child), init);",
  '  }',
  "  return Promise.resolve(new Response('not found', { status: 404 }));",
  '};',
  'const { resolveCloudflared } = await import(tunnelUrl);',
  'try {',
  '  const bin = await resolveCloudflared({ home });',
  "  process.stdout.write('__RESULT__' + JSON.stringify({ ok: true, bin }) + '\\n');",
  '} catch (err) {',
  "  process.stdout.write('__RESULT__' + JSON.stringify({ ok: false, error: String((err && err.message) || err) }) + '\\n');",
  '  process.exitCode = 1;',
  '}',
].join('\n');

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/** Promise.race 的超时兜底；完成后清掉定时器，避免把测试进程多拖 15s。 */
async function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((resolve) => { timer = setTimeout(resolve, ms); });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

function makeLatch() {
  let open = false;
  const waiters = [];
  return {
    open() {
      if (open) return;
      open = true;
      for (const w of waiters) w();
      waiters.length = 0;
    },
    wait() {
      return open ? Promise.resolve() : new Promise((r) => waiters.push(r));
    },
  };
}

/** 本地假镜像：HEAD 支持 Range；GET 可按 child / 计数定制状态与放行时机。 */
async function startDownloadServer({ payloadFor, statusFor = null, gateFor = null, holdAfterHeadersMs = 0, onGet = null }) {
  let getCount = 0;
  const getCounts = new Map();
  const server = createServer(async (req, res) => {
    let url;
    try { url = new URL(req.url, 'http://127.0.0.1'); } catch { url = new URL('http://127.0.0.1/'); }
    const child = url.searchParams.get('child') || '';
    const payload = payloadFor(child);
    if (req.method === 'HEAD') {
      res.writeHead(200, {
        'content-type': 'application/octet-stream',
        'content-length': String(payload.length),
        'accept-ranges': 'bytes',
      });
      res.end();
      return;
    }
    getCount++;
    const n = (getCounts.get(child) || 0) + 1;
    getCounts.set(child, n);
    const status = statusFor ? statusFor(child, n) : 200;
    if (status !== 200) {
      res.writeHead(status, { 'content-type': 'text/plain', 'content-length': '5' });
      res.end('error');
      return;
    }
    res.writeHead(200, {
      'content-type': 'application/octet-stream',
      'content-length': String(payload.length),
      'accept-ranges': 'bytes',
    });
    res.flushHeaders();
    onGet?.(child, getCount);
    try {
      if (gateFor) await withTimeout(gateFor(child), 15_000);
      if (holdAfterHeadersMs > 0) await sleep(holdAfterHeadersMs);
    } catch { /* 仍发响应体，避免测试挂死 */ }
    res.end(payload);
  });
  server.on('clientError', (_err, socket) => { try { socket.destroy(); } catch { /* 忽略 */ } });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  return {
    base: `http://127.0.0.1:${port}`,
    getCounts,
    close: () => new Promise((resolve) => { server.close(resolve); server.closeAllConnections?.(); }),
  };
}

/** 用系统 tar 打一个含 cloudflared 二进制的假 .tgz 发布资产。 */
async function makeTgzFixture(home, tag) {
  const binary = randomBytes(1_200_000);
  const srcDir = join(home, `_fixture-${tag}`);
  await mkdir(srcDir, { recursive: true });
  await writeFile(join(srcDir, 'cloudflared'), binary);
  const tgz = join(home, `_fixture-${tag}.tgz`);
  await new Promise((resolve, reject) => {
    const c = spawn('tar', ['-czf', tgz, '-C', srcDir, 'cloudflared'], { stdio: 'ignore', windowsHide: true });
    c.once('exit', (code) => code === 0 ? resolve() : reject(new Error(`tar exit ${code}`)));
    c.once('error', reject);
  });
  return { served: await readFile(tgz), binary };
}

/** 造一份 >1MB 的假发布资产；tgz 平台（macOS）用系统 tar 打包。 */
async function makeAssetPayload(home, tag) {
  const first = platformAssets()[0];
  if (!first.endsWith('.tgz')) {
    const binary = randomBytes(1_200_000);
    return { served: binary, binary };
  }
  return makeTgzFixture(home, tag);
}

/** 在父进程内 stub fetch：镜像 URL 重写到本地 server；GitHub API 返回空资产表。 */
function installFetchStub(base, childId) {
  const orig = globalThis.fetch;
  globalThis.fetch = (input, init) => {
    const raw = typeof input === 'string' ? input : String((input && input.url) || input);
    if (raw.startsWith(base)) return orig(raw, init);
    if (raw.includes('api.github.com')) {
      return Promise.resolve(new Response(JSON.stringify({ assets: [] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }));
    }
    if (/github\.com\/cloudflare\/cloudflared|ghproxy\.net|gh\.ddlc\.top|gh-proxy\.com/.test(raw)) {
      return orig(base + '/cloudflared?child=' + encodeURIComponent(childId), init);
    }
    return Promise.resolve(new Response('not found', { status: 404 }));
  };
  return () => { globalThis.fetch = orig; };
}

/** 把系统 tar 复制到独立目录：PATH 指向它时 tar 可用、where cloudflared 不可用。 */
async function makeTarBin(home) {
  const binDir = join(home, '_tar-bin');
  await mkdir(binDir, { recursive: true });
  const probe = process.platform === 'win32' ? 'where' : 'which';
  const found = execFileSync(probe, ['tar'], { encoding: 'utf8' }).trim().split(/\r?\n/)[0];
  await copyFile(found, join(binDir, process.platform === 'win32' ? 'tar.exe' : 'tar'));
  return binDir;
}

async function makeHome() {
  const home = await mkdtemp(join(tmpdir(), 'dshp-conc-'));
  await mkdir(join(home, '_empty-path'), { recursive: true });
  return home;
}

/** 子进程环境：PATH 指向空目录，避免测试机已装的 cloudflared 命中 cloudflaredOnPath。 */
function childEnv(home, base, id) {
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.toLowerCase() === 'path') delete env[key];
  }
  env.PATH = join(home, '_empty-path');
  env.DSH_POCKET_CLOUDFLARED = '';
  env.DSH_HOME = home;
  env.TUNNEL_MODULE_URL = TUNNEL_MODULE_URL;
  env.LOCAL_BASE = base;
  env.TEST_HOME = home;
  env.CHILD_ID = id;
  return env;
}

function runChild(env) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, ['--input-type=module', '-e', CHILD_CODE], {
      env,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });
    let out = '';
    let err = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.once('error', (e) => resolve({ code: -1, out, err: err + String(e?.message ?? e), json: null }));
    child.once('exit', (code) => {
      const line = out.split(/\r?\n/).find((l) => l.startsWith('__RESULT__'));
      let json = null;
      if (line) {
        try { json = JSON.parse(line.slice('__RESULT__'.length)); } catch { /* 忽略 */ }
      }
      resolve({ code, out, err, json });
    });
  });
}

function assertChildOk(id, result, finalPath) {
  assert.equal(result.code, 0, `子进程 ${id} 退出码应为 0；stderr: ${result.err}\nstdout: ${result.out}`);
  assert.ok(result.json?.ok, `子进程 ${id} 应成功；结果: ${JSON.stringify(result.json)}；stderr: ${result.err}`);
  assert.equal(result.json.bin, finalPath, `子进程 ${id} 应返回最终缓存路径`);
}

async function assertNoResidue(cacheDir, finalName = FINAL_NAME) {
  const left = await readdir(cacheDir);
  const residue = left.filter((n) => n !== finalName);
  assert.deepEqual(residue, [], '缓存目录不得残留临时/分块/staging 文件，实际: ' + JSON.stringify(left));
}

test('并发 resolveCloudflared：每次下载唯一临时名，两者都得到完整最终文件', async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, FINAL_NAME);
  const payload = await makeAssetPayload(home, 'a');
  const bothGet = makeLatch();
  const server = await startDownloadServer({
    payloadFor: () => payload.served,
    gateFor: () => bothGet.wait(),
    holdAfterHeadersMs: 800,
    onGet: (_child, count) => { if (count >= 2) bothGet.open(); },
  });
  try {
    const pa = runChild(childEnv(home, server.base, 'a'));
    const pb = runChild(childEnv(home, server.base, 'b'));
    // 两个进程的 GET 都已到达（临时文件随后创建），响应体被 server 压住 800ms
    await bothGet.wait();
    await sleep(150);
    const seen = new Set();
    const deadline = Date.now() + 600;
    while (Date.now() < deadline) {
      for (const name of await readdir(cacheDir).catch(() => [])) seen.add(name);
      const temps = [...seen].filter((n) => n.startsWith('cloudflared.download'));
      if (temps.length >= 2) break;
      await sleep(20);
    }
    const tempNames = [...seen].filter((n) => n.startsWith('cloudflared.download'));
    assert.ok(
      !seen.has('cloudflared.download'),
      '不得使用固定临时名 cloudflared.download（旧实现会在此变红）；实际看到: ' + JSON.stringify([...seen]),
    );
    assert.ok(
      tempNames.length >= 2,
      '两个进程必须各用自己的唯一临时名，实际看到: ' + JSON.stringify(tempNames),
    );

    const [ra, rb] = await Promise.all([pa, pb]);
    assertChildOk('a', ra, finalPath);
    assertChildOk('b', rb, finalPath);
    const got = await readFile(finalPath);
    assert.ok(got.equals(payload.binary), '最终文件必须与源字节完全一致');
    await assertNoResidue(cacheDir);
  } finally {
    await server.close();
    await rm(home, { recursive: true, force: true });
  }
});

test('并发发布：后到者复用字节一致的完整文件（不重复 rename）', async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, 'cloudflared');
  const binary = randomBytes(1_200_000);
  const bGetArrived = makeLatch();
  const aPublished = makeLatch();
  const server = await startDownloadServer({
    payloadFor: () => binary,
    // A 等 B 的 GET 到达（确保 B 已通过缓存检查、确实在下载）；B 等 A 发布完成
    gateFor: (child) => (child === 'b' ? aPublished.wait() : bGetArrived.wait()),
    onGet: (child) => { if (child === 'b') bGetArrived.open(); },
  });
  try {
    const envA = childEnv(home, server.base, 'a');
    const envB = childEnv(home, server.base, 'b');
    envA.FORCE_PLATFORM = 'linux'; // 强制走非 tgz 分支（tgz 按设计总是重新发布 staging）
    envB.FORCE_PLATFORM = 'linux';
    const pa = runChild(envA);
    const pb = runChild(envB);
    const ra = await pa;
    aPublished.open(); // A 已发布，放行 B 的响应体
    const inoBefore = (await stat(finalPath)).ino;
    const rb = await pb;
    assertChildOk('a', ra, finalPath);
    assertChildOk('b', rb, finalPath);
    assert.ok((server.getCounts.get('b') || 0) >= 1, 'B 必须真的下载过（否则测不到复用分支）');
    const inoAfter = (await stat(finalPath)).ino;
    assert.equal(inoAfter, inoBefore, 'B 应复用 A 已发布的完整文件；rename 覆盖会改变 inode');
    const got = await readFile(finalPath);
    assert.ok(got.equals(binary), '复用后最终文件必须与源字节一致');
    await assertNoResidue(cacheDir, 'cloudflared');
  } finally {
    await server.close();
    await rm(home, { recursive: true, force: true });
  }
});

test('并发发布：后到者遇到内容不同的 final 时按字节校验并原子替换', async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, FINAL_NAME);
  const payloadA = await makeAssetPayload(home, 'a');
  const payloadB = await makeAssetPayload(home, 'b');
  const bGetArrived = makeLatch();
  const aPublished = makeLatch();
  const server = await startDownloadServer({
    // 两个“镜像”返回不同字节：后到者不能用“尺寸够大/同尺寸”盲目复用 A
    payloadFor: (child) => (child === 'b' ? payloadB.served : payloadA.served),
    gateFor: (child) => (child === 'b' ? aPublished.wait() : bGetArrived.wait()),
    onGet: (child) => { if (child === 'b') bGetArrived.open(); },
  });
  try {
    const pa = runChild(childEnv(home, server.base, 'a'));
    const pb = runChild(childEnv(home, server.base, 'b'));
    const ra = await pa;
    aPublished.open();
    const rb = await pb;
    assertChildOk('a', ra, finalPath);
    assertChildOk('b', rb, finalPath);
    assert.ok((server.getCounts.get('b') || 0) >= 1, 'B 必须真的下载过');
    const got = await readFile(finalPath);
    assert.ok(
      got.equals(payloadB.binary),
      'B 校验出 A 的字节与本次下载不符后必须原子替换为 B 的完整文件',
    );
    await assertNoResidue(cacheDir);
  } finally {
    await server.close();
    await rm(home, { recursive: true, force: true });
  }
});

test('失败清理隔离：一个进程下载失败只删自己的临时文件，不破坏另一个进程', async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, FINAL_NAME);
  const payload = await makeAssetPayload(home, 'a');
  const aReady = makeLatch();
  const releaseA = makeLatch();
  const server = await startDownloadServer({
    payloadFor: () => payload.served,
    // B 的所有源都失败；A 只有第一次 GET 成功（旧实现里 B 删掉共享临时文件后，
    // A 重试会全部 500 → A 也失败 → 本用例变红）
    statusFor: (child, n) => (child === 'b' || (child === 'a' && n > 1) ? 500 : 200),
    gateFor: () => releaseA.wait(),
    onGet: (child) => { if (child === 'a') aReady.open(); },
  });
  try {
    const pa = runChild(childEnv(home, server.base, 'a'));
    await aReady.wait(); // A 已创建自己的临时文件并在等响应体
    await sleep(150);
    const rb = await runChild(childEnv(home, server.base, 'b')); // B 失败并清理
    releaseA.open();
    const ra = await pa;
    assertChildOk('a', ra, finalPath);
    assert.notEqual(rb.code, 0, 'B 应因所有源失败而退出非 0');
    assert.equal(rb.json?.ok, false, 'B 应上报失败');
    assert.match(String(rb.json?.error ?? ''), /所有源都不通/, '保留原有失败文案');
    const got = await readFile(finalPath);
    assert.ok(got.equals(payload.binary), 'A 的最终文件必须完整，不被 B 的清理破坏');
    await assertNoResidue(cacheDir);
  } finally {
    await server.close();
    await rm(home, { recursive: true, force: true });
  }
});

test('tgz 解压路径：唯一 extractDir/staging + 原子发布，无残留（模拟 darwin 资产）', async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, 'cloudflared'); // darwin 无扩展名
  const payload = await makeTgzFixture(home, 'tgz');
  const server = await startDownloadServer({ payloadFor: () => payload.served });
  const pd = Object.getOwnPropertyDescriptor(process, 'platform');
  const oldPath = process.env.PATH;
  const oldExplicit = process.env.DSH_POCKET_CLOUDFLARED;
  const tarBin = await makeTarBin(home);
  let restoreFetch = () => {};
  try {
    // 让生产代码按 darwin 资产（.tgz）走解压分支；PATH 只留 tar，避免命中本机 cloudflared
    Object.defineProperty(process, 'platform', { value: 'darwin', configurable: true });
    process.env.PATH = tarBin;
    delete process.env.DSH_POCKET_CLOUDFLARED;
    restoreFetch = installFetchStub(server.base, 'tgz');
    let downloading = false;
    const bin = await resolveCloudflared({ home, onPhase: (p) => { if (p === 'downloading') downloading = true; } });
    assert.equal(bin, finalPath, '应返回解压后的最终缓存路径');
    assert.equal(downloading, true, '必须真的走下载 + 解压分支');
    const got = await readFile(finalPath);
    assert.ok(got.equals(payload.binary), 'tgz 解压出的二进制必须完整');
    await assertNoResidue(cacheDir, 'cloudflared');
  } finally {
    restoreFetch();
    if (pd) Object.defineProperty(process, 'platform', pd);
    if (oldPath === undefined) delete process.env.PATH; else process.env.PATH = oldPath;
    if (oldExplicit === undefined) delete process.env.DSH_POCKET_CLOUDFLARED;
    else process.env.DSH_POCKET_CLOUDFLARED = oldExplicit;
    await server.close();
    await rm(home, { recursive: true, force: true });
  }
});

test('发布时遇到无效残留：原子替换为完整文件（不 cp 覆盖）', async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, FINAL_NAME);
  const payload = await makeAssetPayload(home, 'a');
  const aReady = makeLatch();
  const releaseA = makeLatch();
  const server = await startDownloadServer({
    payloadFor: () => payload.served,
    gateFor: () => releaseA.wait(),
    onGet: () => aReady.open(),
  });
  try {
    const pa = runChild(childEnv(home, server.base, 'a'));
    await aReady.wait(); // 子进程已通过缓存检查、正在下载（临时文件已创建）
    await sleep(100);
    // 下载过程中出现一个无效残留（旧版本 cp 覆盖留下的截断文件：>=1MB 但尺寸不符），
    // 发布时必须原子替换
    await mkdir(cacheDir, { recursive: true });
    await writeFile(finalPath, Buffer.alloc(1_100_000, 0x41));
    releaseA.open();
    const r = await pa;
    assertChildOk('a', r, finalPath);
    const got = await readFile(finalPath);
    assert.ok(got.equals(payload.binary), '无效残留必须被完整新文件原子替换');
    await assertNoResidue(cacheDir);
  } finally {
    await server.close();
    await rm(home, { recursive: true, force: true });
  }
});

test('非 tgz 同尺寸垃圾 final：按内容摘要拒绝复用并原子替换', async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, 'cloudflared');
  const binary = randomBytes(1_200_000);
  const aReady = makeLatch();
  const releaseA = makeLatch();
  const server = await startDownloadServer({
    payloadFor: () => binary,
    gateFor: () => releaseA.wait(),
    onGet: () => aReady.open(),
  });
  try {
    const env = childEnv(home, server.base, 'a');
    env.FORCE_PLATFORM = 'linux'; // 强制走裸二进制（非 tgz）分支，跨平台稳定
    const pa = runChild(env);
    await aReady.wait();
    await sleep(100);
    await mkdir(cacheDir, { recursive: true });
    // 与本次下载**同尺寸**（1.2MB）的垃圾：只比尺寸会被误复用，必须按 sha256 拒绝
    await writeFile(finalPath, randomBytes(binary.length));
    releaseA.open();
    const r = await pa;
    assertChildOk('a', r, finalPath);
    const got = await readFile(finalPath);
    assert.ok(got.equals(binary), '同尺寸垃圾 final 必须被内容校验拒绝并原子替换');
    await assertNoResidue(cacheDir, 'cloudflared');
  } finally {
    await server.close();
    await rm(home, { recursive: true, force: true });
  }
});

test('tgz 垃圾 final：解压后按 staging 字节校验，不复用 >=1MB 陈旧文件', async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, 'cloudflared');
  const payload = await makeTgzFixture(home, 'tgz');
  const aReady = makeLatch();
  const releaseA = makeLatch();
  const server = await startDownloadServer({
    payloadFor: () => payload.served,
    gateFor: () => releaseA.wait(),
    onGet: () => aReady.open(),
  });
  const pd = Object.getOwnPropertyDescriptor(process, 'platform');
  const oldPath = process.env.PATH;
  const oldExplicit = process.env.DSH_POCKET_CLOUDFLARED;
  const tarBin = await makeTarBin(home);
  let restoreFetch = () => {};
  try {
    Object.defineProperty(process, 'platform', { value: 'darwin', configurable: true });
    process.env.PATH = tarBin;
    delete process.env.DSH_POCKET_CLOUDFLARED;
    restoreFetch = installFetchStub(server.base, 'tgz');
    const p = resolveCloudflared({ home });
    await aReady.wait();
    await sleep(100);
    await mkdir(cacheDir, { recursive: true });
    // 下载过程中出现的 >=1MB 陈旧/截断 final（旧实现 {size:0} 会直接复用）
    await writeFile(finalPath, randomBytes(1_100_000));
    releaseA.open();
    const bin = await p;
    assert.equal(bin, finalPath);
    const got = await readFile(finalPath);
    assert.ok(got.equals(payload.binary), 'tgz 解压产物必须按字节校验，不能复用垃圾 final');
    await assertNoResidue(cacheDir, 'cloudflared');
  } finally {
    restoreFetch();
    if (pd) Object.defineProperty(process, 'platform', pd);
    if (oldPath === undefined) delete process.env.PATH; else process.env.PATH = oldPath;
    if (oldExplicit === undefined) delete process.env.DSH_POCKET_CLOUDFLARED;
    else process.env.DSH_POCKET_CLOUDFLARED = oldExplicit;
    await server.close();
    await rm(home, { recursive: true, force: true });
  }
});

test('Windows 只读无效 final：rename EPERM 后 rm 再 rename 成功', { skip: process.platform !== 'win32' && '只读目标在 POSIX 上不阻塞 rename' }, async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, FINAL_NAME);
  const payload = await makeAssetPayload(home, 'a');
  const aReady = makeLatch();
  const releaseA = makeLatch();
  const server = await startDownloadServer({
    payloadFor: () => payload.served,
    gateFor: () => releaseA.wait(),
    onGet: () => aReady.open(),
  });
  try {
    const pa = runChild(childEnv(home, server.base, 'a'));
    await aReady.wait();
    await sleep(100);
    await mkdir(cacheDir, { recursive: true });
    // 只读垃圾 final：Windows rename 会 EPERM；代码必须 rm（Node 会先去掉只读位）后重试。
    // 同时证明没有依赖 cp 覆盖——cp 到只读目标同样会 EPERM。
    await writeFile(finalPath, randomBytes(1_100_000));
    await chmod(finalPath, 0o444);
    releaseA.open();
    const r = await pa;
    assertChildOk('a', r, finalPath);
    const got = await readFile(finalPath);
    assert.ok(got.equals(payload.binary), '只读无效 final 必须被 rm+rename 替换为完整文件');
    await assertNoResidue(cacheDir);
  } finally {
    await server.close();
    await rm(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test('Windows 锁定无效 final：rename/rm 都失败时 fallback 不得复用', { skip: process.platform !== 'win32' && '仅 Windows：运行中的 exe 无法被 rename/rm' }, async () => {
  const home = await makeHome();
  const cacheDir = join(home, 'dsh-pocket', 'bin');
  const finalPath = join(cacheDir, FINAL_NAME);
  const payload = await makeAssetPayload(home, 'a');
  const aReady = makeLatch();
  const releaseA = makeLatch();
  const server = await startDownloadServer({
    payloadFor: () => payload.served,
    gateFor: () => releaseA.wait(),
    onGet: () => aReady.open(),
  });
  let locked = null;
  try {
    const pa = runChild(childEnv(home, server.base, 'a'));
    await aReady.wait();
    await sleep(100);
    await mkdir(cacheDir, { recursive: true });
    // 把正在运行的 node.exe 放到 final 位置：Windows 下 rename/rm 都会 EPERM。
    // 它是 >1MB 的「垃圾 final」，fallback 若只按大小复用就会误判成功。
    try { await link(process.execPath, finalPath); } catch { await copyFile(process.execPath, finalPath); }
    locked = spawn(finalPath, ['-e', 'setTimeout(()=>{}, 30000)'], { stdio: 'ignore', windowsHide: true });
    await sleep(400);
    releaseA.open();
    const r = await pa;
    assert.notEqual(r.code, 0, '锁定 final 无法替换时必须失败，不能复用');
    assert.equal(r.json?.ok, false, '不得把无法校验的锁定文件当成功返回');
    assert.match(String(r.json?.error ?? ''), /EPERM|无法发布 cloudflared|failed to publish/);
    const st = await stat(finalPath);
    assert.equal(st.size, (await stat(process.execPath)).size, '锁定的 final 必须原样保留（未被 cp 覆盖）');
  } finally {
    if (locked) {
      const exited = new Promise((resolve) => { locked.once('exit', resolve); setTimeout(resolve, 2000); });
      try { locked.kill(); } catch { /* 忽略 */ }
      await exited;
    }
    await server.close();
    await rm(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

