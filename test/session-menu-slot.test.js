// 会话删除菜单改走宿主扩展面（task-8；task-16 收敛为 structured-only）。
//
// 契约测试只证明策略/源码/产物形态，不证明真机菜单的样式与顺序：菜单真机渲染
// 仍需在 pointer:coarse 条件下复验。
// 这里钉住：唯一注册路径是 ctx.contextMenus（宿主最低 0.2.2-rc.1）；legacy slot
// 回退、运行时能力探测、旧 DOM 注入（克隆 menuitem / 标签签名 / fiber 取 id）都已退役。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  hasDisplayTitle,
  isSessionArchived,
  normalizeArchivedIds,
  shouldOfferSessionDelete,
} from '../client/mobile/session-menu-policy.mjs';

const slot = readFileSync(new URL('../client/mobile/session-menu-slot.tsx', import.meta.url), 'utf8');
const apply = readFileSync(new URL('../client/mobile/mobile-apply.tsx', import.meta.url), 'utf8');
const index = readFileSync(new URL('../client/mobile/upstream/index.tsx', import.meta.url), 'utf8');
const oldMenu = readFileSync(new URL('../client/mobile/upstream/effects/session-menu.ts', import.meta.url), 'utf8');
const bundle = readFileSync(new URL('../client/client.js', import.meta.url), 'utf8');

// legacy 路径的判据：slot 名、菜单关闭 hook、rc.1 的 order 500、行内 DOM 探针。
const LEGACY_SLOT = 'sidebar.workspaces.session.menu.item';
const LEGACY_PROBE = /["']session-delete["']/;

// upstream 镜像的 styles/misc.css.ts（未手改）在非触屏媒体里用
// [data-mobile-nav="session-delete"] 隐藏旧三件套。那是上游 CSS 选择器，不是 legacy
// 注入代码；产物里只允许它，不允许 JS 再写这个探针（minified JSX 形如
// "data-mobile-nav":"session-delete"）。
function sessionDeleteOnlyInUpstreamCss(source) {
  for (const match of source.matchAll(/["']session-delete["']/g)) {
    const before = source.slice(Math.max(0, match.index - 17), match.index);
    if (before !== '[data-mobile-nav=') return false;
  }
  return true;
}

// 去掉注释与字符串字面量：避免「错误消息里写了 ctx.contextMenus」被当成
// 「真的从 ctx 读了服务」而让断言恒真（2026-11-07 变异验证发现）。
function stripCommentsAndStrings(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '')
    .replace(/'(?:\\.|[^'\\])*'/g, "''")
    .replace(/"(?:\\.|[^"\\])*"/g, '""');
}

test('策略真值表：touch × displayTitle × archived', () => {
  const cases = [
    { touch: false, displayTitle: 'Title', archived: false, want: false },
    { touch: true, displayTitle: '', archived: false, want: false },
    { touch: true, displayTitle: '   ', archived: false, want: false },
    { touch: true, displayTitle: undefined, archived: false, want: false },
    { touch: true, displayTitle: null, archived: false, want: false },
    { touch: true, displayTitle: 'Title', archived: true, want: false },
    { touch: true, displayTitle: 'Title', archived: false, want: true },
    { touch: true, displayTitle: 'Title', archived: undefined, want: true },
    { touch: true, displayTitle: 'Title', archived: null, want: true },
  ];
  for (const c of cases) {
    assert.equal(
      shouldOfferSessionDelete({ touch: c.touch, displayTitle: c.displayTitle, archived: c.archived }),
      c.want,
      JSON.stringify(c),
    );
  }
  assert.equal(hasDisplayTitle('  x  '), true);
  assert.equal(hasDisplayTitle(' '), false);
});

test('archived 兼容 Set / array；服务缺失按未知处理（不隐藏）', () => {
  assert.equal(isSessionArchived(new Set(['a']), 'a'), true);
  assert.equal(isSessionArchived(['a'], 'a'), true);
  assert.equal(isSessionArchived(new Set(['a']), 'b'), false);
  assert.equal(isSessionArchived(['a'], 'b'), false);
  assert.equal(isSessionArchived(undefined, 'a'), false);
  assert.equal(isSessionArchived(null, 'a'), false);
  assert.equal(isSessionArchived('a', 'a'), false, '字符串不是归档集合');
  assert.equal(normalizeArchivedIds('a'), null);
});

