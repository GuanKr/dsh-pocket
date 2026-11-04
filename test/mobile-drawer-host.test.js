// 宿主 0.2.2 抽屉 DOM 兼容（2026-11-04 真机空白页 / 遮罩双层面板）。
//
// 0.2.2 改了两条移动端依赖的契约：
//   1. frame 首位插入 drawerMask[data-sidebar-mask]，`> :first-child` 不再等于
//      侧栏列（sidebarCol）；
//   2. centerCol/rightbarCol 改为显式 grid-area 1/2、1/3，旧的
//      `grid-template-columns: minmax(0,1fr) 0 0` 把 center 压成 0 宽。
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

test('frame grid：中心列占 track 2，且显式钉住 centerCol（两代宿主都对）', () => {
  assert.ok(
    /grid-template-columns:\s*0\s+minmax\(0,\s*1fr\)\s+0\s*!important/.test(layout),
    '模板必须为 0 minmax(0,1fr) 0（centerCol 在 track 2）',
  );
  assert.ok(
    /\[data-mobile-nav="frame"\]\s*>\s*\[class\*="centerCol"\]\s*\{[^}]*grid-column:\s*2\s*!important/.test(layout),
    '必须显式把 centerCol 钉到 grid-column 2（旧宿主自动落位会进 0px 抽屉轨）',
  );
});

test('抽屉规则锚 sidebarCol，不锚 frame 首位；宿主 mask 不参与绘制', () => {
  assert.ok(
    /\[data-mobile-nav="frame"\]\s*>\s*\[data-sidebar-mask\]\s*\{[^}]*display:\s*none\s*!important/.test(layout),
    '宿主 drawerMask 必须 display:none（移动层有自己的 backdrop + 点击关闭）',
  );
  assert.ok(
    /\[data-mobile-nav="frame"\]\s*>\s*\[class\*="sidebarCol"\]\s*\{[^}]*visibility:\s*visible\s*!important/.test(layout),
    '抽屉规则必须锚 sidebarCol，并压过 0.2.2 关闭态的 visibility:hidden',
  );
  assert.ok(
    /\[data-mobile-nav="frame"\]\[data-sidebar-collapsed\]\s*>\s*\[class\*="sidebarCol"\]/.test(layout)
      && /\[data-mobile-nav="frame"\]:not\(\[data-sidebar-collapsed\]\)\s*>\s*\[class\*="sidebarCol"\]/.test(layout),
    '开/关两态的位移规则都要改锚 sidebarCol',
  );
  for (const [name, src] of [['layout', layout], ['misc', misc]]) {
    assert.ok(
      !/\[data-mobile-nav="frame"\]\s*>\s*:first-child/.test(src),
      `${name}.css.ts 不得再按 frame 首位取抽屉（0.2.2 首位是 mask）`,
    );
  }
  assert.ok(
    /\[data-mobile-nav="frame"\]\s*>\s*\[class\*="sidebarCol"\]\s*\[role="tree"\]/.test(misc),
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
    bundle.includes('[data-mobile-nav="frame"] > [class*="sidebarCol"]'),
    '产物必须含抽屉的 sidebarCol 锚点规则（旧产物不含这条完整选择器）',
  );
  assert.ok(
    bundle.includes('grid-template-columns: 0 minmax(0, 1fr) 0 !important'),
    '产物必须含修正后的三轨模板',
  );
});
