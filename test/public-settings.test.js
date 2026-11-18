import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script, createContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { POCKET_ENDPOINTS } from '../client/api.js';
import { zh, en } from '../client/pocket-locales.js';
import { settingsSource } from './helpers/settings-source.js';

const result = await build({
  entryPoints: [fileURLToPath(new URL('../client/index.tsx', import.meta.url))],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  jsx: 'transform',
  tsconfigRaw: { compilerOptions: { jsx: 'react' } },
  external: ['react', 'react/jsx-runtime', './client.mobile.js'],
});

function mount({ configured = false, dictionary = zh, rpc } = {}) {
  let status = {
    lanEnabled: true, lanAuthEnabled: true,
    lanUrl: 'http://192.0.2.10:3081', lanQr: 'data:qr', lanToken: '12345678',
    accessToken: '87654321', desktop: true, tunnelUrl: null,
    tunnelState: { phase: 'idle' },
    tunnelConfig: { mode: configured ? 'named' : 'quick', hostname: configured ? 'pocket.example.com' : '', tokenSet: configured },
  };
  const calls = [];
  const states = [];
  let cursor = 0;
  const react = {
    Fragment: 'Fragment',
    createElement: (type, props, ...children) => {
      const flat = children.flat(Infinity);
      if (typeof type === 'function') {
        return type({ ...(props ?? {}), ...(flat.length > 0 ? { children: flat.length === 1 ? flat[0] : flat } : {}) });
      }
      return { type, props: props ?? {}, children: flat };
    },
    useState(initial) {
      const i = cursor++;
      if (!(i in states)) {
        states[i] = i === 0 ? structuredClone(status) : typeof initial === 'function' ? initial() : initial;
      }
      return [states[i], (value) => { states[i] = typeof value === 'function' ? value(states[i]) : value; }];
    },
    useRef(initial) {
      const i = cursor++;
      if (!(i in states)) states[i] = { current: initial };
      return states[i];
    },
    useEffect() {},
    useMemo(fn) { return fn(); },
    useCallback(fn) { return fn; },
  };
  const module = { exports: {} };
  const hostRequire = (id) => {
    if (id === 'react') return react;
    throw new Error(`Unexpected require: ${id}`);
  };
  const context = createContext({
    module,
    exports: module.exports,
    console,
    require: hostRequire,
    __dshpHostRequire: hostRequire,
    setTimeout() { return 1; },
    clearTimeout() {},
    document: { body: { setAttribute() {}, removeAttribute() {}, style: { setProperty() {}, removeProperty() {} } } },
    window: { dispatchEvent() {} },
    CustomEvent: class {},
  });
  new Script(result.outputFiles[0].text).runInContext(context);
  let Component;
  module.exports.apply({
    connection: {},
    locale: { bind: () => (key) => dictionary[key] ?? key },
    effect() {},
    slots: { inject: (_slot, fn) => fn(), register: (_meta, component) => { Component = component; } },
  });
  const rpcCall = async (endpoint, payload) => {
    calls.push({ endpoint, payload });
    if (rpc) return rpc(endpoint, payload);
    if (endpoint === POCKET_ENDPOINTS.tunnelSetConfig) {
      status = { ...status, tunnelConfig: { mode: 'named', hostname: payload.hostname, tokenSet: true } };
    } else if (endpoint === POCKET_ENDPOINTS.tunnelStart) {
      const url = status.tunnelConfig.mode === 'named' ? `https://${status.tunnelConfig.hostname}` : 'https://quick.example.trycloudflare.com';
      status = { ...status, tunnelUrl: url, tunnelQr: 'data:qr', tunnelState: { phase: 'ready' } };
    } else if (endpoint === POCKET_ENDPOINTS.tunnelStop) {
      status = { ...status, tunnelUrl: null, tunnelState: { phase: 'idle' } };
    } else if (endpoint === POCKET_ENDPOINTS.pocketReset) {
      status = { ...status, tunnelUrl: null, tunnelState: { phase: 'idle' }, tunnelConfig: { mode: 'quick', hostname: '', tokenSet: false } };
    } else {
      assert.fail(`Unexpected RPC: ${endpoint}`);
    }
    return { ok: true, value: structuredClone(status) };
  };
  const render = () => {
    cursor = 0;
    return Component({ rpcCall, t: (key) => dictionary[key] ?? key });
  };
  const selectPublicTab = () => {
    const tree = render();
    const tab = nodes(
      tree,
      (node) => node.type === 'button' && node.props.role === 'tab' && text(node) === dictionary.publicAccess,
    )[0];
    assert.ok(tab, 'Expected Public Access tab in SegmentedControl');
    tab.props.onClick();
    return render();
  };
  const expandAdvanced = () => {
    const tree = render();
    const advSec = nodes(tree, (node) => node.props['data-dshp-section'] === 'advanced')[0];
    assert.ok(advSec, 'Expected Advanced section');
    const toggle = nodes(advSec, (node) => node.type === 'button' && 'aria-expanded' in node.props)[0];
    if (toggle && !toggle.props['aria-expanded']) toggle.props.onClick();
    return render();
  };
  return { calls, render, selectPublicTab, expandAdvanced };
}

