// 启动快照缓存注入脚本的行为测试（node:vm + 最小 fake window/IndexedDB）。
//
// 注入脚本运行在浏览器页面里，不能直接 import；这里从 BOOT_CACHE_SCRIPT 提取
// <script> 内部代码，在 vm 上下文里跑，并用内存 Map 模拟 IndexedDB。
//
// 覆盖：DEFAULT_INJECT 注入、冷启动 miss → 写缓存 → 新页面命中、旧快照后台重拉 +
// generation/事件、cursor/错误响应/身份不匹配不命中不写、abort、非匹配请求透传。

import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

import { DEFAULT_INJECT } from '../lib/proxy.mjs';
import {
  SESSION_LIST_REFRESH_EVENT,
  BOOT_CACHE_STATE_KEY as HELPER_STATE_KEY,
} from '../client/mobile/session-list-refresh.mjs';
import {
  BOOT_CACHE_SCRIPT,
  BOOT_CACHE_MARK,
  BOOT_CACHE_EVENT,
  BOOT_CACHE_STATE_KEY,
  BOOT_CACHE_PLACEHOLDER_RPC_ID,
  BOOT_CACHE_DB_NAME,
  BOOT_CACHE_RECORD_KEY,
  BOOT_CACHE_TTL_MS,
  CACHE_VERSION,
} from '../lib/pocket-boot-cache.mjs';

const SCRIPT_BODY = BOOT_CACHE_SCRIPT.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '');
const ASSET_PATH = '/assets/index-abc12345.js';
const ASSET_REV = 'abc12345';
const SCOPE = 'scope-a';

function makeRequest() {
  return { result: undefined, error: null, onsuccess: null, onerror: null, onblocked: null, onupgradeneeded: null };
}

/** 最小内存 IndexedDB：open/transaction/objectStore/get/put/delete，事件异步触发。 */
function createIdb() {
  const databases = new Map();
  const stats = { opens: 0, gets: 0, puts: 0, deletes: 0 };

  function dbFor(name) {
    if (!databases.has(name)) databases.set(name, new Map());
    return databases.get(name);
  }

  return {
    databases,
    stats,
    open(name) {
      stats.opens += 1;
      const request = makeRequest();
      setTimeout(() => {
        const store = dbFor(name);
        request.result = {
          objectStoreNames: { contains: () => true },
          createObjectStore: () => ({ name: 'kv' }),
          transaction() {
            return {
              objectStore() {
                return {
                  get(key) {
                    stats.gets += 1;
                    const req = makeRequest();
                    setTimeout(() => {
                      req.result = store.get(key);
                      if (req.onsuccess) req.onsuccess({ target: req });
                    }, 0);
                    return req;
                  },
                  put(value, key) {
                    stats.puts += 1;
                    const req = makeRequest();
                    setTimeout(() => {
                      store.set(key, value);
                      if (req.onsuccess) req.onsuccess({ target: req });
                    }, 0);
                    return req;
                  },
                  delete(key) {
                    stats.deletes += 1;
                    const req = makeRequest();
                    setTimeout(() => {
                      store.delete(key);
                      if (req.onsuccess) req.onsuccess({ target: req });
                    }, 0);
                    return req;
                  },
                };
              },
            };
          },
        };
        if (request.onupgradeneeded) request.onupgradeneeded({ target: request });
        if (request.onsuccess) request.onsuccess({ target: request });
      }, 0);
      return request;
    },
  };
}

function seedRecord(idb, record) {
  if (!idb.databases.has(BOOT_CACHE_DB_NAME)) idb.databases.set(BOOT_CACHE_DB_NAME, new Map());
  idb.databases.get(BOOT_CACHE_DB_NAME).set(BOOT_CACHE_RECORD_KEY, record);
}

function readRecord(idb) {
  const db = idb.databases.get(BOOT_CACHE_DB_NAME);
  return db ? db.get(BOOT_CACHE_RECORD_KEY) : undefined;
}