test('mobile-apply 在 upstreamApply 之后安装新实现；upstream/index 不再引用旧效果', () => {
  const upstreamAt = apply.indexOf('upstreamApply(ctx)');
  const installAt = apply.indexOf('installSessionDelete(ctx)');
  assert.ok(upstreamAt >= 0, 'mobile-apply 必须调 upstreamApply(ctx)');
  assert.ok(installAt > upstreamAt, 'installSessionDelete 必须在 upstreamApply 之后');
  assert.ok(!apply.includes('installSessionMenuDelete'), '适配器不得再调旧 DOM 注入');
  assert.ok(!index.includes('installSessionMenuDelete'), 'upstream/index 不得再 import/调用旧效果');
  assert.ok(!index.includes('effects/session-menu.ts'), 'upstream/index 不得再引用旧效果文件');
  assert.ok(existsSync(new URL('../client/mobile/upstream/effects/session-menu.ts', import.meta.url)),
    '旧文件按约定留在镜像里（未引用未改，等 sync 覆盖）');
  assert.match(oldMenu, /export function installSessionMenuDelete/);
});

test('structured-only：直接读 ctx.contextMenus，legacy slot/探测/组件全部退役', () => {
  assert.match(stripCommentsAndStrings(slot), /(?:\bctx|\))\.contextMenus\b/,
    '必须直接读取 ctx.contextMenus（不是 ctx.get 探测，也不是写死在消息里）');
  assert.ok(!slot.includes("ctx.get('contextMenus')"), '不得再运行时探测 contextMenus 服务');
  assert.ok(!slot.includes(LEGACY_SLOT), '不得注册 legacy session menu slot');
  assert.ok(!slot.includes('useMenuOpenState'), '不得保留 legacy 菜单关闭 hook');
  assert.ok(!slot.includes('SessionDeleteMenuItem'), 'legacy 行组件必须删除');
  assert.doesNotMatch(slot, /order:\s*500/, 'legacy order 500 必须删除');
  assert.doesNotMatch(slot, LEGACY_PROBE, 'legacy data-mobile-nav 探针必须删除');
  assert.match(slot, /throw new Error\(.*contextMenus/, '缺失时必须抛明确错误');
  assert.ok(slot.includes('0.2.2-rc.1'), '错误必须点名最低宿主 0.2.2-rc.1');
  // 只认注册块里的字段：类型声明里也有 target:'session'，逐文件匹配会把改错
  // target 的变异放过去（2026-11-07 变异验证发现）。
  const registerAt = slot.indexOf('contextMenus.register(');
  const registerEnd = slot.indexOf("'dsh-pocket: session delete menu (contextMenus)')");
  assert.ok(registerAt >= 0 && registerEnd > registerAt, '必须注册 structured contextMenus 贡献');
  const registration = slot.slice(registerAt, registerEnd);
  assert.ok(registration.includes("id: 'pocket.session-delete'"), '注册 id 必须为 pocket.session-delete');
  assert.match(registration, /target:\s*'session'/);
  assert.match(registration, /order:\s*700/, 'structured action 必须 order 700（Archive 600 之后）');
  assert.match(registration, /danger:\s*true/);
  assert.match(registration, /separatorBefore:\s*true/);
  assert.match(registration, /afterContent:\s*true/);
  assert.ok(slot.includes("ctx.get('workspaces')"), 'archived 必须读 workspaces 服务');
  assert.ok(slot.includes('archivedSessionIds'), 'archived 必须读 archivedSessionIds');
  assert.ok(slot.includes('/api/mobile-nav.session.delete'), '必须保留删除 RPC');
  assert.ok(slot.includes('verifySessionDeleted'), '必须保留 fetch 失败后的列表校验');
  assert.ok(slot.includes('deleteEpoch'), '必须保留请求 epoch');
  assert.ok(slot.includes('toggleDrawer'), '必须保留当前会话删后收抽屉');
});

test('built client.js：含 structured 扩展面，不含 legacy slot 与旧 DOM 注入（先跑 npm run build:client）', () => {
  assert.ok(bundle.includes('contextMenus'), '产物必须含 structured 路径');
  assert.ok(bundle.includes('pocket.session-delete'), '产物必须含删除贡献 id');
  assert.ok(bundle.includes('/api/mobile-nav.session.delete'), '产物必须含删除 RPC');
  assert.ok(!bundle.includes(LEGACY_SLOT), '产物不得含 legacy slot 名');
  assert.ok(!bundle.includes('useMenuOpenState'), '产物不得含 legacy 菜单关闭 hook');
  assert.ok(!bundle.includes('order:500'), '产物不得含 legacy order 500');
  assert.ok(sessionDeleteOnlyInUpstreamCss(bundle),
    '产物的 session-delete 只允许出现在上游 CSS 选择器中，不得有 legacy JS 探针');
  for (const literal of ['_itemLabel', '_itemIcon', 'session actions', 'archive session|pin session', 'M14.4782']) {
    assert.ok(!bundle.includes(literal), `产物不得再含旧 DOM 注入标记：${literal}`);
  }
});
