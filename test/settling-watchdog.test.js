// settling 卡死判定（2026-10-28 反馈：宿主重连后输入框会消失）
//
// 被测对象是纯判定模块 client/mobile/settling-watchdog.mjs；DOM 接线在 mobile-apply.tsx，
// 这里只对「何时算卡死、何时允许 resync、何时需要先换 socket」下断言——那正是最容易写错、
// 也最伤用户的分支。
//
// 背景（详见模块文件头）：宿主在 [data-phase=settling] 时 visibility:hidden 藏起 composer
// 座位，该 phase 依赖 openState === "loading"；这个 'loading' 没人接手，座位永久不可见。
// 用户实际跑 iOS 主屏 PWA：页面冻结后 socket 已死但 readyState 仍为 1，连断线事件都没有，
// 所以首版「靠断线证据」的判据在本机上失效，现已改为「页面恢复 / 结构性矛盾 / 超长 loading」。
//
// 2026-11-12（评审 §3.3：断线感知 < 3s）追加后半段：同一个「socket 死得无声无息」的事实
// 也否掉了旧的链路看门狗（状态判据连续 12s 为 down 才重连，对静默断线完全无感）。现在
// 状态快照与前台探活并行，判定/退避在 createLinkLiveness 里。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const {
  createSettlingGuard,
  createFreezeDetector,
  resolveLinkVerdict,
  SETTLING_STALE_MS,
  HARD_STUCK_MS,
  MAX_REPAIR_ATTEMPTS,
  FREEZE_GAP_MS,
  createLinkLiveness,
  LINK_PING_MS,
  LINK_TICK_MS,
  LINK_PROBE_TIMEOUT_MS,
  LINK_BACKOFF_MS,
  classifyLink,
  LINK_PROBE_RETRY_MS,
  LINK_PROBE_BACKOFF_MS,
  LINK_HOST_STUCK_MS,
  LINK_COLD_STUCK_MS,
  LINK_RECONNECT_COOLDOWN_MS,
  LINK_RECONNECT_SETTLE_MS,
  LINK_RESUME_GRACE_MS,
  LINK_BANNER_GRACE_MS,
  LINK_BANNER_BACK_MS,
} = await import('../client/mobile/settling-watchdog.mjs');

const extraStyles = readFileSync(
  new URL('../client/mobile/pocket/extra-styles.css.ts', import.meta.url),
  'utf8',
);
const linkAndSettling = readFileSync(
  new URL('../client/mobile/pocket/link-and-settling.ts', import.meta.url),
  'utf8',
);
const cssStart = extraStyles.indexOf('export const POCKET_EXTRA_CSS');
const cssOpen = extraStyles.indexOf('`', cssStart);
const css = extraStyles.slice(cssOpen + 1, extraStyles.indexOf('`', cssOpen + 1));
const bundle = readFileSync(new URL('../client/client.mobile.js', import.meta.url), 'utf8');

const DOWN = { down: true, usable: false };
const UP = { down: false, usable: true };
const IDLE = { waiting: false, stale: false, repair: false, reconnect: false };
const LOADING = { openState: 'loading' };

test('resolveLinkVerdict：generation 存在时以它为准（undefined = 断线）', () => {
  assert.deepEqual(resolveLinkVerdict({ hasGeneration: true, generation: undefined }), DOWN);
  assert.deepEqual(resolveLinkVerdict({ hasGeneration: true, generation: { id: 1 } }), UP);
  // generation 可用时即使 state 报 connected，也以 generation 为准：断连瞬间
  // generation 先被 publish 成 undefined，state 滞后一帧属于预期。
  assert.deepEqual(
    resolveLinkVerdict({ hasGeneration: true, generation: undefined, state: 'connected' }),
    DOWN,
  );
});

test('resolveLinkVerdict：无 generation 时退化到 state', () => {
  assert.deepEqual(resolveLinkVerdict({ hasGeneration: false, state: 'disconnected' }), DOWN);
  assert.deepEqual(resolveLinkVerdict({ hasGeneration: false, state: 'connecting' }), DOWN);
  assert.deepEqual(resolveLinkVerdict({ hasGeneration: false, state: 'connected' }), UP);
  // 读不到 state（形状差异）→ 视为可用；宁可不动，也不误修。
  assert.deepEqual(resolveLinkVerdict({ hasGeneration: false, state: undefined }), UP);
});

test('没有证据就不介入：cold/error 与「已开但还早」都不动手', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  // cold / error 本来就不会保持 settling，任何时长都不该有动作——尤其不能 resync。
  for (const state of ['cold', 'error']) {
    for (const t of [1000, SETTLING_STALE_MS, HARD_STUCK_MS, 600_000]) {
      assert.deepEqual(guard.decide(root, t, { openState: state }), IDLE,
        `openState=${String(state)} t=${t}：非 settling 来源，不动`);
    }
  }
  // 'open' 是 parentAvailabilityPending 型 settling 的来源：刚进入时先等，
  // 超过宽限期只还原可见性（见下一条测试），不在这里断言 IDLE。
  assert.equal(guard.decide(root, 1000, { openState: 'open' }).waiting, true,
    '刚进入 settling 时给宿主时间，不要立刻插手');
});

