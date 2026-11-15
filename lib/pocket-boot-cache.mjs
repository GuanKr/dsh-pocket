// 会话列表启动快照缓存（移动端首屏）。
//
// 手机每次打开页面，DSH 连接层都会立刻 POST /api/session/list 拉全量会话列表
// （实测约 3.16MB JSON / 2579 条 / 2~2.5s）。在等待真实列表期间，会话树是空的，
// 首屏看起来像「全新载入」。本模块导出一段经典内联脚本，由代理注入到 HTML <head>
// 最前面（早于应用脚本），在 window.fetch 上做两件事：
//
//   1) 第一次 session/list 请求先读 IndexedDB 快照，命中就立即返回上次的列表
//      （把顶层 rpcId 换成当前请求的），同时后台用真实网络重新拉取；
//   2) 后台重拉成功后更新快照，并派发 dsh-pocket:session-list-cache-refreshed
//      事件；pocket 客户端插件监听该事件后调用 ctx.sessions.refresh()，宿主
//      的 mergeOrderedBaseline 会把新列表增量合并进 UI。
//
// 约束（见 implementation card）：
//   - 手机经局域网 http:// 访问时 Service Worker 不可用，所以只能用 IndexedDB；
//   - 只拦截同源 POST /api/session/list 且 payload.args._request 为空对象的请求；
//   - 脚本用 ES5 风格（var/function、无可选链/空值合并/顶层 await），
//     兼容旧 Android WebView / iOS Safari；
//   - 3MB 响应绝不做整包 JSON.parse：rpcId 只替换响应开头的那一段。
//
// 记录形如 { version, scope, assetRev, reqKey, body, savedAt }：
//   - scope 由代理按访问凭据派生（见 lib/proxy.mjs 的 cacheScopeFor），
//     防止同一浏览器换 PIN/换会话后串用别人的列表；
//   - assetRev 是 /assets/index-<hash>.js 的 hash，客户端升级后旧快照自动失效；
//   - reqKey 是去掉 rpcId 的请求体 JSON（稳定键），不同工作区/cursor 不串台。

export const CACHE_VERSION = 1;
export const BOOT_CACHE_MARK = 'data-dsh-pocket-boot-cache="1"';
export const CACHE_SCOPE_MARK = 'data-dsh-pocket-cache-scope="1"';
export const BOOT_CACHE_DB_NAME = 'dsh-pocket-cache-v1';
export const BOOT_CACHE_STORE = 'kv';
export const BOOT_CACHE_RECORD_KEY = 'session-list';
export const BOOT_CACHE_EVENT = 'dsh-pocket:session-list-cache-refreshed';
export const BOOT_CACHE_STATE_KEY = '__dshPocketSessionListCache';
export const BOOT_CACHE_SCOPE_KEY = '__dshPocketCacheScope';
export const BOOT_CACHE_INSTALLED_KEY = '__dshPocketBootCacheInstalled';
export const BOOT_CACHE_API_KEY = '__dshPocketBootCache';
export const BOOT_CACHE_PLACEHOLDER_RPC_ID = '00000000-0000-4000-8000-000000000000';
export const BOOT_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const BOOT_CACHE_RECENT_MS = 15 * 1000;
export const BOOT_CACHE_FRESH_MS = 10 * 1000;
export const BOOT_CACHE_MAX_BODY = 12 * 1024 * 1024;

/**
 * 给 HTML 注入的 scope 片段：window.__dshPocketCacheScope 由代理按当前请求的
 * cookie/sessionKey 计算，必须排在 BOOT_CACHE_SCRIPT 之前（同一段注入内容最前面）。
 */
export function cacheScopeScript(scope) {
  const raw = String(scope ?? 'default');
  const value = /^[A-Za-z0-9_-]{1,64}$/.test(raw) ? raw : 'default';
  return '<script ' + CACHE_SCOPE_MARK + '>window.' + BOOT_CACHE_SCOPE_KEY + '=' + JSON.stringify(value) + ';</' + 'script>';
}

