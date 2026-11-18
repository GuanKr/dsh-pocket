// 会话头「显示全部插件视图页签」CSS 契约。
//
// 宿主按 row.clientWidth 计算 visibleViewLimit，手机只渲染前 2 个页签。
// pocket 适配层用 min-width:660px 把宿主测量宽度喂到 5 档，再让 tablist
// max-width 收回可视宽度横向滚动。这里钉住四条关键声明，避免后续同步上游
// 样式时被整块覆盖却没人发现（客户端 bundle 是构建产物，源码契约更稳）。

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(
  new URL('../client/mobile/pocket/extra-styles.css.ts', import.meta.url),
  'utf8',
);

test('手机布局：会话头页签行喂到 5 档并保留横向滚动', () => {
  assert.match(source, /\[data-slot="conversation\.session\.header"\] > div:has\(> \[data-conversation-tabs\]\)/);
  assert.match(source, /min-width:\s*660px\s*!important/, 'row 宽度应喂到 660（5 档）');
  assert.match(source, /max-width:\s*calc\(100vw - 66px\)\s*!important/, 'tablist 应收回屏幕可视宽度');
  assert.match(source, /overflow-x:\s*auto\s*!important/, 'tablist 超出时可横向滚动');
  assert.match(source, /scrollbar-width:\s*none/, '隐藏滚动条');
});

test('手机布局：header 裁掉 row 多余宽度，避免整页横向滚动', () => {
  assert.match(
    source,
    /body\[data-dsh-pocket-layout="mobile"\] \[data-mobile-nav="frame"\] \[data-phase\] header:has\(\[data-conversation-tabs\]\) \{\s*overflow:\s*hidden\s*!important/,
  );
  assert.match(source, /@supports \(overflow: clip\)/, '支持 clip 时优先保留纵向 visible');
  assert.match(source, /overflow-x:\s*clip\s*!important/);
});
