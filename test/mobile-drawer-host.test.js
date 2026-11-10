// 宿主 0.2.2 抽屉 DOM 兼容（2026-11-04 真机空白页 / 遮罩双层面板）。
//
// 2026-11-10 同步 origin 3.0.12 后，本仓原先的 grid 修法（0 minmax(0,1fr) 0 +
// center 钉 track 2）被上游 3.0.11 的语义锚方案取代：模板恢复
// minmax(0,1fr) 0 0，宽度只留 track 1，承载会话区的子元素与 centerCol 都显式
// 钉回 track 1。上游 new mobile-frame-grid.test.js 钉住新方案本身；本文件保留
// fork 侧不变量：宿主 mask 隐藏、关闭态 visibility 覆盖、开/关位移锚、手势与
// 关闭逻辑的 sidebarCol 选择器，以及「旧 grid 方案不得回流」。
//
// 契约测试只证明字符串还在、不证明渲染结果：真机媒体条件下仍需复验（见
// client/mobile/PORTING.md #15）。这里钉住源码形态，sync 整目录覆盖后测试变红。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const layout = readFileSync(new URL('../client/mobile/upstream/styles/layout.css.ts', import.meta.url), 'utf8');
const misc = readFileSync(new URL('../client/mobile/upstream/styles/misc.css.ts', import.meta.url), 'utf8');
const swipe = readFileSync(new URL('../client/mobile/upstream/effects/sidebar-swipe.ts', import.meta.url), 'utf8');
const close = readFileSync(new URL('../client/mobile/upstream/effects/drawer-close.ts', import.meta.url), 'utf8');
const apply = readFileSync(new URL('../client/mobile/mobile-apply.tsx', import.meta.url), 'utf8');
const bundle = readFileSync(new URL('../client/client.js', import.meta.url), 'utf8');

test('旧 grid 方案已退役：0 minmax(0,1fr) 0 与 center 钉 track 2 不得回流', () => {
  assert.ok(
    !/grid-template-columns:\s*0\s+minmax\(0,\s*1fr\)\s+0\s*!important/.test(layout),
    '模板不得回到 0 minmax(0,1fr) 0（上游 3.0.11 已改为 minmax(0,1fr) 0 0）',
  );
  assert.ok(
    !/\[class\*="_?centerCol"\]\s*\{[^}]*grid-column:\s*2\s*!important/.test(layout),
    'centerCol 不得再钉 grid-column 2（新方案钉 track 1）',
  );
});

test('centerCol 语义钉位：嵌套视图也回到 track 1', () => {
  const at = layout.indexOf('html [data-mobile-nav="frame"] [class*="_centerCol"] {');
  assert.ok(at > 0, 'centerCol 钉位规则必须存在（插件/设置等嵌套视图靠它回到有宽度的 track 1）');
  const rule = layout.slice(at, layout.indexOf('}', at));
  assert.match(rule, /grid-column:\s*1\s*!important/, 'centerCol 必须钉 grid-column 1');
  assert.match(rule, /grid-row:\s*1\s*!important/, 'centerCol 必须钉 grid-row 1');
});

test('抽屉规则锚 sidebarCol，不锚 frame 首位；宿主 mask 不参与绘制', () => {
  assert.ok(
    /\[data-mobile-nav="frame"\]\s*>\s*\[data-sidebar-mask\]\s*\{[^}]*display:\s*none\s*!important/.test(layout),
    '宿主 drawerMask 必须 display:none（移动层有自己的 backdrop + 点击关闭）',
  );
  assert.ok(
    /\[data-mobile-nav="frame"\]\s*>\s*\[class\*="_?sidebarCol"\]\s*\{[^}]*visibility:\s*visible\s*!important/.test(layout),
    '抽屉规则必须锚 sidebarCol，并压过 0.2.2 关闭态的 visibility:hidden',
  );
  assert.ok(
    /\[data-mobile-nav="frame"\]\[data-sidebar-collapsed\]\s*>\s*\[class\*="_?sidebarCol"\]/.test(layout)
      && /\[data-mobile-nav="frame"\]:not\(\[data-sidebar-collapsed\]\)\s*>\s*\[class\*="_?sidebarCol"\]/.test(layout),
    '开/关两态的位移规则都要锚 sidebarCol',
  );
  for (const [name, src] of [['layout', layout], ['misc', misc]]) {
    assert.ok(
      !/\[data-mobile-nav="frame"\]\s*>\s*:first-child/.test(src),
      `${name}.css.ts 不得再按 frame 首位取抽屉（0.2.2 首位是 mask）`,
    );
  }
  assert.ok(
    /\[data-mobile-nav="frame"\]\s*>\s*\[class\*="_?sidebarCol"\]\s*\[role="tree"\]/.test(misc),
    'misc 的抽屉内选择器（tree / 选中 / 输入）必须同步换锚',
  );
});

test('手势与关闭逻辑取 sidebarCol，不取 firstElementChild', () => {
  assert.ok(
    /frame\.querySelector<HTMLElement>\(':scope > \[class\*="sidebarCol"\]'\)/.test(swipe),
    'findDrawer 必须用 :scope > [class*="sidebarCol"]',
  );
  assert.ok(!swipe.includes('frame.firstElementChild'), 'findDrawer 不得再取 frame 首位');
  assert.ok(
    close.includes(`'[data-mobile-nav="frame"] > [class*="sidebarCol"]'`),
    'drawer-close 的 drawerRoot 必须改锚 sidebarCol',
  );
  assert.ok(
    /\[data-mobile-nav="frame"\]\s*>\s*\[class\*="sidebarCol"\],/.test(apply),
    'mobile-apply 的刘海 padding 选择器必须同步换锚',
  );
  assert.ok(
    !apply.includes('[data-mobile-nav="frame"] > :first-child'),
    'mobile-apply 不得再按 frame 首位取抽屉',
  );
});

test('打包产物含 0.2.2 兼容标记（先跑 node client/build.mjs）', () => {
  assert.ok(bundle.includes('[data-sidebar-mask]'), '产物必须含宿主 mask 的隐藏规则');
  assert.ok(
    /\[data-mobile-nav="frame"\] > \[class\*="_?sidebarCol"\]/.test(bundle),
    '产物必须含抽屉的 sidebarCol 锚点规则（旧产物不含这条完整选择器）',
  );
  assert.ok(
    bundle.includes('grid-template-columns: minmax(0, 1fr) 0 0 !important'),
    '产物必须含上游 3.0.11 的三轨模板',
  );
  const centerAt = bundle.indexOf('html [data-mobile-nav="frame"] [class*="_centerCol"] {');
  assert.ok(centerAt > 0, '产物必须含 centerCol 的语义钉位规则');
  const centerRule = bundle.slice(centerAt, bundle.indexOf('}', centerAt));
  assert.match(centerRule, /grid-column:\s*1\s*!important/, '产物里的 centerCol 必须钉 track 1');
  assert.match(centerRule, /grid-row:\s*1\s*!important/, '产物里的 centerCol 必须钉 row 1');
});
