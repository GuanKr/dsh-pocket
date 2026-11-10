// 抽屉导航（镜像层，dsh-web-mobile 移植）：判定逻辑耦合在 DOM effects 里（upstream/
// 零手改，不拆纯函数），所以这里对可纯测的部分（layout-mode.mjs）做真单测，其余
// 断言结构不变量：抽屉 frame 样式、桌面隐藏闸、布局门控属性、抽屉状态订阅。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const {
  LAYOUT_STORAGE_KEY,
  resolveLayout,
  persistLayoutFromUrl,
  readStoredLayout,
} = await import('../client/mobile/layout-mode.mjs');

const apply = readFileSync(new URL('../client/mobile/mobile-apply.tsx', import.meta.url), 'utf8');
const layoutCss = readFileSync(new URL('../client/mobile/upstream/styles/layout.css.ts', import.meta.url), 'utf8');
const bundle = readFileSync(new URL('../client/client.js', import.meta.url), 'utf8');
const debug = readFileSync(new URL('../client/mobile/upstream/debug.ts', import.meta.url), 'utf8');
const chipTouch = readFileSync(new URL('../client/mobile/upstream/effects/subagent-chip-touch.ts', import.meta.url), 'utf8');

test('席位面板不得叠位移（2026-10-12 真机实测：translateX(-50%) 把面板甩出视口左侧 152px）', () => {
  // 2026-10-15 rebase 对账：本地原补丁只加一条 transform:none——清掉旧配方
  // left:50%+translateX(-50%) 里的杂散位移，那正是甩出视口左侧 152px 的病因。
  // 上游已把这一族整体重写并严格覆盖本地修法：根节点 position:static 脱出包含块，
  // 面板改为卡片锚定居中；left:0/right:0 必须 !important 才压得过插件的行内 left。
  const rule = layoutCss.match(/\[data-seat-root\] > \[data-seat-panel\]\s*\{[\s\S]*?\n\s*\}/)?.[0];
  assert.ok(rule, '必须存在 [data-seat-panel] 的规则');
  const body = rule.replace(/\/\*[\s\S]*?\*\//g, ''); // 剥掉块注释再断言，否则命中注释正文
  assert.match(body, /transform:\s*none\s*(?:!\s*important\s*)?;/, '面板必须显式 transform:none（允许 !important）');
  assert.ok(!/translateX/.test(body),
    '不得再叠 translateX：席位根实测 w:0 h:0，translateX(-50%) 会变成无补偿纯左移（根.x 122 + 行内 left -106 - 168 = -152）');
  assert.ok(!/left:\s*50%/.test(body),
    '不得再写 left:50%：已被卡片锚定的 left:0 取代，旧配方在插件行内 left 下是死声明');
  assert.match(body, /left:\s*0\s*!important/,
    '卡片锚定必须用 !important 压过插件行内 left（实测行内 left:-106px）');
  assert.match(body, /margin-left:\s*auto/,
    '卡片锚定居中靠 auto margin，且不依赖被撑开的 [data-seat-root]（实测根 w:0 h:0）');
  // 承重项：根节点必须 position:static 脱出包含块，面板才锚得到卡片 padding box。
  // 本条原先缺失——变异测试（删掉全部 position: static !important）契约仍 6/6 全绿，
  // 而少了它面板会重新锚到实测 w:0 h:0 的根上，正是原症状的根因。
  const rootRule = (layoutCss.match(/\[data-seat-root\]\s*\{[^}]*\}/g) ?? [])
    .find((r) => r.includes('position: static !important'));
  assert.ok(rootRule, '[data-seat-root] 必须有 position: static !important —— 否则绝对定位的面板锚到 0×0 的根上');
  // 产物侧同样钉死，防止只改源码忘了重建
  assert.ok(/\[data-seat-panel\][^{]*\{[^}]*transform:\s*none/.test(bundle), '产物必须含清位移规则');
});

test('layout-mode：URL 参数 > localStorage > auto 的优先级（issue #74）', () => {
  assert.equal(resolveLayout({ urlValue: 'desktop', stored: 'mobile', narrowMatch: true }), 'desktop');
  assert.equal(resolveLayout({ urlValue: '', stored: 'mobile', narrowMatch: true }), 'mobile');
  // 从未选择过的设备按 auto：窄屏走 mobile 适配，宽屏走原生桌面 UI
  assert.equal(resolveLayout({ urlValue: '', stored: null, narrowMatch: true }), 'mobile');
  assert.equal(resolveLayout({ urlValue: '', stored: null, narrowMatch: false }), 'desktop');
  // 非法 URL 值不生效、不清已有存储
  assert.equal(resolveLayout({ urlValue: 'banana', stored: 'mobile', narrowMatch: false }), 'mobile');
  assert.equal(resolveLayout({ urlValue: 'banana', stored: null, narrowMatch: false }), 'desktop');
});

test('layout-mode：persistLayoutFromUrl 只固化合法显式值，存储键稳定', () => {
  assert.equal(LAYOUT_STORAGE_KEY, 'dsh-pocket.layout', '设置页恢复入口与 mobileApply 必须读写同一键');
  // Node 无 localStorage：注入桩让真实读写路径可测（模块自身对 undefined 已有守卫）
  const backing = new Map();
  globalThis.localStorage = {
    getItem: (k) => (backing.has(k) ? backing.get(k) : null),
    setItem: (k, v) => backing.set(k, String(v)),
    removeItem: (k) => backing.delete(k),
  };
  try {
    assert.equal(persistLayoutFromUrl('desktop'), 'desktop');
    assert.equal(persistLayoutFromUrl('mobile'), 'mobile');
    assert.equal(persistLayoutFromUrl(''), '', 'auto/空参数清除显式选择');
    // 非法值不生效也不清已有存储
    assert.equal(persistLayoutFromUrl('mobile'), 'mobile');
    assert.equal(persistLayoutFromUrl('banana'), 'mobile');
    // 无 ?dsh-layout= 参数（null）→ 不写不改，直接读回已存布局
    assert.equal(persistLayoutFromUrl(null), 'mobile');
  } finally {
    delete globalThis.localStorage;
  }
});

test('layout-mode：无 localStorage 环境（Node/沙箱）安全降级为空串', () => {
  assert.equal(readStoredLayout(), '', '无 storage 返回空（模块必须自守卫）');
});

test('mobile-apply：desktop 布局整段早退（不加样式、不挂 slots、不跑 effects）', () => {
  assert.ok(apply.includes("layout === 'desktop'") && apply.includes('return'), 'desktop 模式必须整段不挂');
  assert.ok(apply.includes("document.body?.setAttribute('data-dsh-pocket-layout', layout)"), '必须先写布局门控属性');
});

test('抽屉 frame 样式 + 桌面隐藏闸在产物中（宽屏/鼠标设备不出现移动控件）', () => {
  assert.ok(bundle.includes('[data-mobile-nav="frame"'), '抽屉 frame 样式存在');
  assert.ok(
    bundle.includes('@media (min-width: 1024px), (pointer: fine), (pointer: none)'),
    '桌面隐藏闸存在（toggle/files/fab/backdrop 在 ≥1024px 或非触控指针下 display:none）',
  );
  assert.ok(bundle.includes('data-sidebar-collapsed'), '抽屉状态订阅 data-sidebar-collapsed 存在（a11y 与 chrome 状态）');
});

test('debug beacon：只有显式 ?beacon=<url> 才启动，?mobile-nav-debug 不再回环 POST（LNA 提示）', () => {
  assert.ok(debug.includes("const beacon = params.get('beacon')"), '必须只读取显式 beacon 参数');
  assert.ok(!/params\.get\('beacon'\)\s*\|\|/.test(debug), '不得回退到默认 URL');
  assert.ok(!debug.includes('127.0.0.1:3199'), '源码不得再含默认回环地址');
  assert.match(
    debug,
    /beacon === null \|\| beacon === ''\s*\?\s*0\s*:\s*setInterval\(/,
    'beacon 定时器必须条件启动（null/空值都不启动）',
  );
  assert.ok(debug.includes('clearInterval(beaconTimer)'), '条件定时器仍必须清理');
  assert.ok(!bundle.includes('127.0.0.1:3199'), 'bundle 不得含默认回环地址（防止旧产物）');
  assert.ok(bundle.includes('mobile-nav-debug'), '徽章本身必须保留');
});

test('subagent chip touch：打开路径在 ArrowDown 后补 synthetic click，再登记 click swallow', () => {
  const start = chipTouch.indexOf('const onPointerUp');
  const end = chipTouch.indexOf('const onClick', start);
  assert.ok(start > 0 && end > start, '必须能定位 onPointerUp 主体');
  const body = chipTouch.slice(start, end);
  const key = body.indexOf("key: open ? 'Escape' : 'ArrowDown'");
  const click = body.indexOf('trigger.click()');
  const arm = body.indexOf('toggledTrigger = trigger');
  assert.ok(key > 0, 'ArrowDown/Escape 键盘路径必须保留');
  assert.ok(click > key, 'synthetic click 必须在 dispatch ArrowDown 之后（React 已 flush open 态）');
  assert.ok(arm > click, '登记 swallow 必须在 synthetic click 之后（否则会被本 shim 吞）');
  assert.ok(body.indexOf('toggledTrigger = null') < click, 'synthetic click 前必须清掉旧的 swallow target');
  assert.ok(body.includes('if (!open) trigger.click()'), '只有打开路径补 click；Escape 关闭路径不得点击');
  assert.ok(chipTouch.includes('SWALLOWED_TYPES'), '现有 hover swallow 必须保留');
  for (const type of ['mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'pointerout', 'pointerleave']) {
    assert.ok(chipTouch.includes(`'${type}'`), `吞名单必须包含 ${type}（上游 #283 的 pointer 通道）`);
  }
  assert.match(
    chipTouch,
    /for \(const type of SWALLOWED_TYPES\)[\s\S]*?addEventListener\(type, swallowSyntheticHover, true\)/,
    '吞名单必须真的注册到 document 的 capture 监听（不能只留数组）',
  );
  assert.ok(chipTouch.includes("document.addEventListener('click', onClick, true)"), '真实 tap click 的 capture 吞噬必须保留');
  assert.match(
    bundle,
    /key:\w+\?"Escape":"ArrowDown"[\s\S]{0,160}\|\|\w+\.click\(\)/,
    'bundle 必须包含 ArrowDown 之后的开路径 synthetic click（防止只改源码忘了重建产物；压缩器变量名不稳定，不钉具体标识符）',
  );
});

test('subagent chip touch（fake DOM）：synthetic click 到达原生 onClick 置 pin，真实 tap click 被吞', async () => {
  const { build } = await import('esbuild');
  const { fileURLToPath } = await import('node:url');
  const built = await build({
    entryPoints: [fileURLToPath(new URL('../client/mobile/upstream/effects/subagent-chip-touch.ts', import.meta.url))],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  const moduleUrl = `data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`;

  const capture = new Map();
  const bubble = new Map();
  const push = (map, type, fn) => map.set(type, [...(map.get(type) ?? []), fn]);
  const pull = (map, type, fn) => map.set(type, (map.get(type) ?? []).filter((it) => it !== fn));
  const documentStub = {
    addEventListener(type, fn, useCapture) {
      push(useCapture ? capture : bubble, type, fn);
    },
    removeEventListener(type, fn, useCapture) {
      pull(useCapture ? capture : bubble, type, fn);
    },
    dispatch(type, target, extra = {}) {
      const event = {
        type,
        target,
        propagationStopped: false,
        immediateStopped: false,
        stopPropagation() { this.propagationStopped = true; },
        stopImmediatePropagation() { this.propagationStopped = true; this.immediateStopped = true; },
        ...extra,
      };
      for (const fn of capture.get(type) ?? []) {
        fn(event);
        if (event.immediateStopped) break;
      }
      if (!event.propagationStopped) for (const fn of bubble.get(type) ?? []) fn(event);
      return event;
    },
  };

  class FakeElement {
    constructor({ chip = false, hover = false } = {}) {
      this.chip = chip;
      this.hover = hover;
      this.expanded = 'false';
      this.pinned = false;
      this.clicks = 0;
      this.keys = [];
    }
    closest(selector) {
      if (selector.includes('aria-haspopup="tree"')) return this.chip ? this : null;
      if (selector.includes('ZKlsPq_root')) return this.hover ? this : null;
      return null;
    }
    getAttribute(name) {
      return name === 'aria-expanded' ? this.expanded : null;
    }
    dispatchEvent(event) {
      this.keys.push(event.key);
      if (event.key === 'ArrowDown') this.expanded = 'true';
      if (event.key === 'Escape') this.expanded = 'false';
      return true;
    }
    click() {
      this.clicks += 1;
      return documentStub.dispatch('click', this);
    }
  }
  class FakeKeyboardEvent {
    constructor(type, init = {}) {
      this.type = type;
      this.key = init.key;
      this.bubbles = init.bubbles;
      this.cancelable = init.cancelable;
    }
  }

  const saved = {
    window: globalThis.window,
    document: globalThis.document,
    Element: globalThis.Element,
    PointerEvent: globalThis.PointerEvent,
    KeyboardEvent: globalThis.KeyboardEvent,
  };
  let cleanup;
  try {
    globalThis.window = { matchMedia: () => ({ matches: true, addEventListener() {}, removeEventListener() {} }) };
    globalThis.document = documentStub;
    globalThis.Element = FakeElement;
    globalThis.PointerEvent = class PointerEvent {};
    globalThis.KeyboardEvent = FakeKeyboardEvent;
    const mod = await import(moduleUrl);
    mod.installSubagentChipTouch({ effect: (fn) => { cleanup = fn(); } });

    // 宿主 CatalogDropdown 的 native onClick：开着时置 pin，关着时打开。
    const trigger = new FakeElement({ chip: true });
    documentStub.addEventListener('click', (event) => {
      if (event.target !== trigger) return;
      if (trigger.expanded === 'true') trigger.pinned = true;
      else trigger.expanded = 'true';
    });

    // 一次 tap：pointerup 打开 + synthetic click 置 pin。
    documentStub.dispatch('pointerup', trigger, { pointerType: 'touch' });
    assert.deepEqual(trigger.keys, ['ArrowDown'], '打开仍走 ArrowDown 键盘路径');
    assert.equal(trigger.expanded, 'true');
    assert.equal(trigger.clicks, 1, '打开路径必须补一次 synthetic click');
    assert.equal(trigger.pinned, true, 'synthetic click 必须到达宿主 native onClick 并置 pin');

    // tap 的真实 click：必须被 shim 吞掉，不得二次 toggle。
    const realTapClick = documentStub.dispatch('click', trigger);
    assert.equal(realTapClick.propagationStopped, true, '真实 tap 的 click 必须被 shim 吞掉');
    assert.equal(trigger.expanded, 'true', '吞掉后不能被 native onClick 再 toggle');
    assert.equal(trigger.pinned, true);

    // 关闭路径（Escape）：不得补 synthetic click，否则 native onClick 会把菜单重开。
    trigger.clicks = 0;
    documentStub.dispatch('pointerup', trigger, { pointerType: 'touch' });
    assert.deepEqual(trigger.keys, ['ArrowDown', 'Escape']);
    assert.equal(trigger.expanded, 'false', 'Escape 必须关闭');
    assert.equal(trigger.clicks, 0, '关闭路径不得补 synthetic click');
    const closeTapClick = documentStub.dispatch('click', trigger);
    assert.equal(closeTapClick.propagationStopped, true, '关闭路径真实 click 仍须被吞');
    assert.equal(trigger.expanded, 'false');

    // 旧宿主：没有 native onClick。synthetic click 是 no-op，ArrowDown 仍打开。
    const legacyTrigger = new FakeElement({ chip: true });
    documentStub.dispatch('pointerup', legacyTrigger, { pointerType: 'touch' });
    assert.deepEqual(legacyTrigger.keys, ['ArrowDown']);
    assert.equal(legacyTrigger.clicks, 1, '旧宿主也会发一次 synthetic click（无人接收即 no-op）');
    assert.equal(legacyTrigger.expanded, 'true', '旧宿主仍靠 ArrowDown 打开');

    // hover swallow 未删除：触摸窗口内的可信合成 hover 仍被吞，非可信事件放行。
    const hoverTarget = new FakeElement({ hover: true });
    assert.equal(documentStub.dispatch('mouseleave', hoverTarget, { isTrusted: false }).immediateStopped, false);
    assert.equal(documentStub.dispatch('mouseleave', hoverTarget, { isTrusted: true }).immediateStopped, true);
  } finally {
    cleanup?.();
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  }
});