// 注入脚本本体。用 ES5 写法；不要在这里出现反引号或 </script> 字面量。
// 常数值通过下面的占位符替换注入，避免两处常量漂移（测试会核对）。
const SCRIPT_BODY = String.raw`(function () {
  try {
    var W = typeof window !== 'undefined' ? window : (typeof self !== 'undefined' ? self : null);
    if (!W || W['__DshPocketInstalledKey__']) return;
    var originalFetch = W.fetch;
    if (typeof originalFetch !== 'function') return;
    W['__DshPocketInstalledKey__'] = true;

    var CACHE_VERSION = __DshPocketCacheVersion__;
    var PLACEHOLDER_RPC_ID = '__DshPocketPlaceholderRpcId__';
    var DB_NAME = '__DshPocketDbName__';
    var STORE_NAME = '__DshPocketStore__';
    var RECORD_KEY = '__DshPocketRecordKey__';
    var EVENT_NAME = '__DshPocketEvent__';
    var STATE_KEY = '__DshPocketStateKey__';
    var SCOPE_KEY = '__DshPocketScopeKey__';
    var API_KEY = '__DshPocketApiKey__';
    var TTL_MS = __DshPocketTtlMs__;
    var RECENT_MS = __DshPocketRecentMs__;
    var FRESH_MS = __DshPocketFreshMs__;
    var MAX_BODY = __DshPocketMaxBody__;
    var IDB_TIMEOUT_MS = 600;
    var REFRESH_TIMEOUT_MS = 30000;
    var RPC_HEAD_RE = /^(\s*\{\s*"type"\s*:\s*"server-response"\s*,\s*"rpcId"\s*:\s*")[^"]*(")/;
    var INDEX_ASSET_RE = /(?:^|\/)index-([A-Za-z0-9_-]+)\.js(?:[?#]|$)/;

    var bootHandled = false;
    var fresh = null;
    var pendingByKey = {};
    var lastWriteKey = null;
    var lastWriteBody = null;
    var idbBroken = false;
    var idbPromise = null;

    function globalCtor(name) {
      try { if (W && W[name]) return W[name]; } catch (e) {}
      try { if (typeof self !== 'undefined' && self && self[name]) return self[name]; } catch (e) {}
      return null;
    }

    function makeAbortError() {
      var D = globalCtor('DOMException');
      if (typeof D === 'function') {
        try { return new D('Aborted', 'AbortError'); } catch (e) {}
      }
      var err = new Error('Aborted');
      err.name = 'AbortError';
      return err;
    }

    function isAborted(signal) {
      return !!(signal && signal.aborted);
    }

    function inputUrl(input) {
      if (typeof input === 'string') return input;
      if (input && typeof input.url === 'string') return input.url;
      return String(input);
    }

    function inputMethod(input, init) {
      if (init && typeof init.method === 'string') return init.method.toUpperCase();
      if (input && typeof input.method === 'string') return input.method.toUpperCase();
      return 'GET';
    }

    function parseUrl(raw) {
      var U = globalCtor('URL');
      if (!U) return null;
      var base = (W.location && W.location.href) || 'http://dsh-pocket.invalid/';
      try { return new U(raw, base); } catch (e) { return null; }
    }

    function isSameOrigin(u) {
      var loc = W.location;
      if (!loc) return true;
      if (loc.origin) return u.origin === loc.origin;
      if (loc.protocol && loc.host) return u.protocol + '//' + u.host === loc.protocol + '//' + loc.host;
      return true;
    }

    function parseSessionListRequest(body) {
      if (typeof body !== 'string') return null;
      var parsed;
      try { parsed = JSON.parse(body); } catch (e) { return null; }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      if (typeof parsed.rpcId !== 'string' || parsed.rpcId === '') return null;
      var args = parsed.payload && parsed.payload.args;
      var request = args && args._request;
      if (!request || typeof request !== 'object' || Array.isArray(request)) return null;
      for (var k in request) {
        if (Object.prototype.hasOwnProperty.call(request, k)) return null;
      }
      var stable = {};
      for (var key in parsed) {
        if (Object.prototype.hasOwnProperty.call(parsed, key) && key !== 'rpcId') stable[key] = parsed[key];
      }
      return { rpcId: parsed.rpcId, reqKey: JSON.stringify(stable) };
    }

    function matchRequest(input, init) {
      if (!init || typeof init.body !== 'string') return null;
      if (inputMethod(input, init) !== 'POST') return null;
      var u = parseUrl(inputUrl(input));
      if (!u || u.pathname !== '/api/session/list' || !isSameOrigin(u)) return null;
      var parsed = parseSessionListRequest(init.body);
      if (!parsed) return null;
      return { input: input, init: init, rpcId: parsed.rpcId, reqKey: parsed.reqKey, signal: init.signal || null };
    }

    function currentScope() {
      var v = W[SCOPE_KEY];
      return typeof v === 'string' && v ? v : 'default';
    }

    function currentAssetRev() {
      try {
        var doc = W.document;
        if (!doc || typeof doc.querySelector !== 'function') return 'unknown';
        var el = doc.querySelector('script[src*="/assets/index-"]');
        if (!el) return 'unknown';
        var src = (el.getAttribute && el.getAttribute('src')) || el.src || '';
        var m = INDEX_ASSET_RE.exec(String(src));
        return m ? m[1] : 'unknown';
      } catch (e) { return 'unknown'; }
    }

    function cacheMatches(rec, reqKey, scope, assetRev) {
      if (!rec || typeof rec !== 'object') return false;
      if (rec.version !== CACHE_VERSION) return false;
      if (rec.scope !== scope) return false;
      if (rec.assetRev !== assetRev) return false;
      if (rec.reqKey !== reqKey) return false;
      if (typeof rec.body !== 'string') return false;
      if (typeof rec.savedAt !== 'number') return false;
      if (Date.now() - rec.savedAt > TTL_MS) return false;
      return true;
    }

    function withTimeout(promise, ms, label) {
      return new Promise(function (resolve, reject) {
        var done = false;
        var timer = setTimeout(function () {
          if (done) return;
          done = true;
          reject(new Error(label || 'timeout'));
        }, ms);
        promise.then(function (value) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve(value);
        }, function (err) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          reject(err);
        });
      });
    }

    function openDb() {
      if (idbBroken) return Promise.reject(new Error('idb-unavailable'));
      if (idbPromise) return idbPromise;
      idbPromise = new Promise(function (resolve, reject) {
        var idb = W.indexedDB || globalCtor('indexedDB');
        if (!idb) { reject(new Error('no-idb')); return; }
        var req;
        try { req = idb.open(DB_NAME, 1); } catch (e) { reject(e); return; }
        if (!req) { reject(new Error('idb-open-failed')); return; }
        req.onupgradeneeded = function () {
          try {
            if (!req.result.objectStoreNames || !req.result.objectStoreNames.contains(STORE_NAME)) {
              req.result.createObjectStore(STORE_NAME);
            }
          } catch (e) {}
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error || new Error('idb-open-failed')); };
        req.onblocked = function () { reject(new Error('idb-blocked')); };
      });
      idbPromise.then(null, function () { idbBroken = true; });
      return idbPromise;
    }

    function idbGet() {
      return withTimeout(openDb().then(function (db) {
        return new Promise(function (resolve, reject) {
          var req;
          try { req = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(RECORD_KEY); } catch (e) { reject(e); return; }
          req.onsuccess = function () { resolve(req.result); };
          req.onerror = function () { reject(req.error || new Error('idb-get-failed')); };
        });
      }), IDB_TIMEOUT_MS, 'idb-get-timeout');
    }

    function idbPut(record) {
      return withTimeout(openDb().then(function (db) {
        return new Promise(function (resolve, reject) {
          var req;
          try { req = db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(record, RECORD_KEY); } catch (e) { reject(e); return; }
          req.onsuccess = function () { resolve(true); };
          req.onerror = function () { reject(req.error || new Error('idb-put-failed')); };
        });
      }), IDB_TIMEOUT_MS, 'idb-put-timeout');
    }

    function idbDelete() {
      return withTimeout(openDb().then(function (db) {
        return new Promise(function (resolve, reject) {
          var req;
          try { req = db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME)['delete'](RECORD_KEY); } catch (e) { reject(e); return; }
          req.onsuccess = function () { resolve(true); };
          req.onerror = function () { reject(req.error || new Error('idb-delete-failed')); };
        });
      }), IDB_TIMEOUT_MS, 'idb-delete-timeout');
    }

    function writeCache(reqKey, body, scope, assetRev, savedAt) {
      if (typeof body !== 'string' || body.length > MAX_BODY) return;
      // 只写「顶层 rpcId 已换成占位符」的正文：如果响应信封格式变化导致替换
      // 失败，存进去的就是后台请求的旧 rpcId，命中后客户端会丢弃整包。
      if (body.indexOf(PLACEHOLDER_RPC_ID) === -1) return;
      if (lastWriteKey === reqKey && lastWriteBody === body) return;
      lastWriteKey = reqKey;
      lastWriteBody = body;
      var record = {
        version: CACHE_VERSION,
        scope: scope,
        assetRev: assetRev,
        reqKey: reqKey,
        body: body,
        savedAt: savedAt || Date.now()
      };
      try {
        idbPut(record).then(null, function () {});
      } catch (e) {}
    }

    function readContentLength(res) {
      try {
        var value = res && res.headers && res.headers.get ? res.headers.get('content-length') : null;
        return value ? Number(value) : 0;
      } catch (e) { return 0; }
    }

    function isSuccessBody(text) {
      if (typeof text !== 'string') return false;
      if (text.indexOf('"result":{"ok":true') !== -1) return true;
      return /"result"\s*:\s*\{\s*"ok"\s*:\s*true/.test(text);
    }

    function replaceRpcId(text, rpcId) {
      return String(text).replace(RPC_HEAD_RE, function (m, head, tail) {
        return head + rpcId + tail;
      });
    }

    // 把响应 rpcId 换成占位符并验证替换确实发生；格式不符时返回 null，
    // 调用方必须放弃写缓存（宁可多打一次网络，也不能把旧 rpcId 存进去）。
    function withPlaceholder(text) {
      var out = replaceRpcId(text, PLACEHOLDER_RPC_ID);
      if (out === text || out.indexOf(PLACEHOLDER_RPC_ID) === -1) return null;
      return out;
    }

    function cachedResponse(body, rpcId, marker) {
      var R = globalCtor('Response');
      if (!R) throw new Error('no-response-constructor');
      if (typeof body !== 'string' || body.indexOf(PLACEHOLDER_RPC_ID) === -1) {
        throw new Error('cache-body-without-rpc-placeholder');
      }
      return new R(replaceRpcId(body, rpcId), {
        status: 200,
        headers: {
          'content-type': 'application/json',
          'x-dsh-pocket-boot-cache': marker
        }
      });
    }

    function state() {
      var s = W[STATE_KEY];
      if (!s || typeof s !== 'object') {
        s = { generation: 0, pending: false, lastKey: null };
        W[STATE_KEY] = s;
      }
      if (typeof s.generation !== 'number') s.generation = 0;
      return s;
    }

    function dispatchRefreshed(generation) {
      var C = globalCtor('CustomEvent');
      if (!C) return;
      try {
        W.dispatchEvent(new C(EVENT_NAME, { detail: { generation: generation } }));
      } catch (e) {}
    }

    function copyInit(init) {
      var out = {};
      if (init && typeof init === 'object') {
        for (var k in init) {
          if (Object.prototype.hasOwnProperty.call(init, k)) out[k] = init[k];
        }
      }
      return out;
    }

    function withNoSlimHeader(headers) {
      var name = 'x-dsh-pocket-no-slim-cache';
      var H = globalCtor('Headers');
      if (!headers) {
        var plain = {};
        plain[name] = '1';
        return plain;
      }
      if (typeof H === 'function' && headers instanceof H) {
        try { var h = new H(headers); h.set(name, '1'); return h; } catch (e) {}
      }
      if (typeof headers.forEach === 'function' && typeof headers.set === 'function' && H) {
        try { var h2 = new H(headers); h2.set(name, '1'); return h2; } catch (e) {}
      }
      if (Array.isArray(headers)) {
        var arr = [];
        var found = false;
        for (var i = 0; i < headers.length; i++) {
          var pair = headers[i];
          if (pair && String(pair[0]).toLowerCase() === name) {
            found = true;
            arr.push([name, '1']);
          } else {
            arr.push(pair);
          }
        }
        if (!found) arr.push([name, '1']);
        return arr;
      }
      var copy = {};
      var existing = false;
      for (var key in headers) {
        if (!Object.prototype.hasOwnProperty.call(headers, key)) continue;
        if (String(key).toLowerCase() === name) {
          copy[key] = '1';
          existing = true;
        } else {
          copy[key] = headers[key];
        }
      }
      if (!existing) copy[name] = '1';
      return copy;
    }

    function startRevalidate(ctx) {
      var key = ctx.reqKey;
      if (pendingByKey[key]) return pendingByKey[key];
      var st = state();
      st.pending = true;
      st.lastKey = key;
      var scope = currentScope();
      var assetRev = currentAssetRev();
      var bgInit = copyInit(ctx.init);
      delete bgInit.signal;
      bgInit.headers = withNoSlimHeader(bgInit.headers);
      var timer = null;
      var AC = globalCtor('AbortController');
      if (typeof AC === 'function') {
        try {
          var controller = new AC();
          bgInit.signal = controller.signal;
          timer = setTimeout(function () {
            try { controller.abort(); } catch (e) {}
          }, REFRESH_TIMEOUT_MS);
        } catch (e) {}
      }
      var p = originalFetch.call(W, ctx.input, bgInit).then(function (res) {
        if (!res || !res.ok) throw new Error('revalidate-not-ok');
        var declared = readContentLength(res);
        if (declared && declared > MAX_BODY) throw new Error('revalidate-too-large');
        return res.text();
      }).then(function (text) {
        if (typeof text !== 'string' || text.length > MAX_BODY) throw new Error('revalidate-too-large');
        if (!isSuccessBody(text)) throw new Error('revalidate-not-main');
        var body = withPlaceholder(text);
        if (body === null) throw new Error('revalidate-no-rpc-envelope');
        writeCache(key, body, scope, assetRev, Date.now());
        fresh = { reqKey: key, body: body, until: Date.now() + FRESH_MS };
        st.generation = (st.generation || 0) + 1;
        st.pending = false;
        st.lastKey = key;
        if (timer) clearTimeout(timer);
        dispatchRefreshed(st.generation);
        return { ok: true, body: body };
      });
      // 清理必须挂在链尾，而不是 succeeds 分支的兄弟 reject 参数上：
      // p.then(onOk, onErr) 的 onErr 只接上一段的拒绝，不接 onOk 自己抛出的
      // 验错（200 + result.ok=false、信封顺序不符都会在 onOk 里 throw）。
      // 早先那版会把 pending 永久留在 true、30s 定时器也不清。
      // 单飞表同理：settle 后必须删除，否则同 key 请求会永远命中已 resolve 的 promise。
      var settled = p.then(function (result) {
        st.pending = false;
        if (timer) clearTimeout(timer);
        if (pendingByKey[key] === settled) delete pendingByKey[key];
        return result;
      }, function (err) {
        st.pending = false;
        if (timer) clearTimeout(timer);
        if (pendingByKey[key] === settled) delete pendingByKey[key];
        throw err;
      });
      pendingByKey[key] = settled;
      settled.then(null, function () {});
      return settled;
    }

    function cacheNetworkResponse(res, reqKey) {
      if (!res || !res.ok) return;
      var declared = readContentLength(res);
      if (declared && declared > MAX_BODY) return;
      var clone;
      try { clone = res.clone(); } catch (e) { return; }
      clone.text().then(function (text) {
        try {
          if (typeof text !== 'string' || text.length > MAX_BODY) return;
          if (!isSuccessBody(text)) return;
          var cached = withPlaceholder(text);
          if (cached === null) return;
          writeCache(reqKey, cached, currentScope(), currentAssetRev(), Date.now());
        } catch (e) {}
      }, function () {});
    }

    // 网络路径的拒绝必须原样抛回调用方：外层兜底只负责「缓存自身异常 → 改用
    // originalFetch」，不能把一次真实网络失败误当成缓存异常再重试一遍（同一请求
    // 会打两次网络）。用标记区分，最后抛回原始错误对象。
    function passthroughError(err) {
      var wrapped = new Error('dsh-pocket-network-passthrough');
      wrapped.__dshPocketPassthrough = true;
      wrapped.__dshPocketOriginal = err;
      return wrapped;
    }

    function network(ctx) {
      return originalFetch.call(W, ctx.input, ctx.init).then(function (res) {
        try { cacheNetworkResponse(res, ctx.reqKey); } catch (e) {}
        return res;
      }, function (err) {
        throw passthroughError(err);
      });
    }

    function handleMatching(ctx) {
      if (isAborted(ctx.signal)) return Promise.reject(makeAbortError());

      if (fresh && fresh.reqKey === ctx.reqKey && Date.now() < fresh.until) {
        if (isAborted(ctx.signal)) return Promise.reject(makeAbortError());
        return Promise.resolve(cachedResponse(fresh.body, ctx.rpcId, 'revalidated'));
      }

      var pending = pendingByKey[ctx.reqKey];
      if (pending) {
        return pending.then(function (result) {
          if (isAborted(ctx.signal)) throw makeAbortError();
          return cachedResponse(result.body, ctx.rpcId, 'revalidated');
        }, function () {
          if (isAborted(ctx.signal)) throw makeAbortError();
          return network(ctx);
        });
      }

      if (bootHandled) return network(ctx);
      bootHandled = true;

      var scope = currentScope();
      var assetRev = currentAssetRev();
      return idbGet().then(function (rec) {
        if (isAborted(ctx.signal)) throw makeAbortError();
        if (!cacheMatches(rec, ctx.reqKey, scope, assetRev)) return network(ctx);
        var age = Date.now() - rec.savedAt;
        if (age <= RECENT_MS) {
          return cachedResponse(rec.body, ctx.rpcId, 'hit');
        }
        // 后台重拉只是锦上添花：即使它连启动都同步抛错（畸形 input 等），
        // 也不能把已经命中的旧快照丢掉。
        try { startRevalidate(ctx).then(null, function () {}); } catch (e) {}
        return cachedResponse(rec.body, ctx.rpcId, 'revalidated');
      }, function () {
        if (isAborted(ctx.signal)) throw makeAbortError();
        return network(ctx);
      });
    }

    function clearCache() {
      fresh = null;
      bootHandled = false;
      pendingByKey = {};
      lastWriteKey = null;
      lastWriteBody = null;
      try {
        return idbDelete().then(function () { return true; }, function () { return false; });
      } catch (e) {
        return Promise.resolve(false);
      }
    }

    W.fetch = function (input, init) {
      var ctx = null;
      try { ctx = matchRequest(input, init); } catch (e) { ctx = null; }
      if (!ctx) return originalFetch.call(W, input, init);
      try {
        return handleMatching(ctx).then(null, function (err) {
          if (err && err.__dshPocketPassthrough) throw err.__dshPocketOriginal;
          if (err && err.name === 'AbortError') throw err;
          return originalFetch.call(W, input, init);
        });
      } catch (e) {
        return originalFetch.call(W, input, init);
      }
    };

    try {
      W[API_KEY] = { version: CACHE_VERSION, clear: clearCache };
    } catch (e) {}
  } catch (e) {}
})();`;

