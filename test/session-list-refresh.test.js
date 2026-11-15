// 会话列表启动快照 → ctx.sessions.refresh() 桥测试。
//
// 关注点：事件驱动、同 generation 去重、120ms + 1200ms 两次补刷、安装时补一次、
// dispose 后不再触发、refresh 抛错/拒绝不炸页面。测试用缩短的 delays 避免等待。

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  installSessionListRefresh,
  SESSION_LIST_REFRESH_EVENT,
  BOOT_CACHE_STATE_KEY,
} from '../client/mobile/session-list-refresh.mjs';

const DELAYS = [10, 50];

function createWindow(state) {
  const listeners = new Map();
  return {
    [BOOT_CACHE_STATE_KEY]: state,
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
    listenerCount(type) {
      return (listeners.get(type) || []).length;
    },
    dispatch(type, generation) {
      const detail = generation === undefined ? undefined : { generation };
      for (const handler of [...(listeners.get(type) || [])]) handler({ type, detail });
    },
  };
}

function createSessions(onRefresh) {
  return {
    calls: 0,
    refresh() {
      this.calls += 1;
      if (onRefresh) return onRefresh(this.calls);
      return undefined;
    },
  };
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test('事件触发后按 120ms/1200ms（测试用短延迟）调度两次刷新', async () => {
  const win = createWindow();
  const sessions = createSessions();
  const dispose = installSessionListRefresh(sessions, { window: win, delays: DELAYS });
  try {
    win.dispatch(SESSION_LIST_REFRESH_EVENT, 1);
    assert.equal(sessions.calls, 0, '事件后不立即刷新（走 setTimeout 合并）');
    await wait(30);
    assert.equal(sessions.calls, 1, '第一次补刷已触发');
    await wait(60);
    assert.equal(sessions.calls, 2, '第二次补刷已触发（防被 listInflight 吞掉）');
  } finally {
    dispose();
  }
});

test('同 generation 重复事件不重复排期', async () => {
  const win = createWindow();
  const sessions = createSessions();
  const dispose = installSessionListRefresh(sessions, { window: win, delays: DELAYS });
  try {
    win.dispatch(SESSION_LIST_REFRESH_EVENT, 1);
    win.dispatch(SESSION_LIST_REFRESH_EVENT, 1);
    win.dispatch(SESSION_LIST_REFRESH_EVENT, 1);
    await wait(80);
    assert.equal(sessions.calls, 2, '同一 generation 只排一对刷新');
  } finally {
    dispose();
  }
});

test('更新 generation 会取消上一代尚未触发的补刷，只刷新最新一代', async () => {
  const win = createWindow();
  const sessions = createSessions();
  const dispose = installSessionListRefresh(sessions, { window: win, delays: DELAYS });
  try {
    win.dispatch(SESSION_LIST_REFRESH_EVENT, 1);
    await wait(30); // generation 1 的第一次已触发，第二次(50ms)尚未到
    assert.equal(sessions.calls, 1);
    win.dispatch(SESSION_LIST_REFRESH_EVENT, 2);
    await wait(70);
    assert.equal(sessions.calls, 3, 'generation 1 的第二次被取消，generation 2 触发两次');
  } finally {
    dispose();
  }
});

test('安装时已有 generation > 0：立刻补一次（事件早于插件 apply）', async () => {
  const win = createWindow({ generation: 3, pending: false, lastKey: 'k' });
  const sessions = createSessions();
  const dispose = installSessionListRefresh(sessions, { window: win, delays: DELAYS });
  try {
    await wait(80);
    assert.equal(sessions.calls, 2, '安装补刷同样有两次尝试');
  } finally {
    dispose();
  }
});

test('事件 detail 缺失时回退读 state.generation', async () => {
  const win = createWindow({ generation: 2, pending: false, lastKey: 'k' });
  const sessions = createSessions();
  const dispose = installSessionListRefresh(sessions, { window: win, delays: DELAYS });
  try {
    // 安装时已经按 generation 2 补过一次；这里派发一个 detail 缺失的重复事件。
    await wait(80);
    const before = sessions.calls;
    win.dispatch(SESSION_LIST_REFRESH_EVENT); // detail undefined → state.generation = 2
    await wait(80);
    assert.equal(sessions.calls, before, '同一 generation 仍去重');
  } finally {
    dispose();
  }
});

test('dispose 后清定时器、移除监听，不再刷新', async () => {
  const win = createWindow();
  const sessions = createSessions();
  const dispose = installSessionListRefresh(sessions, { window: win, delays: DELAYS });
  win.dispatch(SESSION_LIST_REFRESH_EVENT, 1);
  await wait(30);
  assert.equal(sessions.calls, 1, 'dispose 前第一次已触发');
  dispose();
  assert.equal(win.listenerCount(SESSION_LIST_REFRESH_EVENT), 0, '监听已移除');
  await wait(60);
  assert.equal(sessions.calls, 1, 'dispose 后第二次补刷被清除');
  win.dispatch(SESSION_LIST_REFRESH_EVENT, 2);
  await wait(60);
  assert.equal(sessions.calls, 1, 'dispose 后新事件不再刷新');
});

test('sessions.refresh 抛错/返回 rejected promise 不会炸，也不阻止第二次补刷', async () => {
  const win = createWindow();
  const sessions = createSessions(() => Promise.reject(new Error('boom')));
  const dispose = installSessionListRefresh(sessions, { window: win, delays: DELAYS });
  try {
    win.dispatch(SESSION_LIST_REFRESH_EVENT, 1);
    await wait(80);
    assert.equal(sessions.calls, 2, 'rejected promise 被吞掉，第二次仍执行');
  } finally {
    dispose();
  }
});

test('环境不支持时返回空 disposer（无 window / 无 refresh）', () => {
  const noRefresh = { };
  const dispose = installSessionListRefresh(noRefresh, { window: createWindow() });
  assert.equal(typeof dispose, 'function');
  assert.doesNotThrow(() => dispose());

  const sessions = createSessions();
  const dispose2 = installSessionListRefresh(sessions, { window: { addEventListener() {} } });
  assert.equal(typeof dispose2, 'function');
  assert.doesNotThrow(() => dispose2());
});
