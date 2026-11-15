// 宿主 0.2.2 顶栏兼容（2026-11-04 真机：侧边栏开关点不到 / 对话轨迹重叠 /
// 右侧子智能体 chip 被裁）。
//
// 0.2.2 给会话头 titleCluster 加了 mask-image，而插件的抽屉开关与子智能体谱系
// chip 绝对定位在该簇盒子之外；mask 会裁掉簇外子代（overflow 对绝对定位后代的
// 包含块例外不适用于 mask）。同时页签按钮新增左右 -10px 外边距，相邻按钮的实体盒
// 重叠 4px（间距自 2026-11-10 同步 origin 3.0.12 起由上游 layout.css 的 6px gap 接管）。
//
// 契约测试只证明字符串还在、不证明渲染结果：真机媒体条件下仍需复验（见
// client/mobile/PORTING.md）。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const apply = readFileSync(new URL('../client/mobile/mobile-apply.tsx', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../client/mobile/upstream/styles/layout.css.ts', import.meta.url), 'utf8');
const misc = readFileSync(new URL('../client/mobile/upstream/styles/misc.css.ts', import.meta.url), 'utf8');
const bundle = readFileSync(new URL('../client/client.js', import.meta.url), 'utf8');

test('titleCluster mask 在移动档归零（否则 toggle / 谱系 chip 被裁）', () => {
  assert.match(
    apply,
    /\[data-mobile-nav="frame"\] \[data-phase\] header:has\(\[class\*="_headerLeading"\]\) \[class\*="_titleCluster"\]\s*\{[\s\S]*?(?<!-webkit-)mask-image:\s*none\s*!important/,
    '必须对 titleCluster 清掉 mask-image（mask 会裁掉绝对定位的 toggle / chip）',
  );
  assert.match(
    apply,
    /-webkit-mask-image:\s*none\s*!important/,
    'WebKit 还需清 -webkit-mask-image',
  );
});

test('页签按钮横向外边距归零，保留 top:-10px 的纵向对齐', () => {
  const rule = apply.match(
    /\[role="tablist"\]\s*>\s*button\[role="tab"\][\s\S]*?\{[\s\S]*?margin-left:\s*0\s*!important[\s\S]*?margin-right:\s*0\s*!important/,
  );
  assert.ok(rule, '必须有页签按钮横向外边距归零规则');
  assert.ok(
    !/margin:\s*0\s*!important/.test(rule[0]),
    '不得整体归零 margin：宿主 top:-10px 仍参与页签纵向对齐',
  );
});

test('上游 3.0.12 顶栏契约：页签 6px、⋯ 恢复、失效页首规则删除', () => {
  assert.match(
    layout,
    /\[data-conversation-tabs\]\[role="tablist"\]\s*>\s*button\[role="tab"\]\s*\{[^}]*margin-left:\s*0\s*!important[^}]*margin-right:\s*0\s*!important/,
    '页签横向负 margin 必须归零',
  );
  assert.match(
    layout,
    /\[data-conversation-tabs\]\[role="tablist"\]\s*\{[^}]*gap:\s*6px\s*!important/,
    '页签间距必须为 6px',
  );
  assert.match(
    layout,
    /\[data-mobile-nav="frame"\]\s*\[data-phase\]\s*header:has\(\[class\*="_headerLeading"\]\)\s*\[role="tablist"\]\s*\{[^}]*flex:\s*1 1 auto\s*!important[^}]*min-width:\s*0\s*!important/,
    'tablist 必须可收缩（flex:1 1 auto + min-width:0），给 ⋯ 让位',
  );
  assert.match(
    misc,
    /\[data-mobile-nav="frame"\]\s*\[data-phase\]\s*header:has\(\[class\*="_headerLeading"\]\)\s*\[class\*="viewsMoreAnchor"\]\s*\{[^}]*flex:\s*0 0 auto\s*!important/,
    '「更多视图」⋯ 必须恢复为常驻 flex 项',
  );
  assert.ok(
    !/\[data-mobile-nav="frame"\]\s*\[data-phase\]\s*header:has\(\[class\*="_headerLeading"\]\)\s*button\[class\*="viewsMore"\][^}]*display:\s*none/.test(misc),
    '手机档不得再隐藏「更多视图」按钮（上游 #276）',
  );
  assert.ok(
    !/section\[data-plugin-panel\]\s*>\s*\[class\*="_pageHead"\]\s*\{/.test(layout),
    '失效的页首直接子元素规则必须删除（上游 #274）',
  );
  assert.match(
    bundle,
    /\[data-conversation-tabs\]\[role="tablist"\]\s*>\s*button\[role="tab"\]\s*\{[^}]*margin-left:\s*0\s*!important/,
    '产物必须含页签 margin 归零',
  );
  assert.match(
    bundle,
    /\[data-conversation-tabs\]\[role="tablist"\]\s*\{[^}]*gap:\s*6px\s*!important/,
    '产物必须含页签 6px 间距（锚在 tablist 规则上，避免被别的 gap 规则蒙混）',
  );
  assert.ok(
    !/header:has\(\[class\*="_headerLeading"\]\)\s*button\[class\*="viewsMore"\][^}]*display:\s*none/.test(bundle),
    '产物不得含手机档隐藏「更多视图」按钮的规则',
  );
  assert.match(
    bundle,
    /\[data-mobile-nav="frame"\]\s*\[data-phase\]\s*header:has\(\[class\*="_headerLeading"\]\)\s*\[role="tablist"\]\s*\{[^}]*flex:\s*1 1 auto\s*!important/,
    '产物必须含 tablist 可收缩规则',
  );
  assert.match(
    bundle,
    /\[class\*="viewsMoreAnchor"\]\s*\{[^}]*flex:\s*0 0 auto\s*!important/,
    '产物必须含「更多视图」⋯ 的常驻规则',
  );
  assert.ok(
    !bundle.includes('section[data-plugin-panel] > [class*="_pageHead"] {'),
    '产物不得含已删除的页首直接子元素规则',
  );
});