function fillScript(template) {
  return template
    .split('__DshPocketCacheVersion__').join(String(CACHE_VERSION))
    .split('__DshPocketPlaceholderRpcId__').join(BOOT_CACHE_PLACEHOLDER_RPC_ID)
    .split('__DshPocketDbName__').join(BOOT_CACHE_DB_NAME)
    .split('__DshPocketStore__').join(BOOT_CACHE_STORE)
    .split('__DshPocketRecordKey__').join(BOOT_CACHE_RECORD_KEY)
    .split('__DshPocketEvent__').join(BOOT_CACHE_EVENT)
    .split('__DshPocketStateKey__').join(BOOT_CACHE_STATE_KEY)
    .split('__DshPocketScopeKey__').join(BOOT_CACHE_SCOPE_KEY)
    .split('__DshPocketInstalledKey__').join(BOOT_CACHE_INSTALLED_KEY)
    .split('__DshPocketApiKey__').join(BOOT_CACHE_API_KEY)
    .split('__DshPocketTtlMs__').join(String(BOOT_CACHE_TTL_MS))
    .split('__DshPocketRecentMs__').join(String(BOOT_CACHE_RECENT_MS))
    .split('__DshPocketFreshMs__').join(String(BOOT_CACHE_FRESH_MS))
    .split('__DshPocketMaxBody__').join(String(BOOT_CACHE_MAX_BODY));
}

export const BOOT_CACHE_SCRIPT = '<script ' + BOOT_CACHE_MARK + '>' + fillScript(SCRIPT_BODY) + '</' + 'script>';
