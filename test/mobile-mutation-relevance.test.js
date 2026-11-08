// 移动端三个全树 observer 的相关性过滤（client/mobile/mutation-relevance.mjs）。
//
// 背景：mobile-apply.tsx 的 dialog focus / explorer availability / settling watchdog
// 过去只要看到任意元素增删就 schedule，随后各自做全文档 querySelector(All)。流式输出
// 每个 token 都会增删节点，于是整段会话期间每帧都在扫描整棵树。helper 用
// [data-chat-flow] 跳过正文、用「matches 或自身子树 querySelector」判定选择器命中，
// 并把纯文本 childList 视为无关；attribute records 留给调用方（各自已有 filter）。
//
// 另加源码契约：三个 observer 必须真的走 helper，且不许回退到「任意元素即排程」。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const {
  isElementNode,
  nodeMatchesOrContains,
  mutationsTouchSelector,
  mutationsOutsideChatFlow,
} = await import('../client/mobile/mutation-relevance.mjs');

const apply = readFileSync(new URL('../client/mobile/mobile-apply.tsx', import.meta.url), 'utf8');
const bundle = readFileSync(new URL('../client/client.js', import.meta.url), 'utf8');

const CHAT_FLOW = '[data-chat-flow]';
const DIALOG = '[role="dialog"][aria-modal="true"]';
const SETTLING_ATTR = '[data-dshp-settling-stale]';

/** Minimal fake Element: selector-membership set + real subtree traversal. */
class FakeElement {
  constructor(name, { selectors = [], children = [], parent = null } = {}) {
    this.name = name;
    this.nodeType = 1;
    this.selectors = new Set(selectors);
    this.children = children;
    this.parent = parent;
    for (const child of children) child.parent = this;
  }

  matches(selector) {
    return this.selectors.has(selector);
  }

  querySelector(selector) {
    for (const child of this.children) {
      if (child.matches(selector)) return child;
      const nested = child.querySelector(selector);
      if (nested !== null) return nested;
    }
    return null;
  }

  closest(selector) {
    let node = this;
    while (node !== null) {
      if (node.matches(selector)) return node;
      node = node.parent;
    }
    return null;
  }
}

const textNode = () => ({ nodeType: 3 });
const documentNode = () => ({ nodeType: 9 });
const record = (target, { added = [], removed = [], type = 'childList' } = {}) =>
  ({ type, target, addedNodes: added, removedNodes: removed });
const attributeRecord = (target) => ({ type: 'attributes', target, addedNodes: [], removedNodes: [] });

test('isElementNode：只有 nodeType=1 算元素', () => {
  assert.equal(isElementNode(new FakeElement('el')), true);
  assert.equal(isElementNode(textNode()), false);
  assert.equal(isElementNode(documentNode()), false);
  assert.equal(isElementNode(null), false);
  assert.equal(isElementNode(undefined), false);
});

test('nodeMatchesOrContains：直接命中、子树命中、纯文本不命中', () => {
  const match = new FakeElement('dialog', { selectors: [DIALOG] });
  assert.equal(nodeMatchesOrContains(match, DIALOG), true, '元素自身命中');

  const wrapper = new FakeElement('wrapper', { children: [new FakeElement('inner', { children: [match] })] });
  assert.equal(nodeMatchesOrContains(wrapper, DIALOG), true, '深一层的子树命中');

  const unrelated = new FakeElement('other', { children: [new FakeElement('inner')] });
  assert.equal(nodeMatchesOrContains(unrelated, DIALOG), false, '无关子树不命中');
  assert.equal(nodeMatchesOrContains(textNode(), DIALOG), false, '文本节点永远不算元素命中');
});

test('nodeMatchesOrContains：removed（已脱离文档）元素仍按自身/子树判断', () => {
  const removed = new FakeElement('removed', { selectors: [DIALOG] });
  assert.equal(removed.parent, null, '夹具刻意没有父节点：模拟 removedNodes 里的节点');
  assert.equal(nodeMatchesOrContains(removed, DIALOG), true, '移除后的节点也要能命中');
});

test('mutationsTouchSelector：added/removed 元素命中选择器即相关', () => {
  const root = new FakeElement('root');
  assert.equal(mutationsTouchSelector([record(root, { added: [new FakeElement('d', { selectors: [DIALOG] })] })], DIALOG), true);
  assert.equal(mutationsTouchSelector([record(root, { removed: [new FakeElement('d', { selectors: [DIALOG] })] })], DIALOG), true);
  assert.equal(
    mutationsTouchSelector([record(root, { added: [new FakeElement('wrap', { children: [new FakeElement('d', { selectors: [DIALOG] })] })] })], DIALOG),
    true,
    'added 节点本身不命中但其子树命中',
  );
});