test('纯慢加载：loading 但仍有在途 open，硬阈值前一律等（不把加载推倒重来）', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  const verdict = guard.decide(root, 1000, { openState: 'loading', openPromise: 'live' });
  assert.equal(verdict.waiting, true);
  assert.equal(verdict.stale, false);
  // 必须回传剩余毫秒：否则调用方没有新突变可等，节点会永久悬空。
  assert.equal(verdict.remainingMs, HARD_STUCK_MS - 1000);
});

test('硬阈值兜底：长时间 loading 且毫无事件证据 → 标记并先换 socket（僵尸连接路径）', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  assert.equal(guard.decide(root, HARD_STUCK_MS - 1, LOADING).waiting, true);
  const verdict = guard.decide(root, HARD_STUCK_MS, LOADING);
  assert.deepEqual(verdict, { waiting: false, stale: true, repair: true, reconnect: true },
    '没有任何断线/恢复证据时，只有僵尸 socket 能解释超长 loading，必须先重连');
});

test('结构性矛盾：openState=loading 但 openPromise 已消失 → 立刻修，不必等超时', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  // 这就是 doOpen 的 catch 对非 RemoteFailure 直接 rethrow 的后果：promise 没了，
  // openState 永远停在 loading，宿主自己再无推进路径。
  const verdict = guard.decide(root, 1, { openState: 'loading', openPromise: 'gone' });
  assert.deepEqual(verdict, { waiting: false, stale: true, repair: true, reconnect: false },
    '此时不是 socket 的问题，resync 在新 socket 上重开即可，不必强制重连');
});

test('页面恢复（iOS PWA 主路径）：宽限期内只等，期满才重连 + resync', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  guard.noteResume(1000);
  // 恢复瞬间不该动手：宿主自己常在半秒内完成首帧。
  const waiting = guard.decide(root, 1000, LOADING);
  assert.equal(waiting.waiting, true);
  assert.equal(waiting.remainingMs, SETTLING_STALE_MS);
  assert.equal(guard.decide(root, 1000 + SETTLING_STALE_MS - 1, LOADING).waiting, true);
  const verdict = guard.decide(root, 1000 + SETTLING_STALE_MS, LOADING);
  assert.deepEqual(verdict, { waiting: false, stale: true, repair: true, reconnect: true },
    '冻结恢复后 socket 大概率已被系统拆掉，必须先换连接再重开');
});

test('断线重连（桌面/普通标签页路径）：先重连过即视为传输层已自愈，不强制再换 socket', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  guard.noteLink(DOWN, 100);
  guard.noteLink(UP, 2000);
  const verdict = guard.decide(root, 2000 + SETTLING_STALE_MS, LOADING);
  assert.deepEqual(verdict, { waiting: false, stale: true, repair: true, reconnect: false });
});

test('宽限期从「恢复时刻」起算，不是从进入 settling 的时刻（否则刚回来就被推翻）', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  guard.noteResume(60_000);
  // 进入 settling 已 60s，但恢复才 1ms —— 必须还等。
  const verdict = guard.decide(root, 60_001, LOADING);
  assert.equal(verdict.waiting, true);
  assert.equal(verdict.remainingMs, SETTLING_STALE_MS - 1);
});

test(`同一轮恢复最多修 ${MAX_REPAIR_ATTEMPTS} 次，之后只维持 CSS 兜底（防活锁）`, () => {
  const guard = createSettlingGuard();
  const root = {};
  // 真实顺序：先进入 settling，之后才被切到后台再切回来。
  guard.observe(root, 0);
  guard.noteResume(10);
  let at = 10 + SETTLING_STALE_MS;
  for (let i = 0; i < MAX_REPAIR_ATTEMPTS; i += 1) {
    const verdict = guard.decide(root, at, LOADING);
    assert.equal(verdict.repair, true, `第 ${i + 1} 次仍允许修`);
    at += 1;
  }
  const spent = guard.decide(root, at, LOADING);
  assert.deepEqual(spent, { waiting: false, stale: true, repair: false, reconnect: false },
    '修到上限仍没恢复：停止推翻会话，但用户至少要能看见输入框');
});

test('下一轮恢复允许重新获得修复配额（新场景，不是活锁）', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  guard.noteResume(10);
  for (let i = 0; i < MAX_REPAIR_ATTEMPTS; i += 1) guard.decide(root, 10 + SETTLING_STALE_MS + i, LOADING);
  assert.equal(guard.decide(root, 12_000, LOADING).repair, false);
  guard.noteResume(20_000);
  assert.equal(guard.decide(root, 20_000 + SETTLING_STALE_MS, LOADING).repair, true,
    '第二次切回前台是新故障场景，配额应当重置');
});