function createDocument(assetPath = ASSET_PATH) {
  return {
    querySelector(selector) {
      if (selector !== 'script[src*="/assets/index-"]' || !assetPath) return null;
      return { getAttribute: () => assetPath, src: assetPath };
    },
  };
}

/** 创建页面环境：vm 上下文 + fake window；执行注入脚本。 */
function createEnvironment({ idb = createIdb(), fetchImpl, scope = SCOPE, assetPath = ASSET_PATH, origin = 'http://dsh-pocket.test', now = () => Date.now() } = {}) {
  // 可推进的时钟：验证 fresh 10s 过期等时间相关分支，不靠真实等待。
  class ClockDate extends Date {
    static now() { return now(); }
  }
  const listeners = new Map();
  const events = [];
  const win = {
    location: { href: `${origin}/`, origin },
    fetch: fetchImpl,
    Response,
    Headers,
    Request,
    CustomEvent,
    DOMException,
    AbortController,
    URL,
    indexedDB: idb,
    document: createDocument(assetPath),
    __dshPocketCacheScope: scope,
    dispatchEvent(event) {
      events.push(event);
      const handlers = listeners.get(event.type) || [];
      for (const handler of handlers) handler(event);
      return true;
    },
    addEventListener(type, handler) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(handler);
    },
    removeEventListener(type, handler) {
      const handlers = listeners.get(type);
      if (!handlers) return;
      const index = handlers.indexOf(handler);
      if (index >= 0) handlers.splice(index, 1);
    },
  };

  const context = vm.createContext({
    window: win,
    self: win,
    Response,
    Headers,
    Request,
    CustomEvent,
    DOMException,
    AbortController,
    URL,
    Date: ClockDate,
    Promise,
    setTimeout,
    clearTimeout,
    indexedDB: idb,
    console,
  });
  new vm.Script(SCRIPT_BODY, { filename: 'dsh-pocket-boot-cache.js' }).runInContext(context);
  return { win, context, idb, events };
}

function sessionListRequest(rpcId, args = {}) {
  return JSON.stringify({
    type: 'client-request',
    rpcId,
    method: 'session/list',
    payload: { args: { _request: args } },
  });
}

function responseText(rpcId, items = [{ id: 's-1', title: '会话' }]) {
  return JSON.stringify({
    type: 'server-response',
    rpcId,
    result: { ok: true, value: { items } },
  });
}

function errorResponseText(rpcId) {
  return JSON.stringify({ type: 'server-response', rpcId, result: { ok: false, error: { message: 'nope' } } });
}

// 顶层 rpcId 不在 type 之后：RPC_HEAD_RE 无法匹配。item 里故意放了占位符 UUID，
// 让「body 任意位置含占位符」的粗校验（writeCache）也拦不住它——只有结构化的
// withPlaceholder 校验（必须真的替换掉顶层 rpcId）才能拒绝写缓存。
function responseTextWrongOrder(rpcId, items = [{ id: BOOT_CACHE_PLACEHOLDER_RPC_ID, title: '错序信封' }]) {
  return JSON.stringify({
    type: 'server-response',
    result: { ok: true, value: { items } },
    rpcId,
  });
}

function stableKey(rpcId, args = {}) {
  const parsed = JSON.parse(sessionListRequest(rpcId, args));
  delete parsed.rpcId;
  return JSON.stringify(parsed);
}

function jsonResponse(body, status = 200) {
  return new Response(body, { status, headers: { 'content-type': 'application/json' } });
}