test('mutationsTouchSelector：纯文本 childList 与无关选择器不相关', () => {
  const root = new FakeElement('root');
  assert.equal(mutationsTouchSelector([record(root, { added: [textNode()] })], DIALOG), false, '文本 token 不唤醒扫描');
  assert.equal(mutationsTouchSelector([record(root, { removed: [textNode()] })], DIALOG), false);
  assert.equal(mutationsTouchSelector([record(root, { added: [new FakeElement('div')] })], DIALOG), false, '无关元素不相关');
  assert.equal(mutationsTouchSelector([record(root, { added: [textNode()], removed: [textNode()] })], DIALOG), false);
});

test('mutationsTouchSelector：target 在 chat flow 内的记录默认整条跳过', () => {
  const flow = new FakeElement('flow', { selectors: [CHAT_FLOW] });
  const inner = new FakeElement('turn', { parent: flow });
  const batch = [record(inner, { added: [new FakeElement('d', { selectors: [DIALOG] })] })];
  assert.equal(mutationsTouchSelector(batch, DIALOG), false, '流式正文里的 dialog 形状节点不应排程');
  assert.equal(mutationsTouchSelector(batch, DIALOG, { skipChatFlow: false }), true, '显式关闭过滤后按选择器命中');
});

test('mutationsTouchSelector：attribute records 交给调用方，不在这里算相关', () => {
  const dialog = new FakeElement('dialog', { selectors: [DIALOG] });
  assert.equal(mutationsTouchSelector([attributeRecord(dialog)], DIALOG), false);
});

test('mutationsOutsideChatFlow：正文之外的元素增删相关，纯文本默认不相关', () => {
  const root = new FakeElement('root');
  assert.equal(mutationsOutsideChatFlow([record(root, { added: [new FakeElement('el')] })]), true);
  assert.equal(mutationsOutsideChatFlow([record(root, { removed: [new FakeElement('el')] })]), true);
  assert.equal(mutationsOutsideChatFlow([record(root, { added: [textNode()] })]), false, 'elementChangesOnly 默认忽略文本');
  assert.equal(
    mutationsOutsideChatFlow([record(root, { added: [textNode()] })], { elementChangesOnly: false }),
    true,
    '显式放宽后文本增删也算变化',
  );
});

test('mutationsOutsideChatFlow：chat flow 内记录跳过，attribute records 不参与', () => {
  const flow = new FakeElement('flow', { selectors: [CHAT_FLOW] });
  const inner = new FakeElement('turn', { parent: flow });
  assert.equal(mutationsOutsideChatFlow([record(inner, { added: [new FakeElement('el')] })]), false);
  assert.equal(
    mutationsOutsideChatFlow([record(inner, { added: [textNode()] })], { elementChangesOnly: false }),
    false,
    '即使放宽到文本，正文内记录仍应整条跳过',
  );
  assert.equal(mutationsOutsideChatFlow([attributeRecord(new FakeElement('el'))]), false);
  assert.equal(
    mutationsOutsideChatFlow([attributeRecord(new FakeElement('el'))], { elementChangesOnly: false }),
    false,
    'attribute records 始终归调用方处理',
  );
});

test('mutationsOutsideChatFlow：document 级 target（无 closest）视为正文之外', () => {
  assert.equal(mutationsOutsideChatFlow([record(documentNode(), { added: [new FakeElement('el')] })]), true);
});

test('mutationsOutsideChatFlow：混合批次里只要有一条正文之外的元素变化就相关', () => {
  const flow = new FakeElement('flow', { selectors: [CHAT_FLOW] });
  const inner = new FakeElement('turn', { parent: flow });
  const root = new FakeElement('root');
  assert.equal(
    mutationsOutsideChatFlow([
      record(inner, { added: [new FakeElement('el')] }),
      record(root, { added: [textNode()] }),
    ]),
    false,
    '一条正文内元素 + 一条正文外文本：默认仍不相关',
  );
  assert.equal(
    mutationsOutsideChatFlow([
      record(inner, { added: [new FakeElement('el')] }),
      record(root, { added: [new FakeElement('el')] }),
    ]),
    true,
  );
});

/** 取 armOnNarrow(label, …) 的 effect 主体（label 允许只给前缀）。 */
const observerBody = (label) => {
  const start = apply.indexOf(`armOnNarrow('${label}`);
  assert.ok(start > 0, `找不到 observer：${label}`);
  const ends = [apply.indexOf('\n  })', start), apply.indexOf('\n  }, ', start)].filter((i) => i > start);
  assert.ok(ends.length > 0, `找不到 observer 结尾：${label}`);
  return apply.slice(start, Math.min(...ends));
};