test('重连之后才开始的 loading：不越过 resync（那不是被挂住的 open）', () => {
  const guard = createSettlingGuard();
  const root = {};
  guard.noteLink(DOWN, 0);
  guard.noteLink(UP, 1000);
  // settling 是在重连之后才进入的：没有「跨过断线」的证据。
  guard.observe(root, 2000);
  assert.equal(guard.decide(root, 2000 + SETTLING_STALE_MS, LOADING).waiting, true,
    '本轮 loading 全新开始，先让宿主自己跑完');
  const verdict = guard.decide(root, 2000 + HARD_STUCK_MS, LOADING);
  assert.equal(verdict.repair, true, '真拖到硬阈值还是得兜底');
  assert.equal(verdict.reconnect, true);
});

test('parentAvailabilityPending 型 settling：只还原可见性，不重建历史', () => {
  // settling 的另一个来源是 parentAvailabilityPending —— 那时 openState 已经是 'open'，
  // 会话数据完好，只是父会话可用性那一位没回来。对它 resync 会把整段历史重开一遍。
  const guard = createSettlingGuard();
  const root = {};
  guard.observe(root, 0);
  guard.noteResume(10);
  const verdict = guard.decide(root, 10 + SETTLING_STALE_MS, { openState: 'open', openPromise: 'gone' });
  assert.deepEqual(verdict, { waiting: false, stale: true, repair: false, reconnect: false },
    '座位要还给用户，但不该重开会话');
});

test('release/reset 清干净状态，不会跨会话误判', () => {
  const guard = createSettlingGuard();
  const a = {};
  const b = {};
  guard.observe(a, 0);
  guard.noteResume(0);
  guard.release(a);
  assert.deepEqual(guard.decide(a, 10_000, LOADING), IDLE, 'release 后不得再有动作');
  guard.observe(b, 0);
  guard.reset();
  assert.deepEqual(guard.decide(b, 10_000, LOADING), IDLE, 'reset 后不得再有动作');
});

test('createFreezeDetector：只有明显迟到才算冻结，首帧与正常抖动不算', () => {
  const freeze = createFreezeDetector({ gapMs: FREEZE_GAP_MS, intervalMs: 1000 });
  assert.equal(freeze.tick(0), false, '首帧没有参照，永远不算冻结');
  assert.equal(freeze.tick(1000), false, '正常 1s');
  assert.equal(freeze.tick(2500), false, '后台节流到 2.5s 仍属正常抖动');
  assert.equal(freeze.tick(60_000), true, '整段被挂起（iOS 冻结）必须识别出来');
  assert.equal(freeze.tick(61_000), false, '恢复后重新正常');
  freeze.reset();
  assert.equal(freeze.tick(999_999), false, 'reset 后重新以首帧计');
});