function nodes(tree, predicate) {
  if (!tree || typeof tree !== 'object') return [];
  if (Array.isArray(tree)) return tree.flatMap((child) => nodes(child, predicate));
  return [...(predicate(tree) ? [tree] : []), ...(tree.children ?? []).flatMap((child) => nodes(child, predicate))];
}

function text(tree) {
  if (tree == null || typeof tree === 'boolean') return '';
  if (Array.isArray(tree)) return tree.map(text).join('');
  if (typeof tree !== 'object') return String(tree);
  return (tree.children ?? []).map(text).join('');
}

function button(tree, label) {
  const matches = nodes(tree, (node) => node.type === 'button' && text(node) === label);
  assert.equal(matches.length, 1, `Expected one button: ${label}`);
  return matches[0];
}

function wan(tree) {
  return nodes(tree, (node) => node.props['data-dshp-section'] === 'wan')[0];
}

function switchOf(tree) {
  return nodes(wan(tree), (node) => node.props.role === 'switch')[0];
}

async function settle() {
  await new Promise((resolve) => setImmediate(resolve));
}

for (const dictionary of [zh, en]) {
  test(`公网设置：${dictionary === zh ? '中文' : 'English'} 默认 Quick 零配置，免责声明后可开启`, async () => {
    const page = mount({ dictionary });
    let tree = page.selectPublicTab();
    assert.ok(text(wan(tree)).includes(dictionary.modeQuick), '默认模式是 Quick');
    assert.ok(text(wan(tree)).includes(dictionary.quickHow), '显示 Quick 使用说明');
    assert.equal(nodes(wan(tree), (node) => node.type === 'img').length, 0);
    assert.equal(nodes(wan(tree), (node) => node.type === 'input').length, 0, 'Quick 不显示 Named 表单');
    button(tree, dictionary.enable).props.onClick();
    tree = page.render();
    assert.equal(button(tree, dictionary.disclaimerAgree).props.disabled, true, '未勾选免责声明不能开启');
    assert.equal(page.calls.length, 0);
    nodes(tree, (node) => node.type === 'input' && node.props.type === 'checkbox')[0].props.onChange({ target: { checked: true } });
    button(page.render(), dictionary.disclaimerAgree).props.onClick();
    await settle();
    tree = page.render();
    assert.deepEqual(page.calls.map((call) => call.endpoint), [POCKET_ENDPOINTS.tunnelStart]);
    assert.equal(page.calls[0].payload.disclaimer, true);
    assert.equal(switchOf(tree).props['aria-checked'], true);
    assert.equal(nodes(wan(tree), (node) => node.type === 'img').length, 1);
    assert.ok(text(wan(tree)).includes('quick.example.trycloudflare.com'));
  });

  test(`公网设置：${dictionary === zh ? '中文' : 'English'} 切换到固定域名时展开自配表单，保存不启动`, async () => {
    const page = mount({ dictionary });
    let tree = page.selectPublicTab();
    const namedMode = nodes(
      tree,
      (node) => node.type === 'button' && node.props.role === 'tab' && text(node) === dictionary.modeNamed,
    )[0];
    assert.ok(namedMode, 'Expected Named mode tab');
    namedMode.props.onClick();
    tree = page.render();
    assert.match(text(wan(tree)), new RegExp(dictionary.publicConfig));
    assert.ok(text(wan(tree)).includes(dictionary.publicSetupHint));
    const inputs = nodes(wan(tree), (node) => node.type === 'input');
    assert.equal(inputs.length, 2);
    inputs[0].props.onChange({ target: { value: 'pocket.example.com' } });
    inputs[1].props.onChange({ target: { value: 'fake-cloudflared-token-for-ui-tests' } });
    await button(page.render(), dictionary.save).props.onClick();
    tree = page.render();
    assert.deepEqual(page.calls.map((call) => call.endpoint), [POCKET_ENDPOINTS.tunnelSetConfig]);
    assert.equal(page.calls[0].payload.mode, 'named');
    assert.ok(text(wan(tree)).includes('pocket.example.com'));
    assert.equal(switchOf(tree).props['aria-checked'], false);
    assert.equal(nodes(wan(tree), (node) => node.type === 'input').length, 0, 'saved Token is not echoed');
    assert.ok(!text(tree).includes('fake-cloudflared-token-for-ui-tests'));
    button(tree, dictionary.enable);
  });
}

