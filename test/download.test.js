// downloadFile 多线程分块下载测试：本地起一个支持 Range 的服务器，
// 验证分块并发下载 + 合并后字节与源完全一致；以及不支持 Range 时回退单线程。

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { copyFile, link, mkdir, mkdtemp, rm, readFile, writeFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { downloadFile, isUsableCachedCloudflared, probeCloudflaredBinary } from '../lib/tunnel.mjs';

/** 假二进制内容：4MB 可预测字节（> MIN_PARALLEL_SIZE，触发分块）。 */
function makePayload(size) {
  const buf = Buffer.allocUnsafe(size);
  for (let i = 0; i < size; i++) buf[i] = (i * 31 + 7) & 0xff;
  return buf;
}

/** 把一个真实可执行文件放到 dest（硬链接优先，失败 copy）；它的 --version 退出 0。 */
async function installRealExecutable(dest) {
  try {
    await link(process.execPath, dest);
  } catch {
    await copyFile(process.execPath, dest);
  }
  return dest;
}

/** 小于 MIN_CACHED_BYTES 但真的可执行的程序（验证尺寸门槛不是空断言）。 */
function smallExecutable() {
  if (process.platform === 'win32') {
    return join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe'); // 54KB，--version exit 0
  }
  return process.platform === 'darwin' ? '/usr/bin/true' : '/bin/true';
}

/**
 * 隔离外部 cloudflared，避免缓存用例被 PATH / 环境变量绕过：
 * PATH 指向空临时目录（cloudflaredOnPath 必 false），删除 DSH_POCKET_CLOUDFLARED，
 * finally 恢复原值并清理临时目录。
 */
async function withIsolatedCloudflaredEnv(fn) {
  const oldPath = process.env.PATH;
  const oldExplicit = process.env.DSH_POCKET_CLOUDFLARED;
  const emptyDir = await mkdtemp(join(tmpdir(), 'dshp-empty-path-'));
  process.env.PATH = emptyDir;
  delete process.env.DSH_POCKET_CLOUDFLARED;
  try {
    return await fn(emptyDir);
  } finally {
    if (oldPath === undefined) delete process.env.PATH; else process.env.PATH = oldPath;
    if (oldExplicit === undefined) delete process.env.DSH_POCKET_CLOUDFLARED;
    else process.env.DSH_POCKET_CLOUDFLARED = oldExplicit;
    await rm(emptyDir, { recursive: true, force: true });
  }
}

/** 支持/不支持 Range 的服务器。 */
async function rangeServer(payload, { supportRange, probeDelayMs = 0, probeSize } = {}) {
  const server = createServer(async (req, res) => {
    const range = req.headers.range;
    if (supportRange && range) {
      const m = /bytes=(\d+)-(\d+)/.exec(range);
      const start = Number(m[1]);
      const end = Number(m[2]);
      // 只延迟"探针那一小段"（从 0 开始的短区间），模拟慢网络
      if (probeDelayMs > 0 && start === 0 && probeSize && end === probeSize - 1) {
        await new Promise((r) => setTimeout(r, probeDelayMs));
      }
      res.writeHead(206, {
        'content-type': 'application/octet-stream',
        'content-range': `bytes ${start}-${end}/${payload.length}`,
        'content-length': end - start + 1,
        'accept-ranges': 'bytes',
      });
      res.end(payload.subarray(start, end + 1));
    } else {
      res.writeHead(200, {
        'content-type': 'application/octet-stream',
        'content-length': payload.length,
        ...(supportRange ? { 'accept-ranges': 'bytes' } : {}),
      });
      res.end(payload);
    }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return { port: server.address().port, server };
}

test('downloadFile：支持 Range 时多线程分块，合并后字节与源一致', async () => {
  const payload = makePayload(4 * 1024 * 1024);
  const { port, server } = await rangeServer(payload, { supportRange: true });
  const dir = await mkdtemp(join(tmpdir(), 'dl-par-'));
  try {
    const dest = join(dir, 'out.bin');
    const len = await downloadFile(`http://127.0.0.1:${port}/cf`, dest, { segments: 8 });
    assert.equal(len, payload.length, '返回总字节数');
    const got = await readFile(dest);
    assert.equal(got.length, payload.length, '合并后长度一致');
    assert.ok(got.equals(payload), '合并后字节完全一致');
  } finally {
    await rm(dir, { recursive: true, force: true });
    await new Promise((r) => server.close(r));
  }
});

// 生产阈值 MIN_PARALLEL_SIZE=8MiB / PROBE_SIZE=2MiB 让"真跑一次分块"要下载 8MB+
// 且探针必须慢于 300KB/s（本地回环永远达不到），所以分块分支此前在测试里根本
// 走不到（旧用例标称"多线程"实际是单线程）。这里把内部阈值调到测试量级：
// 文件 256KB、探针 16KB、阈值 1000B/ms，并让服务器只在探针那段延迟 600ms
// （探针要慢过 500ms 才会进入测速判定，见 downloadFile 里的 probeMs < 500 短路），
// 从而在本地稳定触发 8 段并发下载 + mergeParts 合并路径。
test('downloadFile：慢网络下真的走 8 段并发并正确合并（覆盖 mergeParts）', async () => {
  const payload = makePayload(256 * 1024);
  const probeSize = 16 * 1024;
  const { port, server } = await rangeServer(payload, {
    supportRange: true, probeDelayMs: 600, probeSize,
  });
  const dir = await mkdtemp(join(tmpdir(), 'dl-merge-'));
  try {
    const dest = join(dir, 'out.bin');
    const seen = [];
    const origFetch = globalThis.fetch;
    globalThis.fetch = (input, init) => {
      const r = init?.headers?.Range ?? init?.headers?.range;
      if (r) seen.push(r);
      return origFetch(input, init);
    };
    let len;
    try {
      len = await downloadFile(`http://127.0.0.1:${port}/cf`, dest, {
        segments: 8, minParallelSize: 64 * 1024, probeSize, slowSpeedThreshold: 1000,
      });
    } finally {
      globalThis.fetch = origFetch;
    }
    assert.equal(len, payload.length, '返回总字节数');
    const got = await readFile(dest);
    assert.ok(got.equals(payload), '分块合并后字节与源完全一致');
    // 探针一条 + 8 段分块（探针 0-16383，另 8 条覆盖全文件）
    assert.equal(seen.length, 9, '探针 + 8 段范围请求，实际: ' + JSON.stringify(seen));
    assert.ok(seen.includes('bytes=0-16383'), '先发探针');
    assert.ok(seen.includes('bytes=0-32767'), '分块从 0 开始（探针被丢弃后全量重下）');
    assert.ok(seen.includes(`bytes=${payload.length - 32768}-${payload.length - 1}`), '最后一段到文件末尾');
  } finally {
    await rm(dir, { recursive: true, force: true });
    await new Promise((r) => server.close(r));
  }
});

test('downloadFile：探针够快则不切多线程，只发探针 + 一次剩余区间', async () => {
  const payload = makePayload(256 * 1024);
  const { port, server } = await rangeServer(payload, { supportRange: true });
  const dir = await mkdtemp(join(tmpdir(), 'dl-fast-'));
  try {
    const dest = join(dir, 'out.bin');
    const seen = [];
    const origFetch = globalThis.fetch;
    globalThis.fetch = (input, init) => {
      const r = init?.headers?.Range ?? init?.headers?.range;
      if (r) seen.push(r);
      return origFetch(input, init);
    };
    try {
      await downloadFile(`http://127.0.0.1:${port}/cf`, dest, {
        segments: 8, minParallelSize: 64 * 1024, probeSize: 16 * 1024, slowSpeedThreshold: 0.0001,
      });
    } finally {
      globalThis.fetch = origFetch;
    }
    const got = await readFile(dest);
    assert.ok(got.equals(payload), '单线程拼接后字节一致');
    assert.equal(seen.length, 2, '只有探针 + 剩余区间，实际: ' + JSON.stringify(seen));
    assert.equal(seen[0], 'bytes=0-16383');
    assert.equal(seen[1], `bytes=16384-${payload.length - 1}`);
  } finally {
    await rm(dir, { recursive: true, force: true });
    await new Promise((r) => server.close(r));
  }
});

test('verifySha256：摘要匹配才通过，且接受裸 hex 与 sha256: 前缀', async () => {
  const { createHash } = await import('node:crypto');
  const { writeFile } = await import('node:fs/promises');
  const { verifySha256 } = await import('../lib/tunnel.mjs');
  const dir = await mkdtemp(join(tmpdir(), 'sha-'));
  try {
    const f = join(dir, 'blob.bin');
    const body = makePayload(4096);
    await writeFile(f, body);
    const hex = createHash('sha256').update(body).digest('hex');
    assert.equal((await verifySha256(f, `sha256:${hex}`)).ok, true, '带前缀命中');
    assert.equal((await verifySha256(f, hex.toUpperCase())).ok, true, '裸大写 hex 也命中');
    const bad = await verifySha256(f, 'f'.repeat(64));
    assert.equal(bad.ok, false, '哈希不符必须失败');
    assert.equal(bad.actual, hex, '回传实际哈希便于报错定位');
    assert.equal((await verifySha256(f, 'deadbeef')).ok, false, '长度不对的摘要一律失败（不静默放行）');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('downloadFile：不支持 Range 时回退单线程，字节一致', async () => {
  const payload = makePayload(3 * 1024 * 1024);
  const { port, server } = await rangeServer(payload, { supportRange: false });
  const dir = await mkdtemp(join(tmpdir(), 'dl-single-'));
  try {
    const dest = join(dir, 'out.bin');
    const len = await downloadFile(`http://127.0.0.1:${port}/cf`, dest, { segments: 8 });
    assert.equal(len, payload.length);
    const got = await readFile(dest);
    assert.ok(got.equals(payload), '单线程回退字节一致');
  } finally {
    await rm(dir, { recursive: true, force: true });
    await new Promise((r) => server.close(r));
  }
});

test('resolveCloudflared：手动放置的资产名文件也能命中缓存（issue #15）', async () => {
  const fsp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const { resolveCloudflared } = await import('../lib/tunnel.mjs');
  const home = await fsp.mkdtemp(path.join(os.tmpdir(), 'dshp-manual-'));
  const { platform } = await import('node:process');
  const archMap = { x64: 'amd64', arm64: 'arm64' };
  const osName = platform === 'darwin' ? 'darwin' : platform === 'win32' ? 'windows' : 'linux';
  const arch = archMap[process.arch] ?? process.arch;
  const assetName = `cloudflared-${osName}-${arch}${osName === 'windows' ? '.exe' : ''}`;

  // 只放资产名文件（不是 bin 名）→ 应命中，不触发下载。
  // 必须是真正可执行的二进制：缓存命中现在会 spawn --version 做功能校验。
  const binDir = path.join(home, 'dsh-pocket', 'bin');
  await fsp.mkdir(binDir, { recursive: true });
  await installRealExecutable(path.join(binDir, assetName));
  let downloading = false;
  let fetched = 0;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => { fetched++; throw new Error('缓存命中不应联网'); };
  try {
    const bin = await withIsolatedCloudflaredEnv(
      () => resolveCloudflared({ home, onPhase: (p) => { if (p === 'downloading') downloading = true; } }),
    );
    assert.equal(downloading, false, '未触发下载');
    assert.ok(bin.includes(assetName), '命中资产名文件: ' + bin);
    assert.equal(fetched, 0, '缓存命中不得发起网络请求');
  } finally {
    globalThis.fetch = origFetch;
    await fsp.rm(home, { recursive: true, force: true });
  }
});

test('resolveCloudflared：真实可执行的 bin 名缓存直接命中，不联网', async () => {
  const fsp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const { resolveCloudflared } = await import('../lib/tunnel.mjs');
  const home = await fsp.mkdtemp(path.join(os.tmpdir(), 'dshp-valid-cache-'));
  const binDir = path.join(home, 'dsh-pocket', 'bin');
  await fsp.mkdir(binDir, { recursive: true });
  const ext = process.platform === 'win32' ? '.exe' : '';
  const cachePath = path.join(binDir, `cloudflared${ext}`);
  await installRealExecutable(cachePath);
  let downloading = false;
  let fetched = 0;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => { fetched++; throw new Error('缓存命中不应联网'); };
  try {
    const bin = await withIsolatedCloudflaredEnv(
      () => resolveCloudflared({ home, onPhase: (p) => { if (p === 'downloading') downloading = true; } }),
    );
    assert.equal(bin, cachePath, '应返回缓存路径');
    assert.equal(downloading, false, '未触发下载');
    assert.equal(fetched, 0, '缓存命中不得发起网络请求');
  } finally {
    globalThis.fetch = origFetch;
    await fsp.rm(home, { recursive: true, force: true });
  }
});

test('resolveCloudflared：12 字节垃圾缓存不命中，普通文件保留并进入下载', async () => {
  const fsp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const { resolveCloudflared } = await import('../lib/tunnel.mjs');
  const home = await fsp.mkdtemp(path.join(os.tmpdir(), 'dshp-badcache-'));
  const binDir = path.join(home, 'dsh-pocket', 'bin');
  await fsp.mkdir(binDir, { recursive: true });
  const ext = process.platform === 'win32' ? '.exe' : '';
  const cachePath = path.join(binDir, `cloudflared${ext}`);
  await fsp.writeFile(cachePath, 'not-a-binary'); // 12 字节
  let downloading = false;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('offline test'); }; // 绝不跑真实网络
  try {
    await withIsolatedCloudflaredEnv(() => assert.rejects(
      resolveCloudflared({ home, onPhase: (p) => { if (p === 'downloading') downloading = true; } }),
      /所有源都不通/,
      '垃圾缓存不得命中，应走下载并因离线失败',
    ));
    assert.equal(downloading, true, '应触发下载（说明没有把垃圾当缓存返回）');
    assert.equal(
      await fsp.readFile(cachePath, 'utf8'),
      'not-a-binary',
      '普通文件缓存不得被删除（避免误删另一进程刚发布的有效 final）',
    );
  } finally {
    globalThis.fetch = origFetch;
    await fsp.rm(home, { recursive: true, force: true });
  }
});

test('resolveCloudflared：缓存路径是目录时递归清理并进入下载', async () => {
  const fsp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const { resolveCloudflared } = await import('../lib/tunnel.mjs');
  const home = await fsp.mkdtemp(path.join(os.tmpdir(), 'dshp-dircache-'));
  const binDir = path.join(home, 'dsh-pocket', 'bin');
  const ext = process.platform === 'win32' ? '.exe' : '';
  const cachePath = path.join(binDir, `cloudflared${ext}`);
  // 非普通文件（目录）：不清理的话 rename 发布必失败
  await fsp.mkdir(path.join(cachePath, 'stale-child'), { recursive: true });
  await fsp.writeFile(path.join(cachePath, 'stale-child', 'x'), 'x');
  let downloading = false;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('offline test'); }; // 不跑真实网络
  try {
    await withIsolatedCloudflaredEnv(() => assert.rejects(
      resolveCloudflared({ home, onPhase: (p) => { if (p === 'downloading') downloading = true; } }),
      /所有源都不通/,
      '目录缓存不得命中，应进入下载并因离线失败',
    ));
    assert.equal(downloading, true, '目录缓存不得命中，应进入下载');
    const st = await fsp.stat(cachePath).catch(() => null);
    assert.equal(st, null, '非普通文件缓存应被递归清理');
  } finally {
    globalThis.fetch = origFetch;
    await fsp.rm(home, { recursive: true, force: true });
  }
});

test('resolveCloudflared：目录缓存清理后能完成下载并原子发布（强制 linux 资产）', async () => {
  const fsp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const { resolveCloudflared } = await import('../lib/tunnel.mjs');
  const payload = makePayload(1_200_000); // >1MB 过尺寸门槛；<8MB 走单线程下载
  const { port, server } = await rangeServer(payload, { supportRange: false });
  const home = await fsp.mkdtemp(path.join(os.tmpdir(), 'dshp-dircache-ok-'));
  // 强制 linux：darwin 资产是 .tgz，解压需要 tar；隔离 PATH 里没有 tar，
  // 本用例测的是「目录清理后裸二进制发布」，不强制 linux 会在 darwin 上红。
  const cachePath = path.join(home, 'dsh-pocket', 'bin', 'cloudflared');
  await fsp.mkdir(path.join(cachePath, 'stale-child'), { recursive: true });
  await fsp.writeFile(path.join(cachePath, 'stale-child', 'x'), 'x');
  const origFetch = globalThis.fetch;
  const realPlatform = process.platform;
  let downloading = false;
  try {
    Object.defineProperty(process, 'platform', { value: 'linux', configurable: true });
    globalThis.fetch = async (input, init) => {
      const raw = typeof input === 'string' ? input : String((input && input.url) || input);
      if (raw.startsWith(`http://127.0.0.1:${port}`)) return origFetch(raw, init);
      if (raw.includes('api.github.com')) {
        return new Response(JSON.stringify({ assets: [] }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }
      return origFetch(`http://127.0.0.1:${port}/cf`, init);
    };
    const bin = await withIsolatedCloudflaredEnv(() => resolveCloudflared({
      home,
      onPhase: (p) => { if (p === 'downloading') downloading = true; },
    }));
    assert.equal(bin, cachePath, '应发布到缓存路径');
    assert.equal(downloading, true, '应真的下载');
    const got = await fsp.readFile(cachePath);
    assert.ok(got.equals(payload), '目录清理后必须发布完整文件');
  } finally {
    globalThis.fetch = origFetch;
    Object.defineProperty(process, 'platform', { value: realPlatform, configurable: true });
    await new Promise((r) => server.close(r));
    await fsp.rm(home, { recursive: true, force: true });
  }
});

// 仅 Linux 适用：假缓存文件名 cloudflared 无扩展名，Windows 候选名
// （cloudflared.exe / cloudflared-windows-*.exe）永不匹配 → 必走真实下载挂网络。
test('resolveCloudflared：Linux 上拒绝 Homebrew bottle 坏缓存并进入下载（issue #22）', { skip: process.platform !== 'linux' && '仅 Linux 适用（Windows 候选名带 .exe，无扩展名假缓存永不匹配）' }, async () => {
  const fsp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const { resolveCloudflared } = await import('../lib/tunnel.mjs');
  const home = await fsp.mkdtemp(path.join(os.tmpdir(), 'dshp-homebrew-'));
  const binDir = path.join(home, 'dsh-pocket', 'bin');
  await fsp.mkdir(binDir, { recursive: true });
  // 模拟 Linux Homebrew bottle 坏缓存：>1MB（过尺寸门槛）且含 @@HOMEBREW_PREFIX@@ 占位符
  const head = Buffer.from('@@HOMEBREW_PREFIX@@/lib/ld.so\x00');
  await fsp.writeFile(path.join(binDir, 'cloudflared'), Buffer.concat([head, Buffer.alloc(1024 * 1024, 0x41)]));
  let downloading = false;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('offline test'); }; // 不跑真实网络
  try {
    // 坏缓存不得命中 → 进入下载（下载离线失败可接受）
    try {
      await withIsolatedCloudflaredEnv(
        () => resolveCloudflared({ home, onPhase: (p) => { if (p === 'downloading') downloading = true; } }),
      );
    } catch { /* 下载失败可接受 */ }
    // 普通文件坏缓存不删除（删除会与另一进程刚发布的 final 竞态），留给 publishVerified 原子替换
    const stillThere = await fsp.readFile(path.join(binDir, 'cloudflared'), 'utf8').catch(() => null);
    if (process.platform === 'linux') {
      assert.equal(downloading, true, '坏缓存不得命中，应触发下载流程');
      assert.ok(stillThere !== null && stillThere.includes('@@HOMEBREW_PREFIX@@'), '普通文件坏缓存不得被删除');
    }
  } finally {
    globalThis.fetch = origFetch;
    await fsp.rm(home, { recursive: true, force: true });
  }
});

// ---------- 缓存可用性探测（task-19） ----------

test('isUsableCachedCloudflared：12B/随机垃圾/缺失/目录/小可执行文件拒绝，真实可执行通过', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dshp-usable-'));
  try {
    const tiny = join(dir, 'tiny');
    await writeFile(tiny, Buffer.alloc(12, 0x41));
    assert.equal(await isUsableCachedCloudflared(tiny), false, '12 字节垃圾必须拒绝');

    const garbage = join(dir, 'garbage');
    await writeFile(garbage, randomBytes(1_200_000));
    assert.equal(await isUsableCachedCloudflared(garbage), false, '>1MB 随机垃圾必须拒绝');

    const missing = join(dir, 'missing');
    assert.equal(await isUsableCachedCloudflared(missing), false, '缺失必须拒绝');

    const asDir = join(dir, 'as-dir');
    await mkdir(asDir, { recursive: true });
    assert.equal(await isUsableCachedCloudflared(asDir), false, '目录必须拒绝');

    // 尺寸门槛非空断言：可执行但 <1MB 也必须拒绝（tar.exe --version exit 0 / true）
    assert.equal(
      await isUsableCachedCloudflared(smallExecutable()),
      false,
      '小于 MIN_CACHED_BYTES 的可执行文件必须拒绝',
    );

    const real = await installRealExecutable(join(dir, process.platform === 'win32' ? 'real.exe' : 'real'));
    assert.equal(await isUsableCachedCloudflared(real), true, '真实可执行文件应可用');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('probeCloudflaredBinary：--version 退出 0 才通过；缺失/垃圾/非 0/超时均 false', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dshp-probe-'));
  try {
    const real = await installRealExecutable(join(dir, process.platform === 'win32' ? 'real.exe' : 'real'));
    assert.equal(await probeCloudflaredBinary(real), true, '--version exit 0 → true');

    assert.equal(await probeCloudflaredBinary(join(dir, 'missing')), false, '缺失 → false');

    const garbage = join(dir, process.platform === 'win32' ? 'garbage.exe' : 'garbage');
    await writeFile(garbage, randomBytes(1024 * 1024));
    assert.equal(await probeCloudflaredBinary(garbage), false, '不可执行垃圾 → false');

    const nonzero = process.platform === 'win32'
      ? join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'where.exe')
      : (process.platform === 'darwin' ? '/usr/bin/false' : '/bin/false');
    assert.equal(await probeCloudflaredBinary(nonzero), false, '非 0 退出 → false');

    // node 启动约 100ms；1ms 超时必走 timeout 分支（kill + 一次性 settle）
    const started = Date.now();
    assert.equal(await probeCloudflaredBinary(process.execPath, { timeoutMs: 1 }), false, '超时 → false');
    assert.ok(Date.now() - started < 5_000, '超时必须及时结算，不能挂死');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('probeCloudflaredBinary：超时 kill 子进程（POSIX marker 证据）', { skip: process.platform === 'win32' && '需要 POSIX shebang 假程序' }, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dshp-slow-'));
  try {
    const marker = join(dir, 'finished');
    const slow = join(dir, 'slow-cloudflared');
    // 若没被 kill，1s 后会写 marker；超时 150ms 必须让它永远写不出来
    const script = '#!/bin/sh\nsleep 1\nprintf done > ' + JSON.stringify(marker) + '\n';
    await writeFile(slow, script, { mode: 0o755 });
    const started = Date.now();
    assert.equal(await probeCloudflaredBinary(slow, { timeoutMs: 150 }), false, '超时 → false');
    const elapsed = Date.now() - started;
    assert.ok(elapsed < 3_000, `超时结算异常慢: ${elapsed}ms`);
    await new Promise((r) => setTimeout(r, 1_300));
    const finished = await readFile(marker).then(() => true).catch(() => false);
    assert.equal(finished, false, '超时后子进程必须被 kill，不能继续跑到写 marker');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

// ---------- Quick Tunnel URL 解析（issue #32） ----------

test('QUICK_TUNNEL_URL_RE：匹配随机子域，排除保留 api 子域', async () => {
  const { QUICK_TUNNEL_URL_RE } = await import('../lib/tunnel.mjs');
  assert.match('https://abc123-def.trycloudflare.com', QUICK_TUNNEL_URL_RE);
  assert.doesNotMatch('https://api.trycloudflare.com', QUICK_TUNNEL_URL_RE, 'api 是保留子域，不能当成隧道 URL');
  const output = 'INF registering tunnel at https://api.trycloudflare.com/...\nYour quick tunnel: https://xyz789.trycloudflare.com\n';
  assert.equal(output.match(QUICK_TUNNEL_URL_RE)[0], 'https://xyz789.trycloudflare.com');
});

// ---------- 发布资产名（issue #45） ----------

test('platformAssets（issue #45）：linux 首选裸二进制，不再拼上游已下架的 .tgz', async () => {
  const { platformAssets } = await import('../lib/tunnel.mjs');
  const onPlatform = (platform, arch) => {
    const pd = Object.getOwnPropertyDescriptor(process, 'platform');
    const ad = Object.getOwnPropertyDescriptor(process, 'arch');
    Object.defineProperty(process, 'platform', { value: platform, configurable: true });
    Object.defineProperty(process, 'arch', { value: arch, configurable: true });
    try {
      return platformAssets();
    } finally {
      if (pd) Object.defineProperty(process, 'platform', pd);
      if (ad) Object.defineProperty(process, 'arch', ad);
    }
  };
  // 2026-08 起 cloudflared 不再发布 cloudflared-linux-<arch>.tgz（实测 404），
  // 只有裸二进制 cloudflared-linux-<arch>。以前我们在 linux 上拼的是 .tgz，
  // 五个镜像全指向同一个 404 → 必然「所有源都不通」。
  assert.deepEqual(onPlatform('linux', 'x64'), ['cloudflared-linux-amd64', 'cloudflared-linux-amd64.tgz']);
  assert.deepEqual(onPlatform('linux', 'arm64'), ['cloudflared-linux-arm64', 'cloudflared-linux-arm64.tgz']);
  assert.deepEqual(onPlatform('linux', 'ia32'), ['cloudflared-linux-386', 'cloudflared-linux-386.tgz']);
  // .tgz 只作为回退排在后面：首个候选必须是不需要解压的裸二进制
  assert.ok(!onPlatform('linux', 'x64')[0].endsWith('.tgz'), 'linux 首选资产不该是 .tgz');
  // 其他平台的布局没变
  assert.deepEqual(onPlatform('darwin', 'arm64'), ['cloudflared-darwin-arm64.tgz']);
  assert.deepEqual(onPlatform('darwin', 'x64'), ['cloudflared-darwin-amd64.tgz']);
  assert.deepEqual(onPlatform('win32', 'x64'), ['cloudflared-windows-amd64.exe']);
  // 真实环境（本机）至少有一个候选
  assert.ok(platformAssets().length >= 1);
});
