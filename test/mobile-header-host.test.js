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