async function waitFor(predicate, timeoutMs = 2000) {
  const start = Date.now();
  for (;;) {
    const value = await predicate();
    if (value) return value;
    if (Date.now() - start > timeoutMs) throw new Error('waitFor timeout');
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

test('DEFAULT_INJECT 包含启动快照脚本（带判重标记）', () => {
  assert.ok(BOOT_CACHE_SCRIPT.startsWith(`<script ${BOOT_CACHE_MARK}>`), '脚本带 data-dsh-pocket-boot-cache 标记');
  assert.ok(DEFAULT_INJECT.includes('data-dsh-pocket-boot-cache="1"'), 'DEFAULT_INJECT 注入快照脚本');
  assert.ok(DEFAULT_INJECT.includes('__dshPocketBootCacheInstalled'), '注入脚本有安装判重标志');
  assert.ok(!/\?\?|\?\./.test(SCRIPT_BODY), '注入脚本不得使用 ?? / ?.（旧 WebView 兼容）');
  assert.ok(!/\bawait\b/.test(SCRIPT_BODY), '注入脚本不得使用顶层 await');
  assert.equal(SESSION_LIST_REFRESH_EVENT, BOOT_CACHE_EVENT, '客户端 helper 监听的事件名与注入脚本一致');
  assert.equal(HELPER_STATE_KEY, BOOT_CACHE_STATE_KEY, '客户端 helper 读取的状态键与注入脚本一致');
});

test('冷启动 miss 走网络并写缓存；新页面同 payload 新 rpcId 命中缓存且不等待网络', async () => {
  const idb = createIdb();
  let coldCalls = 0;
  const cold = createEnvironment({
    idb,
    fetchImpl: async () => {
      coldCalls += 1;
      return jsonResponse(responseText('rpc-cold', [{ id: 'cold-1', title: '冷启动' }]));
    },
  });

  const first = await cold.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-cold') });
  const firstText = await first.text();
  assert.equal(coldCalls, 1, 'miss 必须打一次网络');
  assert.equal(first.headers.get('x-dsh-pocket-boot-cache'), null, 'miss 响应不加缓存标记');
  assert.match(firstText, /rpc-cold/, '网络响应保留当前 rpcId');

  const record = await waitFor(() => readRecord(idb));
  assert.equal(record.version, CACHE_VERSION);
  assert.equal(record.scope, SCOPE);
  assert.equal(record.assetRev, ASSET_REV);
  assert.equal(record.reqKey, stableKey('rpc-cold'));
  assert.ok(record.body.includes(BOOT_CACHE_PLACEHOLDER_RPC_ID), '缓存里的顶层 rpcId 换成占位符');
  assert.ok(!record.body.includes('rpc-cold'), '缓存里不保存上一次请求的 rpcId');
  assert.ok(record.body.includes('cold-1'), '缓存保存响应正文');

  let hitCalls = 0;
  const next = createEnvironment({
    idb,
    fetchImpl: () => {
      hitCalls += 1;
      throw new Error('cache hit must not touch network');
    },
  });
  const second = await next.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-new') });
  assert.equal(second.headers.get('x-dsh-pocket-boot-cache'), 'hit', '命中标记为 hit');
  const secondText = await second.text();
  assert.equal(hitCalls, 0, '命中缓存不发起网络请求');
  assert.match(secondText, /rpc-new/, '返回时把 rpcId 换回当前请求的');
  assert.ok(!secondText.includes(BOOT_CACHE_PLACEHOLDER_RPC_ID), '不把占位符暴露给客户端');
  assert.match(secondText, /cold-1/, '正文来自上次快照');
});

test('旧快照：立即返回 revalidated，后台重拉同 key 单飞，成功后 generation++/dispatch，fresh 复用', async () => {
  const idb = createIdb();
  let releaseBackground;
  let backgroundCalls = 0;
  let backgroundInit = null;
  const backgroundGate = new Promise((resolve) => { releaseBackground = resolve; });

  seedRecord(idb, {
    version: CACHE_VERSION,
    scope: SCOPE,
    assetRev: ASSET_REV,
    reqKey: stableKey('rpc-old'),
    body: responseText(BOOT_CACHE_PLACEHOLDER_RPC_ID, [{ id: 'old-1', title: '旧快照' }]),
    savedAt: Date.now() - 60_000,
  });

  const env = createEnvironment({
    idb,
    fetchImpl: (input, init) => {
      backgroundCalls += 1;
      backgroundInit = init;
      return backgroundGate.then(() => jsonResponse(responseText('rpc-bg', [{ id: 'new-1', title: '新列表' }])));
    },
  });

  const first = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-a'), headers: { 'content-type': 'application/json' } });
  assert.equal(first.headers.get('x-dsh-pocket-boot-cache'), 'revalidated', '旧缓存标记为 revalidated');
  const firstText = await first.text();
  assert.match(firstText, /rpc-a/, '立即返回旧快照时替换 rpcId');
  assert.match(firstText, /old-1/, '先渲染旧快照');
  assert.equal(backgroundCalls, 1, '后台重拉只发一次');
  assert.ok(backgroundInit && backgroundInit.signal, '后台重拉带 30s 超时 signal');
  assert.equal(backgroundInit.headers['x-dsh-pocket-no-slim-cache'], '1', '后台重拉带 no-slim 旁路头');

  // 后台重拉尚未返回：同 key 的第二个请求必须等同一个 promise，而不是再发网络。
  const secondPromise = env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-b') });
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(backgroundCalls, 1, '进行中的后台重拉不会被第二个请求重复发起');

  releaseBackground();
  const second = await secondPromise;
  assert.equal(second.headers.get('x-dsh-pocket-boot-cache'), 'revalidated', '等待中的请求也标记 revalidated');
  const secondText = await second.text();
  assert.match(secondText, /rpc-b/, '等待结果替换成第二个请求的 rpcId');
  assert.match(secondText, /new-1/, '等待中的请求拿到重拉结果');

  await waitFor(() => env.win[BOOT_CACHE_STATE_KEY] && env.win[BOOT_CACHE_STATE_KEY].generation === 1);
  const state = env.win[BOOT_CACHE_STATE_KEY];
  assert.equal(state.pending, false, '刷新完成后 pending=false');
  assert.equal(state.lastKey, stableKey('rpc-b'), '记录最后一次刷新的 key');
  assert.equal(env.events.length, 1, '只派发一次刷新事件');
  assert.equal(env.events[0].type, BOOT_CACHE_EVENT);
  assert.equal(env.events[0].detail.generation, 1);

  const updated = await waitFor(() => {
    const rec = readRecord(idb);
    return rec && rec.body.includes('new-1') ? rec : undefined;
  });
  assert.ok(updated.body.includes(BOOT_CACHE_PLACEHOLDER_RPC_ID), '更新后的快照仍用占位符 rpcId');
  assert.ok(updated.savedAt > Date.now() - 30_000, 'savedAt 已刷新');

  // fresh 10s 内复用：不再打网络，直接 revalidated（不是 hit）。
  const third = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-c') });
  assert.equal(backgroundCalls, 1, 'fresh 复用不产生第三次网络');
  assert.equal(third.headers.get('x-dsh-pocket-boot-cache'), 'revalidated');
  assert.match(await third.text(), /rpc-c/, 'fresh 响应替换为当前 rpcId');
});

test('后台刷新成功后 clear() 清掉单飞表/内存 fresh，同 key 请求重新打网络', async () => {
  const idb = createIdb();
  let calls = 0;
  seedRecord(idb, {
    version: CACHE_VERSION,
    scope: SCOPE,
    assetRev: ASSET_REV,
    reqKey: stableKey('rpc-old'),
    body: responseText(BOOT_CACHE_PLACEHOLDER_RPC_ID, [{ id: 'old' }]),
    savedAt: Date.now() - 60_000,
  });
  const env = createEnvironment({
    idb,
    fetchImpl: async () => {
      calls += 1;
      return jsonResponse(responseText('rpc-bg', [{ id: 'new' }]));
    },
  });

  const first = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-a') });
  assert.equal(first.headers.get('x-dsh-pocket-boot-cache'), 'revalidated');
  await waitFor(() => env.win[BOOT_CACHE_STATE_KEY] && env.win[BOOT_CACHE_STATE_KEY].generation === 1);
  assert.equal(calls, 1, '后台重拉一次');

  const cleared = await env.win.__dshPocketBootCache.clear();
  assert.equal(cleared, true, 'clear 删除 IndexedDB 记录');
  assert.equal(readRecord(idb), undefined, 'IDB 记录已删除');
  assert.equal(env.win[BOOT_CACHE_STATE_KEY].generation, 1, 'generation 不因 clear 回退');

  const afterClear = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-b') });
  assert.equal(calls, 2, 'clear 后同 key 请求必须重新打网络（单飞表不能泄漏已 resolve 的 promise）');
  assert.equal(afterClear.headers.get('x-dsh-pocket-boot-cache'), null, 'clear 后走网络路径');
  assert.match(await afterClear.text(), /rpc-b/);
});

test('缓存记录不含占位符 rpcId（信封格式变化）时首次请求回退网络', async () => {
  const idb = createIdb();
  let calls = 0;
  seedRecord(idb, {
    version: CACHE_VERSION,
    scope: SCOPE,
    assetRev: ASSET_REV,
    reqKey: stableKey('rpc-old'),
    // 旧格式/损坏记录：没有把顶层 rpcId 换成占位符。
    body: responseText('rpc-old', [{ id: 'stale' }]),
    savedAt: Date.now() - 1000,
  });
  const env = createEnvironment({
    idb,
    fetchImpl: async () => {
      calls += 1;
      return jsonResponse(responseText('rpc-live', [{ id: 'network' }]));
    },
  });

  const res = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-live') });
  assert.equal(calls, 1, '记录不可安全替换 rpcId 时必须回退网络');
  assert.equal(res.headers.get('x-dsh-pocket-boot-cache'), null, '不回缓存标记');
  const text = await res.text();
  assert.match(text, /rpc-live/, '返回当前请求的网络响应');
  assert.match(text, /network/);
  assert.ok(!text.includes('rpc-old'), '不得把旧记录的 rpcId 返回给客户端');
});

test('写路径：信封顺序变化导致 rpcId 无法替换时不写缓存、也不设 fresh', async () => {
  const idb = createIdb();
  let calls = 0;
  const env = createEnvironment({
    idb,
    fetchImpl: async (input, init) => {
      calls += 1;
      const rpcId = JSON.parse(init.body).rpcId;
      return jsonResponse(responseTextWrongOrder(rpcId));
    },
  });

  const first = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-wrong') });
  assert.equal(first.status, 200);
  assert.equal(first.headers.get('x-dsh-pocket-boot-cache'), null, '首次网络响应不标缓存');
  assert.match(await first.text(), /rpc-wrong/);
  // 给 cacheNetworkResponse 的 clone.text() → withPlaceholder → writeCache 留出异步窗口。
  await new Promise((resolve) => setTimeout(resolve, 50));
  assert.equal(readRecord(idb), undefined, '顶层 rpcId 未替换成功的正文不得写入 IndexedDB');
  assert.equal(env.events.length, 0, '前台网络写路径不得派发刷新事件');
  assert.equal(calls, 1);

  const second = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-second') });
  assert.equal(calls, 2, '同页第二次同 key 请求仍走网络（fresh 没有被错误设置）');
  assert.equal(second.headers.get('x-dsh-pocket-boot-cache'), null, '第二次仍是普通网络响应');
  assert.match(await second.text(), /rpc-second/);
});

test('后台重拉失败：保留旧缓存、不增 generation、不派发事件、后续同 key 走网络', async () => {
  const cases = [
    ['401', () => jsonResponse('{"error":"unauthorized"}', 401)],
    ['500', () => jsonResponse('{"error":"server"}', 500)],
    ['网络 reject', () => { throw new Error('offline'); }],
    ['200 + result.ok=false', () => jsonResponse(errorResponseText('rpc-bg'))],
    ['200 + 信封顺序错误', () => jsonResponse(responseTextWrongOrder('rpc-bg'))],
  ];

  for (const [label, makeFailure] of cases) {
    const idb = createIdb();
    let calls = 0;
    const oldBody = responseText(BOOT_CACHE_PLACEHOLDER_RPC_ID, [{ id: 'old', title: '旧快照' }]);
    const oldSavedAt = Date.now() - 60_000;
    seedRecord(idb, {
      version: CACHE_VERSION,
      scope: SCOPE,
      assetRev: ASSET_REV,
      reqKey: stableKey('rpc-old'),
      body: oldBody,
      savedAt: oldSavedAt,
    });
    const env = createEnvironment({
      idb,
      fetchImpl: async () => {
        calls += 1;
        return makeFailure();
      },
    });

    const first = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-a') });
    assert.equal(first.headers.get('x-dsh-pocket-boot-cache'), 'revalidated', `${label}: 先返回旧缓存`);
    assert.match(await first.text(), /old/, `${label}: 旧快照正文`);
    assert.equal(calls, 1, `${label}: 后台重拉已启动`);

    await waitFor(
      () => env.win[BOOT_CACHE_STATE_KEY] && env.win[BOOT_CACHE_STATE_KEY].pending === false,
      2000,
    );
    const state = env.win[BOOT_CACHE_STATE_KEY];
    assert.equal(state.pending, false, `${label}: pending 已复位`);
    assert.equal(state.generation, 0, `${label}: 失败不得增 generation`);
    assert.equal(env.events.length, 0, `${label}: 失败不得派发刷新事件`);

    const rec = readRecord(idb);
    assert.ok(rec, `${label}: 旧记录仍在`);
    assert.equal(rec.body, oldBody, `${label}: 旧缓存 body 原样保留`);
    assert.equal(rec.savedAt, oldSavedAt, `${label}: 旧缓存 savedAt 原样保留`);

    const secondPromise = env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-b') });
    if (label === '网络 reject') {
      await assert.rejects(secondPromise, (err) => err && err.message === 'offline', `${label}: 后续请求重打网络并原样抛错`);
    } else {
      const second = await secondPromise;
      assert.equal(second.headers.get('x-dsh-pocket-boot-cache'), null, `${label}: 后续请求无缓存标记`);
    }
    assert.equal(calls, 2, `${label}: 后台失败后同 key 请求必须重新打网络`);
  }
});

test('fresh 10s 过期后同 key 请求重新打网络（单飞表不残留已 settle 的 promise）', async () => {
  const idb = createIdb();
  let now = Date.now();
  let calls = 0;
  seedRecord(idb, {
    version: CACHE_VERSION,
    scope: SCOPE,
    assetRev: ASSET_REV,
    reqKey: stableKey('rpc-old'),
    body: responseText(BOOT_CACHE_PLACEHOLDER_RPC_ID, [{ id: 'old' }]),
    savedAt: now - 60_000,
  });
  const env = createEnvironment({
    idb,
    now: () => now,
    fetchImpl: async () => {
      calls += 1;
      return jsonResponse(responseText('rpc-bg', [{ id: 'new' }]));
    },
  });

  const first = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-a') });
  assert.equal(first.headers.get('x-dsh-pocket-boot-cache'), 'revalidated');
  await waitFor(() => env.win[BOOT_CACHE_STATE_KEY] && env.win[BOOT_CACHE_STATE_KEY].generation === 1);
  assert.equal(calls, 1);

  now += 11_000; // fresh 有效期 10s 已过
  const second = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-b') });
  assert.equal(calls, 2, 'fresh 过期后必须重新打网络，而不是复用已 settle 的 pending promise');
  assert.equal(second.headers.get('x-dsh-pocket-boot-cache'), null, '重打网络走普通响应');
  assert.match(await second.text(), /rpc-b/);
});

test('带 cursor 的 payload 不拦截、不读也不写缓存', async () => {
  const idb = createIdb();
  let calls = 0;
  const env = createEnvironment({
    idb,
    fetchImpl: async () => {
      calls += 1;
      return jsonResponse(responseText('rpc-cursor'));
    },
  });
  const res = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-cursor', { cursor: 'abc' }) });
  assert.equal(calls, 1, '非空 _request 原样走网络');
  assert.equal(res.headers.get('x-dsh-pocket-boot-cache'), null);
  await new Promise((resolve) => setTimeout(resolve, 50));
  assert.equal(readRecord(idb), undefined, 'cursor 请求不写缓存');
});

test('错误响应（401 / result.ok=false）不写缓存', async () => {
  for (const [label, makeResponse] of [
    ['401', () => jsonResponse('{"error":"unauthorized"}', 401)],
    ['result.ok=false', () => jsonResponse(errorResponseText('rpc-err'))],
  ]) {
    const idb = createIdb();
    const env = createEnvironment({ idb, fetchImpl: async () => makeResponse() });
    const res = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-err') });
    assert.equal(res.status, label === '401' ? 401 : 200);
    await new Promise((resolve) => setTimeout(resolve, 50));
    assert.equal(readRecord(idb), undefined, `${label} 不得写入缓存`);
    assert.equal(env.events.length, 0, `${label} 不得派发刷新事件`);
  }
});

test('scope / assetRev / version / TTL 不匹配时不命中缓存', async () => {
  const variants = [
    ['scope', (record) => { record.scope = 'other-scope'; }],
    ['assetRev', (record) => { record.assetRev = 'stale-rev'; }],
    ['version', (record) => { record.version = CACHE_VERSION + 1; }],
    ['TTL', (record) => { record.savedAt = Date.now() - BOOT_CACHE_TTL_MS - 1000; }],
  ];
  for (const [label, mutate] of variants) {
    const idb = createIdb();
    const record = {
      version: CACHE_VERSION,
      scope: SCOPE,
      assetRev: ASSET_REV,
      reqKey: stableKey('rpc-v'),
      body: responseText(BOOT_CACHE_PLACEHOLDER_RPC_ID, [{ id: 'cached' }]),
      savedAt: Date.now() - 1000,
    };
    mutate(record);
    seedRecord(idb, record);
    let calls = 0;
    const env = createEnvironment({
      idb,
      fetchImpl: async () => {
        calls += 1;
        return jsonResponse(responseText('rpc-v', [{ id: 'network' }]));
      },
    });
    const res = await env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-v') });
    assert.equal(calls, 1, `${label} 不匹配必须走网络`);
    assert.equal(res.headers.get('x-dsh-pocket-boot-cache'), null, `${label} 不匹配不得标记命中`);
    assert.match(await res.text(), /network/, `${label} 不匹配应拿到网络结果`);
  }
});

test('abort signal 已 aborted 时返回 AbortError，且不发起网络', async () => {
  let calls = 0;
  const env = createEnvironment({
    idb: createIdb(),
    fetchImpl: async () => {
      calls += 1;
      return jsonResponse(responseText('rpc-abort'));
    },
  });
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(
    env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-abort'), signal: controller.signal }),
    (err) => err && err.name === 'AbortError',
  );
  assert.equal(calls, 0, 'aborted 请求不触网');
});

test('匹配请求的真实网络失败原样抛出，不被缓存兜底重试', async () => {
  let calls = 0;
  const networkError = new Error('offline');
  const env = createEnvironment({
    idb: createIdb(),
    fetchImpl: async () => {
      calls += 1;
      throw networkError;
    },
  });
  await assert.rejects(
    env.win.fetch('/api/session/list', { method: 'POST', body: sessionListRequest('rpc-fail') }),
    (err) => err === networkError,
  );
  assert.equal(calls, 1, '网络失败不能触发第二次 originalFetch');
});

test('非匹配 URL / method / body 原样交给原始 fetch', async () => {
  const seen = [];
  const env = createEnvironment({
    idb: createIdb(),
    fetchImpl: async (input, init) => {
      seen.push({ input, init });
      return new Response('native', { status: 200 });
    },
  });

  const cases = [
    ['GET 同路径', '/api/session/list', { method: 'GET' }],
    ['POST 其他路径', '/api/session/other', { method: 'POST', body: sessionListRequest('rpc-x') }],
    ['跨源 URL', 'http://other.test/api/session/list', { method: 'POST', body: sessionListRequest('rpc-x') }],
  ];
  for (const [label, input, init] of cases) {
    seen.length = 0;
    const res = await env.win.fetch(input, init);
    assert.equal(await res.text(), 'native', `${label} 返回原响应`);
    assert.equal(seen.length, 1, `${label} 调用原始 fetch 一次`);
    assert.equal(seen[0].input, input, `${label} 原样透传 input`);
    assert.equal(seen[0].init, init, `${label} 原样透传 init`);
  }
});