test('源码契约：dialog focus observer 只对相关 dialog 增删排程', () => {
  const body = observerBody('dsh-pocket: dialog focus containment');
  assert.ok(body.includes("const DIALOG = '[role=\"dialog\"][aria-modal=\"true\"]'"), '选择器必须仍是 role=dialog + aria-modal=true');
  assert.ok(body.includes('mutationsTouchSelector(mutations, DIALOG)'), '必须用 helper 判定 dialog 增删');
  assert.ok(!body.includes('if (n.nodeType === 1) { schedule(); return }'), '不得回退到「任意元素增删即排程」');
  assert.ok(body.includes('sync()'), '初始 sync 必须保留');
  assert.ok(body.includes('observer.disconnect()'), '卸载必须断开 observer');
});

test('源码契约：explorer observer 只对 chat flow 之外的元素增删排程', () => {
  const body = observerBody('dsh-pocket: explorer availability (issue #48)');
  assert.ok(body.includes('mutationsOutsideChatFlow(mutations)'), '必须用 helper 判定正文之外的结构变化');
  assert.ok(!body.includes('if (n.nodeType !== 3) { schedule(); return }'), '不得回退到「任意非文本节点即排程」');
  assert.ok(body.includes('check()'), '初始 check 必须保留');
  assert.ok(body.includes('setTimeout(check, 1500)'), '宿主懒渲染的 1500ms 兜底必须保留');
  assert.ok(body.includes('window.clearTimeout(timer)'), '兜底计时器必须清理');
});

test('源码契约：settling observer 只对 settling 载体/stale 标记增删排程，属性仍走 filter', () => {
  const body = observerBody('dsh-pocket: settling watchdog');
  assert.ok(
    body.includes('mutationsTouchSelector(mutations, SETTLING_MUTATION_SELECTOR, { skipChatFlow: false })'),
    'childList 必须用 helper 判定，且不跳过 chat flow（内嵌 settling 体可能就在正文流里）',
  );
  assert.ok(body.includes("const SETTLING_MUTATION_SELECTOR = '[data-phase=\"settling\"],[data-content-phase=\"settling\"],[data-dshp-settling-stale]'"),
    '触发面必须同时覆盖 data-phase / data-content-phase / stale 标记');
  assert.ok(body.includes("attributeFilter: ['data-phase', 'data-content-phase']"), 'attribute 观察面必须保持收窄');
  assert.ok(body.includes("if (m.type === 'attributes')"), 'attribute records 必须由调用方处理');
  assert.ok(!body.includes('if (n.nodeType !== 3) { schedule(); return; }'), '不得回退到「任意非文本节点即排程」');
  assert.ok(body.includes('scan();'), '初始 scan 必须保留');
  assert.ok(body.includes('SETTLING_SELECTOR'), '全文档扫描仍服务于初始/兜底路径');
  assert.ok(body.includes('observer.disconnect()'), '卸载必须断开 observer');
});

test('源码契约：helper 模块无 DOM import，三个 observer 共用同一实现', () => {
  const helper = readFileSync(new URL('../client/mobile/mutation-relevance.mjs', import.meta.url), 'utf8');
  assert.ok(!/^import\s/m.test(helper), 'helper 必须保持零 import（纯函数）');
  assert.ok(helper.includes('export function isElementNode'));
  assert.ok(helper.includes('export function nodeMatchesOrContains'));
  assert.ok(helper.includes('export function mutationsTouchSelector'));
  assert.ok(helper.includes('export function mutationsOutsideChatFlow'));
  assert.ok(helper.includes('closest(CHAT_FLOW_SELECTOR)'), 'chat flow 过滤必须使用 closest');
  assert.ok(apply.includes("from './mutation-relevance.mjs'"), 'mobile-apply 必须 import helper');
});

test('产物：重建后的 bundle 含新 helper 的专有 token（防止只改源码忘了重建）', () => {
  // 函数名会被 minify 重命名，属性名不会：这两个选项只存在于新 helper。
  assert.ok(bundle.includes('skipChatFlow'), 'bundle 必须包含 helper 的 skipChatFlow 选项');
  assert.ok(bundle.includes('elementChangesOnly'), 'bundle 必须包含 helper 的 elementChangesOnly 选项');
  assert.ok(bundle.includes('[data-dshp-settling-stale]'), 'bundle 必须包含 settling stale 选择器');
});
