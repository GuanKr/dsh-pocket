// 会话列表启动快照 → 宿主会话树刷新桥。
//
// 代理注入的启动脚本（lib/pocket-boot-cache.mjs）在后台重拉 session/list 成功后
// 会派发 dsh-pocket:session-list-cache-refreshed。本模块把该事件接到
// ctx.sessions.refresh() 上：宿主 manager.refreshList() 走全量 session.list +
// mergeOrderedBaseline，把新列表增量合并进 UI，不会把用户已经打开的会话重置。
//
// 单飞防护：事件可能正好撞上 manager.listInflight（宿主认为有一轮刷新在飞）而
// 被吞掉。所以每个 generation 安排两次：120ms 一次、1200ms 再补一次。第二次
// 读取的是启动脚本的 fresh 内存缓存（10s 有效），不会产生第二次网络请求。
//
// 纯 DOM 事件 + 定时器，不依赖 React / 宿主内部 API；便于 Node 单测。

export const SESSION_LIST_REFRESH_EVENT = 'dsh-pocket:session-list-cache-refreshed';
export const SESSION_LIST_REFRESH_DELAYS_MS = [120, 1200];
export const BOOT_CACHE_STATE_KEY = '__dshPocketSessionListCache';

const noop = () => {};

function resolveWindow(options) {
  if (options && options.window) return options.window;
  if (typeof window !== 'undefined') return window;
  if (typeof globalThis !== 'undefined' && globalThis.window) return globalThis.window;
  return undefined;
}

/**
 * 安装刷新监听。返回 disposer（总是函数；环境不支持时是空函数）。
 *
 * @param {{ refresh?: () => unknown } | undefined} sessions 宿主 ctx.sessions（公共 ISessions）
 * @param {{ window?: object, delays?: number[] }} [options] 测试/宿主注入用
 */
export function installSessionListRefresh(sessions, options = {}) {
  const win = resolveWindow(options);
  if (!win || typeof win.addEventListener !== 'function' || !sessions || typeof sessions.refresh !== 'function') {
    return noop;
  }

  const delays = Array.isArray(options.delays) && options.delays.length > 0
    ? options.delays.filter((ms) => Number.isFinite(ms) && ms >= 0)
    : SESSION_LIST_REFRESH_DELAYS_MS;
  if (delays.length === 0) return noop;

  let disposed = false;
  let timers = [];
  let lastScheduledGeneration = 0;

  const clearTimers = () => {
    for (const timer of timers) clearTimeout(timer);
    timers = [];
  };

  const callRefresh = () => {
    if (disposed) return;
    try {
      const result = sessions.refresh.call(sessions);
      if (result && typeof result.catch === 'function') result.catch(noop);
    } catch {
      // 刷新失败不能影响页面：下一次事件/下一次打开仍会再试。
    }
  };

  const schedule = (generation) => {
    if (disposed) return;
    if (!Number.isFinite(generation) || generation <= 0) return;
    if (generation <= lastScheduledGeneration) return;
    lastScheduledGeneration = generation;
    // 同一批里出现更新的 generation：取消上一代尚未触发的补刷新，只保留最新一代。
    clearTimers();
    for (const delay of delays) {
      timers.push(setTimeout(callRefresh, delay));
    }
  };

  const readGeneration = (event) => {
    const detail = event && event.detail && event.detail.generation;
    if (Number.isFinite(detail) && detail > 0) return detail;
    const state = win[BOOT_CACHE_STATE_KEY];
    return state && Number.isFinite(state.generation) ? state.generation : 0;
  };

  const onRefreshed = (event) => schedule(readGeneration(event));

  win.addEventListener(SESSION_LIST_REFRESH_EVENT, onRefreshed);

  // 事件可能早于插件 apply 派发（启动脚本在 <head> 最前面跑）。安装时补一次。
  const bootState = win[BOOT_CACHE_STATE_KEY];
  if (bootState && Number.isFinite(bootState.generation) && bootState.generation > 0) {
    schedule(bootState.generation);
  }

  return () => {
    if (disposed) return;
    disposed = true;
    clearTimers();
    try {
      win.removeEventListener(SESSION_LIST_REFRESH_EVENT, onRefreshed);
    } catch {
      // 某些极简 window 桩没有 removeEventListener；dispose 的其余部分仍已完成。
    }
  };
}