test('公网设置：已配置须再次确认免责声明，启动与停止走独立端点', async () => {
  const page = mount({ configured: true });
  page.selectPublicTab();
  button(page.render(), zh.enable).props.onClick();
  let tree = page.render();
  assert.equal(button(tree, zh.disclaimerAgree).props.disabled, true);
  assert.equal(page.calls.length, 0);
  nodes(tree, (node) => node.type === 'input' && node.props.type === 'checkbox')[0].props.onChange({ target: { checked: true } });
  tree = page.render();
  assert.equal(button(tree, zh.disclaimerAgree).props.disabled, false);
  button(tree, zh.disclaimerAgree).props.onClick();
  await settle();
  tree = page.render();
  assert.equal(page.calls[0].endpoint, POCKET_ENDPOINTS.tunnelStart);
  assert.equal(page.calls[0].payload.disclaimer, true);
  assert.equal(switchOf(tree).props['aria-checked'], true);
  assert.equal(nodes(wan(tree), (node) => node.type === 'img').length, 1);
  switchOf(tree).props.onClick();
  await settle();
  assert.equal(page.calls[1].endpoint, POCKET_ENDPOINTS.tunnelStop);
  assert.equal(switchOf(page.render()).props['aria-checked'], false);
});

test('公网设置：编辑时 Token 留空不覆盖旧值，保存中禁止公网开关', async () => {
  let finish;
  const page = mount({ configured: true, rpc: () => new Promise((resolve) => { finish = resolve; }) });
  page.selectPublicTab();
  button(page.render(), zh.namedEdit).props.onClick();
  let tree = page.render();
  assert.equal(nodes(wan(tree), (node) => node.type === 'input' && node.props.type === 'password')[0].props.value, '');
  const pending = button(tree, zh.save).props.onClick();
  tree = page.render();
  assert.equal(page.calls[0].payload.token, undefined);
  assert.equal(switchOf(tree).props.disabled, true);
  assert.equal(button(tree, zh.save).props.disabled, true);
  assert.equal(button(tree, zh.cancel).props.disabled, true);
  finish({ ok: false, error: { message: 'configuration rejected' } });
  await pending;
  tree = page.render();
  assert.ok(text(wan(tree)).includes('configuration rejected'));
  assert.equal(switchOf(tree).props.disabled, false);
  assert.equal(page.calls.length, 1);
});

test('公网设置：恢复出厂回到未配置，不留下公网入口或二维码', async () => {
  const page = mount({ configured: true });
  page.selectPublicTab();
  page.expandAdvanced();
  button(page.render(), zh.resetGo).props.onClick();
  await button(page.render(), zh.resetConfirm).props.onClick();
  const tree = page.render();
  assert.equal(page.calls[0].endpoint, POCKET_ENDPOINTS.pocketReset);
  assert.equal(page.calls[0].payload.confirm, true);
  assert.ok(text(wan(tree)).includes(zh.modeQuick), 'reset 后回到默认 Quick');
  assert.equal(nodes(wan(tree), (node) => node.type === 'img').length, 0);
  assert.equal(nodes(wan(tree), (node) => node.type === 'input').length, 0, 'Quick 不残留 Named 表单');
  assert.equal(switchOf(tree).props['aria-checked'], false);
});

test('源码与构建产物均携带 Quick Tunnel（免账号）能力', () => {
  const sources = [
    ['client/index.tsx + client/settings/*', settingsSource()],
    ['../client/client.js', readFileSync(new URL('../client/client.js', import.meta.url), 'utf8')],
    ['../client/pocket-locales.js', readFileSync(new URL('../client/pocket-locales.js', import.meta.url), 'utf8')],
    ['../lib/tunnel.mjs', readFileSync(new URL('../lib/tunnel.mjs', import.meta.url), 'utf8')],
  ];
  for (const [label, source] of sources) {
    assert.match(source, /startQuickTunnel|QUICK_TUNNEL_URL_RE|modeQuick|modeNamed|switchTunnelMode|quickRunningHint/, label);
  }
  // 移动端分包不带设置页，但必须带上 fork 的「会话头显示全部视图页签」补丁。
  const mobileBundle = readFileSync(new URL('../client/client.mobile.js', import.meta.url), 'utf8');
  assert.match(mobileBundle, /660px/, 'client.mobile.js 应包含页签行 5 档宽度补丁');
});