test('打包产物含 0.2.2 顶栏兼容规则（先跑 node client/build.mjs）', () => {
  assert.ok(
    bundle.includes('body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [data-phase] header:has([class*="_headerLeading"]) [class*="_titleCluster"]'),
    '产物必须含 titleCluster 的 pocket 覆盖选择器（旧产物不含）',
  );
  assert.match(bundle, /(?<!-webkit-)mask-image:\s*none\s*!important/, '产物必须含 mask 归零');
  assert.ok(
    bundle.includes('body[data-dsh-pocket-layout="mobile"] [data-mobile-nav="frame"] [data-phase] header [role="tablist"] > button[role="tab"]'),
    '产物必须含页签按钮的 pocket 覆盖选择器（旧产物不含）',
  );
  const tabRule = bundle.match(
    /body\[data-dsh-pocket-layout="mobile"\] \[data-mobile-nav="frame"\] \[data-phase\] header \[role="tablist"\] > button\[role="tab"\][\s\S]*?\{[\s\S]*?margin-left:\s*0\s*!important[\s\S]*?margin-right:\s*0\s*!important/,
  );
  assert.ok(tabRule, '产物里的页签规则必须同时含横向 margin 归零');
});

// 2026-11-15：手机会话头默认按宿主 120px/tab 公式只显示 2 个页签（总 5 个）。
// 目标是在 pocket 适配层用纯 CSS 把 row 喂到 5，不新增 JS 观测器、不改 upstream。
test('手机会话头以纯 CSS 显示全部 5 个已安装视图页签', () => {
  assert.match(
    apply,
    /body\[data-dsh-pocket-layout="mobile"\] \[data-mobile-nav="frame"\] \[data-phase\] header:has\(\[data-conversation-tabs\]\)\s*\{\s*overflow:\s*hidden\s*!important/,
    '必须由 body 门控裁掉被 660px row 撑出的 header 溢出',
  );
  assert.match(
    apply,
    /@supports\s*\(overflow:\s*clip\)\s*\{[\s\S]{0,400}?body\[data-dsh-pocket-layout="mobile"\][\s\S]{0,300}?overflow-x:\s*clip\s*!important[\s\S]{0,200}?overflow-y:\s*visible\s*!important/,
    '支持 clip 时必须保留 overflow-y:visible（谱系 chip 底部不裁 1px）',
  );
  assert.match(
    apply,
    /body\[data-dsh-pocket-layout="mobile"\] \[data-slot="conversation\.session\.header"\] > div:has\(> \[data-conversation-tabs\]\)\s*\{\s*min-width:\s*(?:660|648)px\s*!important/,
    'row 的 min-width 必须喂到宿主 120px/tab 公式的 5 档（648~660）',
  );
  assert.match(
    apply,
    /body\[data-dsh-pocket-layout="mobile"\] \[data-slot="conversation\.session\.header"\] > div:has\(> \[data-conversation-tabs\]\) > \[data-conversation-tabs\]\s*\{[\s\S]{0,400}?max-width:\s*calc\(100vw - 66px\)\s*!important/,
    'tablist 必须用 max-width 收回可视宽度，⋯ 才留在屏内',
  );
  const strip = apply.match(
    /\[data-slot="conversation\.session\.header"\] > div:has\(> \[data-conversation-tabs\]\) > \[data-conversation-tabs\]\s*\{[\s\S]*?\}/,
  );
  assert.ok(strip, '必须有 tablist 本体规则');
  assert.match(strip[0], /overflow-x:\s*auto\s*!important/, 'tablist 必须自己横向滚动');
  assert.match(strip[0], /touch-action:\s*pan-x/, 'tablist 横滑必须不被浏览器手势抢走');
  assert.match(strip[0], /scrollbar-width:\s*none/, 'tablist 不得显示滚动条');
  assert.match(
    apply,
    /html body\[data-dsh-pocket-layout="mobile"\] \[data-mobile-nav="frame"\] \[data-phase\] header:has\(\[class\*="_headerLeading"\]\):has\(\[class\*="viewsMoreAnchor"\]\):has\(\[data-conversation-tabs\]\) \[data-subagent-action\]:not\(\[class\*="_switcherRoot"\]\)\s*\{\s*right:\s*34px\s*!important/,
    '谱系 chip 必须让出 ⋯ 的 22px + 4px 间隙',
  );
});

test('产物含手机会话头全页签 CSS（先跑 npm run build:client）', () => {
  assert.match(
    bundle,
    /header:has\(\[data-conversation-tabs\]\)\s*\{\s*overflow:\s*hidden\s*!important/,
    '产物必须含 header 溢出裁剪',
  );
  assert.match(
    bundle,
    /@supports \(overflow: clip\)\s*\{[\s\S]{0,500}?overflow-x:\s*clip\s*!important/,
    '产物必须含 @supports overflow:clip 覆盖',
  );
  assert.match(bundle, /min-width:\s*660px\s*!important/, '产物必须含 row 660px 最小宽度');
  assert.match(
    bundle,
    /max-width:\s*calc\(100vw - 66px\)\s*!important/,
    '产物必须含 tablist 视口宽度上限',
  );
  assert.match(
    bundle,
    /\[data-conversation-tabs\]\s*\{[\s\S]{0,300}?touch-action:\s*pan-x[\s\S]{0,200}?scrollbar-width:\s*none/,
    '产物必须含 tablist 横滑与隐藏滚动条',
  );
  assert.match(
    bundle,
    /\[data-subagent-action\]:not\(\[class\*="_switcherRoot"\]\)\s*\{\s*right:\s*34px\s*!important/,
    '产物必须含谱系 chip 的 34px 让位',
  );
});