test('mobile-apply：CSS 兜底规则存在且压过宿主的 visibility:hidden', () => {
  assert.ok(css.includes('[data-dshp-settling-stale]'),
    'CSS 必须按标记还原可见性');
  assert.ok(/html \[data-phase="settling"\]\[data-dshp-settling-stale\][\s\S]*?visibility:\s*visible\s*!important/.test(css),
    '必须带 !important 且以 html 前缀提特异性——上游是 (0,3,0) 无 !important');
  // 上游同一份 CSS 里还有一条内嵌会话体的等价规则
  // （.embeddedBody[data-content-phase=settling] .composerSeat{visibility:hidden}），
  // 只覆盖根节点会在子会话/并行分支上漏掉。
  assert.ok(/html \[data-content-phase="settling"\]\[data-dshp-settling-stale\]\s+\[class\*="_composerSeat"\]\s*\{\s*visibility:\s*visible\s*!important/.test(css),
    '内嵌会话体的 settling 也要还原（同一个 visibility:hidden 的另一半）');
});

test('link-and-settling：看门狗走 armOnNarrow 且清理全部订阅与标记', () => {
  const start = linkAndSettling.indexOf("armOnNarrow('dsh-pocket: settling watchdog");
  assert.ok(start > 0, '看门狗必须包在 armOnNarrow 里（宽屏桌面布局不掺和）');
  const body = linkAndSettling.slice(start, linkAndSettling.indexOf("armOnNarrow('dsh-pocket: link watchdog", start));
  assert.ok(body.includes('guard.decide('), '判定必须委托纯模块');
  assert.ok(body.includes('typeof session?.resync !== ') && body.includes("'function'"),
    'resync 必须有 typeof 守卫，宿主形状变化就跳过');
  assert.ok(body.includes('connection.reconnect') || body.includes('conn?.reconnect'),
    '必须能主动换 socket：iOS PWA 的僵尸连接不会自己断');
  assert.ok(body.includes("addEventListener('visibilitychange'"), '必须订阅页面恢复');
  assert.ok(body.includes("addEventListener('pageshow'"), '必须覆盖 bfcache 恢复');
  assert.ok(body.includes('clearInterval(heartbeat)'), '心跳计时器必须清掉');
  assert.ok(body.includes('removeEventListener') || body.includes('for (const off of unsubscribers) off()'),
    '订阅必须全部退订');
  assert.ok(body.includes('observer.disconnect()'), '清理时必须断开 observer');
  assert.ok(body.includes('cancelAnimationFrame(raf)'), '清理时必须取消待执行的 rAF');
  assert.ok(body.includes('timers.clear()'), '清理时必须清掉计时器');
  assert.ok(body.includes('guard.reset()'), '清理时必须重置判定状态');
  assert.ok(body.includes('removeAttribute(STALE_ATTR)'), '清理时必须摘掉标记');
  assert.ok(body.includes('data-conversation-session'), '会话 id 必须从这个 root 自己读');
  assert.ok(body.includes('data-content-phase="settling"'), '内嵌会话体的 settling 也要扫到');
});

test('bundle：构建产物包含看门狗与 CSS 兜底（防止改了源码忘了重建）', () => {
  assert.ok(bundle.includes('data-dshp-settling-stale'), 'bundle 必须包含标记');
  assert.ok(bundle.includes('settling watchdog'), 'bundle 必须包含看门狗');
  assert.ok(/\[data-phase="settling"\]\[data-dshp-settling-stale\]/.test(bundle),
    'bundle 里的 CSS 规则必须与源码一致');
});

// ---- 链路探活（2026-11-12）----
//
// 全部用假时钟（外部时刻），不碰 DOM：要断言的是「多快发现、多快重连、退避多远」，
// 这三件事直接决定用户盯着死页面等多久。

test('createLinkLiveness：前台按节拍探活，in-flight 期间不重发，后台不探', () => {
  const l = createLinkLiveness();
  assert.equal(l.shouldProbe(0, true), true, '前台首轮立即探活');
  assert.equal(l.shouldProbe(0, true), false, '上一发还没回就不许再发');
  l.noteProbe(true, 10);
  assert.equal(l.shouldProbe(LINK_PING_MS - 1, true), false, '没到节拍不探');
  assert.equal(l.shouldProbe(LINK_PING_MS, true), true, '到节拍就探');
  l.noteProbe(true, LINK_PING_MS + 10);
  assert.equal(l.shouldProbe(LINK_PING_MS * 2, false), false, '后台不探活（定时器会被系统节流，也没意义）');
  assert.equal(l.shouldProbe(LINK_PING_MS * 2, true, false), false, '离线不探活（避免无意义超时与耗电）');
  assert.deepEqual(
    [LINK_PING_MS, LINK_TICK_MS, LINK_PROBE_TIMEOUT_MS, LINK_PROBE_RETRY_MS],
    [1500, 500, 3000, 400],
    '探活常量：3s 是公网隧道预算（p99≈887ms 在旧 900ms 下会被截断）',
  );
  assert.deepEqual(LINK_PROBE_BACKOFF_MS, [400, 1500, 3000, 6000, 12000, 15000], '失败补问退避表');
  assert.deepEqual(
    [LINK_RECONNECT_COOLDOWN_MS, LINK_RECONNECT_SETTLE_MS, LINK_RESUME_GRACE_MS],
    [5000, 5000, 3000],
    '静默重连冷却 / 重连 settle / 恢复宽限',
  );
  // 判死仍要连续两次（不误拆）：最坏感知 = 常规节拍 + 两次 3s 超时 + 首次补问 + 轮询节拍。
  assert.equal(LINK_PROBE_RETRY_MS, LINK_PROBE_BACKOFF_MS[0], '首次补问与退避首档必须同为 400ms');
  const worst =
    LINK_PING_MS + LINK_PROBE_TIMEOUT_MS * 2 + LINK_PROBE_BACKOFF_MS[0] + LINK_TICK_MS;
  assert.equal(worst, 8400, '最坏感知 ' + worst + 'ms');
  assert.equal(worst < 9000, true, '最坏感知 ' + worst + 'ms 控制在 9s 内');
});

test('createLinkLiveness：一次探活失败只作证据，两次才判死并拆链路', () => {
  const l = createLinkLiveness();
  l.noteState('up', 0);
  assert.equal(l.isDown(), false);
  l.noteProbe(false, 100);
  // 旧实现第一次超时就弹红条；现在慢探活（公网 p99≈887ms，预算 3000ms）只是证据，
  // 连续两次没回应才判死——否则一次隧道抖动就会闪一整条「正在重连」。
  assert.equal(l.isDown(), false, '第一次慢探活不闪红条');
  assert.equal(l.downFor(100), 0, '未判死时 downFor 恒为 0');
  assert.equal(l.shouldForceReconnect(100, true), false, '不拿一次超时去拆一条可能还活着的链路');
  l.noteProbe(false, 600);
  assert.equal(l.isDown(), true, '连续两次没回应才判死');
  assert.equal(l.downFor(600), 500, '判死后断线时长从第一次失败起算');
  assert.equal(l.shouldReconnect(600, true), true, '连续两次没回应才强制重连');
});

test('createLinkLiveness：快照说正常冲不掉探活证据（否则会来回翻转）', () => {
  const l = createLinkLiveness();
  l.noteProbe(false, 100);
  l.noteProbe(false, 600);
  for (let at = 700; at <= 2600; at += 500) l.noteState(false, at);
  assert.equal(l.isDown(), true, '静默断线期间快照一直报 usable，不能因此放行');
  assert.equal(l.probeFailuresSinceReconnect(), 2, '两次失败都计为证据');
  l.noteProbe(true, 2700);
  assert.equal(l.isDown(), false, '探活成功才清判定');
  assert.equal(l.probeFailuresSinceReconnect(), 0, '成功探活清空重连后证据');
});

test('createLinkLiveness：快照报断线时，一次探活成功不能撤销判定', () => {
  const l = createLinkLiveness();
  l.noteState('up', 0);
  l.noteState('down', 10);
  assert.equal(l.isDown(), true);
  l.noteProbe(true, 100);
  assert.equal(l.isDown(), true, '宿主自己也认为断线时必须继续重连');
  l.noteState('up', 200);
  assert.equal(l.isDown(), false, '快照恢复即清除');
});

test('classifyLink：三态——宿主自己在连时不判死，读不到链路按在线处理', () => {
  assert.equal(classifyLink({ hasGeneration: true, generation: { id: 1 } }), 'up');
  // generation 已消失但 state 还是 connecting：宿主正在自己重连，绝不能判死（2026-11-17：
  // 判死就会调 reconnect() 把它刚建的那条 socket 关掉，于是越重连越连不上）。
  assert.equal(classifyLink({ hasGeneration: true, generation: undefined, state: 'connecting' }), 'connecting');
  assert.equal(classifyLink({ hasGeneration: true, generation: undefined }), 'down');
  assert.equal(classifyLink({ hasGeneration: false, state: 'disconnected' }), 'down');
  assert.equal(classifyLink({ hasGeneration: false, state: 'connecting' }), 'connecting');
  assert.equal(classifyLink({ hasGeneration: false }), 'up', '读不到链路（代际差异）不算断线证据');
  assert.equal(classifyLink(undefined), 'up');
});

test('createLinkLiveness：冷启动不误报——首次连上之前既不判死也不重连', () => {
  const l = createLinkLiveness();
  // 实测：页面还在「Loading plugins…」时宿主快照就是 connecting，旧判据在这里立刻判死，
  // 还会调 connection.reconnect() 跟首连抢跑，1s 内就弹一条「连接已断开」。
  for (let at = 0; at < LINK_COLD_STUCK_MS; at += 500) {
    l.noteState('connecting', at);
    assert.equal(l.isDown(), false, '首次连上之前不出横幅');
    assert.equal(l.shouldForceReconnect(at, true), false, '冷启动 ' + at + 'ms 不插手');
  }
  assert.equal(l.shouldForceReconnect(LINK_COLD_STUCK_MS, true), true,
    '连首连都卡 30s 才补一次（安全网）');
});

test('createLinkLiveness：宿主自报断线不抢跑，卡住 15s 才补一次并退避', () => {
  const l = createLinkLiveness();
  l.noteState('up', 0);
  l.noteState('connecting', 1000);
  const hits = [];
  for (let at = 1000; at <= 120000; at += 250) {
    if (l.shouldForceReconnect(at, true)) hits.push(at);
  }
  // downSince = 1000。宿主自己重连的头 15s 里一次都不插手：旧实现每个 tick 都可能插一脚，
  // 实测 4s 断网建了 3 条 socket、恢复被拖到 7s 以上（用户说的「一直重连、画面一直跳」）。
  assert.deepEqual(hits.slice(0, 5), [16000, 20000, 28000, 43000, 73000],
    '卡住之后才按 2/4/8/15/30s 退避补重连，仍封顶 30s');
  assert.equal(hits.length, 6);
  // 恢复后归零：下一轮断线重新等满 15s，而不是接着上一轮的 30s 退避。
  l.noteState('up', 200000);
  assert.equal(l.isDown(), false);
  l.noteState('down', 200500);
  assert.equal(l.shouldForceReconnect(200600, true), false, '恢复后仍然不抢跑');
  assert.equal(l.shouldForceReconnect(200500 + LINK_HOST_STUCK_MS, true), true,
    '下一轮断线重新等满 15s 才补');
});

test('createLinkLiveness：静默断线要连续两次探活失败才判死，之后按退避 + 5s 冷却重连', () => {
  const l = createLinkLiveness();
  l.noteState('up', 0);
  l.noteProbe(false, 100);
  assert.equal(l.isDown(), false, '第一次慢探活只记账，不出横幅');
  // 页面自己在忙（渲染大列表、批量批注）也会撞上 3s 超时，一次没回应就去拆链路的话，
  // 误判照样让用户看到「画面跳」——而这正是本轮要消灭的东西。
  assert.equal(l.shouldForceReconnect(100, true), false, '一次没回应不拆链路');
  l.noteProbe(false, 1600);
  assert.equal(l.isDown(), true, '连续两次没回应才判死');
  assert.equal(l.shouldForceReconnect(1600, false), false, '后台不重连');
  const hits = [];
  for (let at = 1600; at <= 20000; at += 250) {
    // 重连 settle（5s）会吞掉期间失败；结算后再补两次失败作为下一轮证据。
    if (at === 6600 || at === 11600) {
      l.noteProbe(false, at);
      l.noteProbe(false, at);
    }
    if (l.shouldForceReconnect(at, true)) hits.push(at);
  }
  // 1600 首轮立即重连；settle 到 6600 后新证据才允许第二次（冷却恰好满 5s）；
  // 第三次受 8s 退避约束落到 14600（1600 + 5s + 8s）。
  assert.deepEqual(hits, [1600, 6600, 14600], '静默重连：首轮立即，之后 5s 冷却 + 2s/4s/8s 退避');
  l.reset();
  assert.equal(l.isDown(), false);
  assert.equal(l.probeFailuresSinceReconnect(), 0);
  assert.equal(l.shouldForceReconnect(200000, true), false, 'reset 后无断线判定');
});

test('createLinkLiveness：失败后探活间隔按 400/1500/3000… 递进，成功回到常规节拍', () => {
  const l = createLinkLiveness();
  assert.equal(l.shouldProbe(0, true), true, '前台首探');
  let at = 0;
  for (let i = 0; i < LINK_PROBE_BACKOFF_MS.length; i += 1) {
    l.noteProbe(false, at);
    const gap = LINK_PROBE_BACKOFF_MS[i];
    assert.equal(l.shouldProbe(at + gap - 1, true), false, `第 ${i + 1} 次失败后 ${gap}ms 内不重发`);
    assert.equal(l.shouldProbe(at + gap, true), true, `第 ${i + 1} 次失败后按 ${gap}ms 补问`);
    at += gap;
  }
  // 封顶最后一档：继续失败也不会退到 15s 以上。
  l.noteProbe(false, at);
  assert.equal(l.shouldProbe(at + 15000 - 1, true), false);
  assert.equal(l.shouldProbe(at + 15000, true), true);
  l.noteProbe(true, at + 15000);
  assert.equal(l.shouldProbe(at + 15000 + LINK_PING_MS - 1, true), false, '成功一次回到常规节拍');
  assert.equal(l.shouldProbe(at + 15000 + LINK_PING_MS, true), true);
});

test('createLinkLiveness：401/403 进入 auth 终止态，探活/重连都停，reset 才恢复', () => {
  const l = createLinkLiveness();
  l.noteState('up', 0);
  l.noteProbe(false, 100);
  assert.equal(l.isDown(), false);
  l.noteProbe('auth', 200);
  assert.equal(l.isAuthLost(), true, '401/403 是凭证终止态');
  assert.equal(l.isDown(), false, '凭证失效不是链路断线，不出「正在重连」');
  assert.equal(l.probeFailuresSinceReconnect(), 0, 'auth 清空断线证据');
  assert.equal(l.shouldProbe(10_000, true), false, '终止态不再探活');
  assert.equal(l.shouldForceReconnect(100_000, true), false, '终止态不再重连');
  l.reset();
  assert.equal(l.isAuthLost(), false);
  assert.equal(l.shouldProbe(200_000, true), true, 'reset 后恢复探活');
});

test('createLinkLiveness：重连 settle 期内失败不进证据链，期满后也要两次才允许再重连', () => {
  const l = createLinkLiveness();
  l.noteState('up', 0);
  l.noteProbe(false, 100);
  l.noteProbe(false, 500);
  assert.equal(l.shouldForceReconnect(500, true), true, '两次证据后立即重连');
  assert.equal(l.probeFailuresSinceReconnect(), 0, '重连后证据清零');
  l.noteProbe(false, 2000);
  assert.equal(l.probeFailuresSinceReconnect(), 0, 'settle 期失败不增加重连后证据');
  assert.equal(l.downFor(2000), 1900, 'settle 期失败不新设 downSince（仍是 100）');
  l.noteProbe(false, LINK_RECONNECT_SETTLE_MS + 500);
  assert.equal(l.probeFailuresSinceReconnect(), 1, 'settle 结束后的第一次失败开始计数');
  assert.equal(l.shouldForceReconnect(LINK_RECONNECT_SETTLE_MS + 500, true), false,
    'settle 后第一次失败不足以二次重连');
  l.noteProbe(false, LINK_RECONNECT_SETTLE_MS + 1000);
  assert.equal(l.probeFailuresSinceReconnect(), 2);
  assert.equal(l.shouldForceReconnect(LINK_RECONNECT_SETTLE_MS + 1000, true), true,
    '第二次新证据才允许二次重连');
});

test('createLinkLiveness：静默重连冷却 5s 内不重复拆链路（与 settle 独立）', () => {
  const l = createLinkLiveness({ reconnectSettleMs: 0 });
  l.noteState('up', 0);
  l.noteProbe(false, 100);
  l.noteProbe(false, 500);
  assert.equal(l.shouldForceReconnect(500, true), true, '首次静默重连');
  // settle 关掉后失败立即计入；但 5s 冷却必须挡住立刻二次重连。
  l.noteProbe(false, 600);
  l.noteProbe(false, 700);
  assert.equal(l.probeFailuresSinceReconnect(), 2);
  assert.equal(l.shouldForceReconnect(1000, true), false, '冷却期内不重复静默重连');
  // attempts=1 的退避档是 4s：到 4500 退避已满足，唯一还在挡的是 5s 冷却。
  assert.equal(l.shouldForceReconnect(500 + LINK_BACKOFF_MS[1], true), false,
    '退避已满足但冷却未满仍不重连（删掉冷却检查此断言必红）');
  assert.equal(l.shouldForceReconnect(500 + LINK_RECONNECT_COOLDOWN_MS, true), true,
    '冷却满 5s 且退避满足后才允许');
});

test('createLinkLiveness：页面恢复宽限期内失败不计证据，期满后恢复计数', () => {
  const l = createLinkLiveness();
  l.noteState('up', 0);
  l.noteProbe(false, 100);
  l.noteProbe(false, 500);
  assert.equal(l.isDown(), true);
  l.noteResume(1000);
  assert.equal(l.shouldProbe(1000, true), true, '恢复后立即补探一次（lastProbeAt 归位）');
  l.noteProbe(false, 2000);
  assert.equal(l.probeFailuresSinceReconnect(), 2, '宽限期内失败不计新证据');
  assert.equal(l.downFor(2000), 1900, '宽限期内失败不改写 downSince');
  assert.equal(l.shouldForceReconnect(2000, true), false, '恢复宽限期内即使已有证据也不强制重连');
  l.noteProbe(false, LINK_RESUME_GRACE_MS + 1000);
  assert.equal(l.probeFailuresSinceReconnect(), 3, '宽限期结束后的失败恢复计数');
  assert.equal(l.shouldForceReconnect(LINK_RESUME_GRACE_MS + 1000, true), true,
    '宽限期结束后才允许按已有+新证据重连');
});

test('createLinkLiveness：恢复成功清掉旧 settle/宽限，旧窗口内的失败立刻重新计证据', () => {
  const l = createLinkLiveness();
  l.noteState('up', 0);
  l.noteProbe(false, 100);
  l.noteProbe(false, 500);
  assert.equal(l.shouldForceReconnect(500, true), true, '两次失败触发重连（settle 开启到 5500）');
  l.noteProbe(true, 1000);
  assert.equal(l.isDown(), false, '成功探活确认恢复');
  assert.equal(l.probeFailuresSinceReconnect(), 0);
  // 旧 settle 窗口还没结束；恢复成功必须把它清掉，否则这段内的真实失败会被静默吞掉。
  l.noteProbe(false, 2000);
  assert.equal(l.probeFailuresSinceReconnect(), 1, '恢复后第一次失败立即计证据');
  assert.equal(l.isDown(), false, '一次失败仍不判死');
  l.noteProbe(false, 2400);
  assert.equal(l.isDown(), true, '第二次失败立即判死（不再被旧 settle 宽限）');
});

test('createLinkLiveness：探活失败后用短间隔补问，不把感知时延拖成两个整周期', () => {
  const l = createLinkLiveness();
  assert.equal(l.shouldProbe(0, true), true, '前台首探');
  l.noteProbe(false, 900);
  assert.equal(l.shouldProbe(900 + LINK_PROBE_RETRY_MS - 1, true), false, '补问间隔没到不重发');
  assert.equal(l.shouldProbe(900 + LINK_PROBE_RETRY_MS, true), true,
    '失败后 ' + LINK_PROBE_RETRY_MS + 'ms 就补问');
  l.noteProbe(true, 1400);
  // 恢复后回到常规节拍：一次成功就把连续失败计数清零。
  assert.equal(l.shouldProbe(1400 + LINK_PROBE_RETRY_MS, true), false, '活着时按常规 ' + LINK_PING_MS + 'ms 节拍');
  assert.equal(l.shouldProbe(1400 + LINK_PING_MS, true), true);
});

test('断线横幅：短抖动完全不出提示，恢复时也不补绿条', () => {
  assert.deepEqual([LINK_BANNER_GRACE_MS, LINK_BANNER_BACK_MS], [1200, 3000]);
  assert.ok(LINK_BANNER_GRACE_MS < LINK_BANNER_BACK_MS,
    '宽限必须短于「值得报一句已重连」的门槛，否则短抖动照样闪一整套红→绿');
});

test('link-and-settling：链路看门狗前台零 I/O 探活（/__dsh-pocket/ping + RPC 兜底）', () => {
  const start = linkAndSettling.indexOf("armOnNarrow('dsh-pocket: link watchdog");
  assert.ok(start > 0, '链路看门狗必须包在 armOnNarrow 里');
  const body = linkAndSettling.slice(start);
  assert.ok(body.includes('createLinkLiveness()'), '判定必须委托纯模块（本文件就是它的单测）');
  assert.ok(body.includes('fetch(POCKET_PING_PATH'), '优先用零 I/O /__dsh-pocket/ping 探活');
  assert.ok(body.includes('POCKET_ENDPOINTS.status'), '保留无 fetch 单测环境下的 RPC 探活兜底');
  assert.ok(body.includes('LINK_TICK_MS'), '轮询节拍来自模块常量');
  assert.ok(body.includes('LINK_PROBE_TIMEOUT_MS'), '探活必须带超时（不能永久挂住）');
  assert.ok(body.includes('liveness.noteProbe('), '探活结果必须回填判定');
  assert.ok(body.includes('classifyLink('), '快照必须分三态读（connecting 不能判死，否则抢跑）');
  assert.ok(body.includes('shouldForceReconnect('), '重连只在静默断线/宿主卡住时触发');
  assert.ok(!body.includes('shouldReconnect('), '旧名是「抢跑版」语义，不能再接线');
  assert.ok(body.includes('LINK_BANNER_GRACE_MS') && body.includes('LINK_BANNER_BACK_MS'),
    '横幅必须有宽限与「值得报一句」的门槛');
  assert.ok(body.includes("addEventListener('visibilitychange'"), '切回前台必须立即评估');
  assert.ok(body.includes('noteResume('), '页面恢复必须通知 liveness 进入宽限并立即补探');
  assert.ok(body.includes("addEventListener('pageshow'") && body.includes("removeEventListener('pageshow'"),
    'bfcache 恢复必须补探，dispose 时必须移除监听');
  assert.ok(body.includes('shouldProbe(at, visible && online)'), '离线/后台不探活');
  assert.ok(body.includes("finish('auth')"), '401/403 必须进入 auth 终止态');
  assert.ok(body.includes('isAuthLost()'), 'auth 终止态必须优先于普通断线横幅');
  assert.ok(body.includes('linkAuthLost'), 'auth 横幅必须使用新 locale key');
  assert.ok(body.includes('location.reload()'), 'auth 横幅可点击重新加载去重新配对');
  assert.ok(body.includes('pointerEvents'), 'auth 横幅可点、普通横幅保持 pointer-events:none');
  assert.ok(body.includes('clearInterval(timer)'), '清理必须清掉轮询计时器');
  assert.ok(body.includes('clearTimeout(probeTimer)'), '清理必须清掉探活超时');
  assert.ok(body.includes('liveness.reset()'), '清理必须重置判定');
  assert.ok(!/STALE_MS/.test(body) && !/BACKOFF_MS/.test(body),
    '旧的 12s 门限与本地退避必须删掉（现在只有纯模块里那一份）');
});

test('bundle：链路看门狗随移动分包产物上线（防止改了源码忘了重建）', () => {
  assert.ok(bundle.includes('dsh-pocket: link watchdog'), 'client.mobile.js 必须包含链路看门狗');
  assert.ok(bundle.includes('noteProbe'), 'client.mobile.js 必须包含探活判定');
  assert.ok(bundle.includes('noteResume'), 'client.mobile.js 必须包含恢复宽限接线');
  assert.ok(bundle.includes('linkAuthLost'), 'client.mobile.js 必须包含 auth 终止态文案 key');
  assert.ok(bundle.includes('/__dsh-pocket/ping'), 'client.mobile.js 必须包含零 I/O ping 探针路径');
  assert.ok(bundle.includes('pocket.status'), 'client.mobile.js 保留状态兜底端点');
});
