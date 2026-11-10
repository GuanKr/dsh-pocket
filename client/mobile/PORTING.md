# dsh-pocket 移动端移植层（dsh-web-mobile 同步机制）

pocket 的移动端适配移植自 [dsh-web-mobile](https://github.com/mexiaosqwq/dsh-web-mobile)（MIT，LICENSE.dsh-web-mobile）。
本目录的结构让「上游更新 → 同步进 pocket」成为一条命令的事。

## 目录结构

```
client/mobile/
  upstream/            ← dsh-web-mobile src/client/** 原样镜像（勿手改！）
  mobile-apply.tsx     ← pocket 适配器：布局门控 → 调 upstream apply → pocket 附加层
  fileGuard.ts         ← pocket 专属：issue #17 文件链接守卫 + 「复制」按钮
  layout-mode.mjs      ← pocket 专属：issue #74 ?dsh-layout= 强制布局
  LICENSE.dsh-web-mobile
  PORTING.md           ← 本文件
```

**原则：`upstream/` 里零手改。** 所有 pocket 特有逻辑都住在适配器和 pocket 专属文件里。
上游的一切（样式、手势、reconciler、slots 组件）都从 upstream/ 原样打包。

## 同步步骤（上游发新版后）

> 路径一律用 `$env:DSH_HOME`（Windows 下即 `%USERPROFILE%\.dsh`）表达，不写死用户名。
> ⚠️ `sync-dsh-web-mobile.mjs` 与 `detached-restart.cjs` **不在本仓库里**（`git ls-files`
> 无此文件），是维护者机器上的外部脚本。换机器前先把它们找回来或重写，否则这套流程
> 不可复现。

```powershell
node $env:DSH_HOME\dsh-pocket\sync-dsh-web-mobile.mjs          # 跟 origin/main
node $env:DSH_HOME\dsh-pocket\sync-dsh-web-mobile.mjs v2.4.0   # 或指定 tag
```

**注意（2026-11-03）：sync 脚本硬编码落点 `POCKET='C:/dsh/dsh-pocket-pure'`（pure 树）。
维护中的工作副本是 `D:/dsh work/dsh-pocket-fix`——脚本跑完后要把 pure 的新 `upstream/`
复制进 fix 树再重打补丁（本次同步即此流程，下述 2026-11-03 基线）。**

脚本会：fetch → 镜像 src/client → **镜像期变换（见下）** → esbuild 重建 client.js →
node --check。产物 `client/client.js` 由 esbuild 打包 upstream/ + 适配器 + fileGuard
为一个 `window.__ModuleLoader__.load` 包装的 CJS bundle（react 与
`@deepseek-ai/dsh-client-ui-primitives` 保持 external）。

**镜像期变换（sync 脚本 step 2.5，自动施加，无需手工）**——v3.1.0 起上游 NS 家族
改为 `dshWebMobileNav` 前缀，vendored 副本注册同名人会与独立安装的 dsh-web-mobile
插件撞车（上游 locales.ts 注释：register 重名 throw 且整条插件 fiber 死亡）：
1. `dshWebMobileNav` → `pocketMobileNav`（全字符串，含 `.attachments` 子 NS 与
   `…FileShare` 变体；对历史 `'mobileNav'` 字面量同改，`dataset.mobileNav`/`data-mobile-nav`
   是 data 属性**不在其列**）；
2. `[data-mobile-nav="stats"]` 选择器 → `body:not([data-pocket-stats="off"]) [data-mobile-nav="stats"]`
   （让位机制：其它插件设 `document.body.dataset.pocketStats='off'` 即可整组回收
   stats 条，纯 CSS、无 JS 拦截；幂等：已前缀的选择器不会二次加前缀）。
   变换后脚本断言镜像目录零 `dshWebMobileNav` 残留——**上游新增未跟踪文件**（如
   v3.1.0 的 file-share-locale.ts）git grep 搜不到，断言必须走文件系统遍历。

构建依赖 esbuild：vendored 于 `$env:DSH_HOME\dsh-pocket\vendor\node_modules\`
（esbuild@0.28.1 + @esbuild/win32-x64），sync 脚本自动 junction 进包内 node_modules。
`dsh plugin update dsh-pocket` 重装包后 junction 会丢——重跑 sync 脚本即可恢复。
（只想重建、不做上游同步时，直接在本仓库 `npm install && npm run build:client` 即可。）

**同步后必做：**
1. 重启 dsh web（`node $env:DSH_HOME\dsh-pocket\detached-restart.cjs`，注意会断当前会话）。
   combo URL 的 rev 启动时重分配，无缓存问题。
2. WebKit（JSC/同 iPhone 引擎）回归：登录 PIN → 开历史会话（对话渲染）→ 抽屉开合 → 左缘右滑。
3. **对表 inject 硬依赖**：upstream/index.tsx 的 `export const inject` 若增删服务名，
   `client/index.jsx` 的适配器 inject 数组必须同步改成它的超集（v3.1.0 起 upstream
   新增 `'sessions'`，漏声明 → 宿主给 `ctx.sessions` 传 undefined → 激活即抛
   "1 entry did not activate"，2026-10-14 实测翻车一次）。upstream 动态依赖
   （`ctx.inject([...], cb)` 懒加载，如 inputTriggers/remote.workspaceFiles）不进
   静态表，宿主 0.2.0-rc.1 原生支持。
4. **激活冒烟**：`node client\repro-activate.mjs`（桩环境直跑 bundle 的 apply()，
   应打印 `apply() completed` + 49 effects + locale NS 清单；NS 重名/漏 inject
   一律当场炸）。比「重启后拿手机试」快得多。
5. **重打下方「upstream/ 内的 pocket 手工补丁」清单**——sync 会整目录覆盖，丢了会静默回归。

## upstream/ 内的 pocket 手工补丁（sync 覆盖后必须重打）

「upstream/ 零手改」有例外：下列修复必须落在镜像文件内部（适配器层够不着
组件闭包/reconciler 回调/slot 组件），每次 `sync-dsh-web-mobile.mjs` 会把它们
整目录冲掉。按序号逐个施加，施加完用 `git diff client/mobile/upstream` 复核。

**2026-11-03 对账基线：上游 main @2cf9061（v3.2.2 之后、#254/#257/#258 合入）。**
15 条补丁全部重打完成（3 条已被上游吸收，见下；#15 是宿主 0.2.2 兼容，2026-11-04）。2026-11-05 同步 origin 3.0.10 后又补 #16（该批审查修复，见文末）。本轮上游要点：
- 新效果 ×5：composer-clearance（#245 横屏键盘挤压输入框）、question-fullscreen
  （提问卡手动全屏回答）、image-lightbox-zoom（灯箱双指缩放只缩图片）、
  drawer-quick-settings（抽屉一键设置齿轮）+ tablet-quick-settings（平板档单独武装）；
  effects 总数 42 → 47。
- #254 死锚修复：宿主 0.2.1 哈希换代使 layout.css 86 处/misc.css 18 处失效，上游改用
  后缀锚（`[class*="_suffix"]`）与 `header:has([class*="_headerLeading"])`。
- document-scroll-lock（新文件）：JS 把 document 钉回 scrollY=0（宿主 caret helper 的
  window.scrollBy 把整个壳顶飞，`overflow:hidden` 拦不住、`position:fixed` 炸绘制）。
- 键盘视口外壳满高（a5b867e）：frame 高度改 `--dsha-mobile-visible-vh`，拒绝文档级 scroll。
- inject 名单不变（仍是 5 服务），repro-activate 冒烟需给 window 桩补 `scrollBy`/`scrollX`。

**2026-11-05 同步 origin 3.0.10（吸收上游 v3.2.3 / #260）**：镜像新增
`platform/visible-band.ts`；`question-fullscreen.ts`（seat/card 缓存 + visible-band 重测 +
整卡滚动）、`session-focus-guard.ts`（常驻 observer 只盯 panel-exit 属性、childList 观察
窗口化）、`viewport-meta.ts`（可见带停稳两帧后发布并派发 `dsh-mobile-visible-band`）、
`styles/layout.css.ts`（28 条 `Mbwy4a_*` 死锚改 `[data-question-key]` 后缀锚 +
`question-card-single-scroll` @patch）随 origin 合入。本地 #15 宿主 0.2.2 抽屉补丁与上游
改动不在同一区段，15 条补丁仍全部在册；本地 composer-keyboard 契约测试已同步为「观察器
窗口化」的新形状（常驻 attributes-only + 窗口内 childList）。审查另发现并修复两处上游
3.0.10 问题（question-frame 根节点复合锚、panel-exit 观察器补 subtree），登记为 #16；
审查还加固了构建期注释剥离（字符串/url 感知扫描器 + 夹具/bundle 直测）并把 `scripts/`
纳入 npm 包。`npm test` = 391 项（387 pass / 4 skip）。

**2026-11-10 同步 origin 3.0.12（3.0.11 + 3.0.12，宿主 0.2.2-rc.1）**：origin 新增
两个修复提交（b5f7b79、6a468ac），相对上次同步点 2b56c46 共 16 个文件。吸收要点：
- **整页空白（3.0.11）**：宿主 0.2.2-rc.1 给 frame 子元素显式 grid 放置（会话列 1/2、
  右栏 1/3、整宽 bottomRow），移动壳把宽度留在第 1 轨而侧栏已绝对定位 → 会话列 0px。
  `layout.css.ts` 模板改回 `minmax(0,1fr) 0 0`，新增
  `> :has([data-conversation-region])`（会话页）与 `[class*="_centerCol"]`（插件/设置等
  嵌套视图，后代锚够得着 display:contents 包装）两条语义钉位；侧栏锚点统一
  `[class*="_sidebarCol"]`。**本地 #15 的 `0 minmax(0,1fr) 0` + center 钉 track 2 方案
  同步退役**（见 #15 的 2026-11-10 注），仅保留 mask 隐藏与 visibility 覆盖两条 pocket 事实。
- **谱系 chip 触摸（上游 v3.3.5 #283）**：`subagent-chip-touch.ts` 吞名单补
  `pointerout`/`pointerleave`。本地 #19 的 synthetic click 置 pin 继续保留，两层互补
  （见 #19 的 2026-11-10 注）。
- **侧栏手势（v3.3.5 #275）**：`sidebar-swipe.ts` 起手不再要求左右 45% 边带，改轴锁方向
  判据；`armedOpen` 分支加 `stillOpening`，修「滑开又收回」。本地 #4 的 willChange /
  起手守卫 / findDrawer 锚点原样保留。
- **顶栏页签（v3.3.5 #276 + 2026-11-09 真机）**：`misc.css.ts` 恢复「更多视图」⋯
  （`viewsMoreAnchor` flex:0 0 auto）；`layout.css.ts` 页签负 margin 归零 + gap 6px、
  tablist 改 `flex:1 1 auto`/`min-width:0` 给 ⋯ 让位；页首失效规则（
  `section[data-plugin-panel] > [class*="_pageHead"]`）按上游 #274 删除。本地
  `POCKET_EXTRA_CSS` 的页签外边距归零保留（上游同向），间距以 layout.css 的 6px 为准。
- **插件元数据（v3.3.5 #279）**：`assets/icon.png` + `scripts/make-icon.py` +
  `locale/{zh,en}.json`；package.json 增 icon / exports / files。本地 files 的
  `scripts` 与 engines.dsh `^0.2.2-rc.1` 保留。
- **链路看门狗（3.0.12）**：`mobile-apply.tsx` 新增前台连续 12s 判 down 主动
  `connection.reconnect()`（退避 6/12/24/60s、切前台立即评估）；本地观察器精确触发批
  （`mutation-relevance.mjs`）保留。
测试：`npm test` = 446 项（441 pass / 5 skip）。新增上游 `mobile-frame-grid` 4 项、
`upstream-v335-port` 6 项；本地 `mobile-drawer-host` 已重写为「新 grid 契约 + 旧方案
不得回流」。**真机媒体条件下仍需复验**（390×844 / pointer:coarse）：会话页、插件页、
抽屉开合、滑动、页签与谱系 chip。

**哈希重锚（pocket 侧对宿主 0.2.1-rc.5 的额外对账）**：上游新效果里仍有 4 个精确哈希
选择器锚在 rc.2 的 class map（`Mbwy4a_*`），rc.5 已换代为 `wnLwla_*`（后缀名不变）。
`effects/question-fullscreen.ts` 的四个 SELECTOR 常量已改后缀锚（`[class*="_headerActions"]`
等；CARD_FRAME 用 `[class*="_frame"]`，已核验 conversation 包无 `_frame` 类、user-questions
包内 Nksazq_frame（PlanReviewPanel）与 wnLwla_frame 同形同 padding，误命中无行为差异）。
`composer-clearance.ts` 的 `wSkVaW_header` 只在注释里，选择器本体已是 `header:has(...)`
结构锚，rc.5 免改。styles 两文件的全部 wSkVaW/Mbwy4a 均在注释里，无死规则。

**3 条已被上游吸收（免打）**：
- #9 base.css 三处 hover 包 `@media (hover: hover)` —— 上游现为 4 处（多了
  downloads/quick-settings 两个新按钮）。
- #8③ preview-full-toggle 的 hover 包裹 —— 上游 compat.css 已自带。
- #12 reasoning-defaults 退避 —— 该文件上游 v3.2.0 已退休（旧记录，本轮再次确认无需打）。

**15 条补丁 → 重打落点（2026-11-03 实录 + 2026-11-04 宿主 0.2.2 兼容；#16 见文末 2026-11-05 审查修复）**：
- #1 `effects/overlay-backdrop-fab.ts` — frame-null 分支清理 timer/backdrop/FAB（原样重打）。
- #2 `effects/session-menu.ts` — ①capture contextmenu + captureRow 共用；②removedMenu
  清 anchor。上游本轮把 onDocumentClick 重构为内联箭头函数，补丁改挂在同构的 captureRow 上。
- #3 `debug.ts` — paint() rAF 合并（schedulePaint）+ dispose 清 raf。上游新增了
  textContent 自反馈守卫，补丁保留其原语义，只把 paint() 调用点换成 schedulePaint()。
- #4 `effects/sidebar-swipe.ts` — ①armOpenFollow 加 `willChange='transform'`（本版上游
  arm 序列重排，落点在 transform pin 之后、content-visibility 之前）；②起手守卫
  composerSeat/composer-card/dock 三选择器（落在 findHorizontalScroller 判定之后）。
- #5 `effects/file-viewer-compat.ts` — wasActive/lastFrame memo + dispose 清缓存。⚠ 补丁
  引入的 `active` 变量必须先于 memo 判断计算（本轮冒烟抓到漏行）。
- #6 `components/MobileNavToggle.tsx` — aria-expanded 订阅（data-sidebar-collapsed +
  attributeFilter + 纯文本批跳过 + rAF 合并）。上游该组件本轮重写（48 行），补丁整体移植。
- #7 `styles/layout.css.ts` — ①html/body `text-size-adjust: 100%`；②scrollBody
  `overscroll-behavior: contain`；③座位/root `padding-bottom: 2px`；④座位钉底
  `margin-top: auto`（`[data-phase="active"] [data-conversation-scroll] > [data-composer-seat]`）。
  ①②③④的插入点：html,body 第一块 / scrollBody 块 / z-index:30 顶栏规则之后、
  composer-tight 块之前（新上游把钉底等旧规则整段删了，需整块移植）。
- #8 `styles/compat.css.ts` — ①opPanel `z-index: 60`；②cardShots
  `overscroll-behavior-x: contain`（③已被上游吸收）。
- #10 dvh 双行回退 — compat 4 处（explorer sheet、preview sheet、preview 全屏、模式菜单）
  + layout 3 处（team-action 面板、_panel 族 -96px、-200px）。`--dsh-web-mobile-vh`
  变量式两处上游自带回退语义免打。
- #13 每-flush 查询缓存批 — ①`effects/stats-line.ts` mark() 的锚缓存（cachedAnchor +
  dispose 清空；上游 mark() 重构为 viewportHandler 注册后的快路径，补丁挂同一处）；
  ②`effects/panel-exit.ts` panelRowActiveEl 模块级缓存；③`effects/overlay-backdrop-fab.ts`
  heroActiveEl 缓存 + dispose 清空；④`effects/aionui-compat.ts` colCache 两列缓存 +
  dispose 清空。
- #14 `effects/session-menu.ts` — body 观察者 chat-flow 整批早退（与 #2 同文件，一并打）。
- #15 宿主 0.2.2 抽屉 DOM 兼容（2026-11-04）—— 0.2.2 在 frame 首位插入
  `drawerMask[data-sidebar-mask]`，centerCol 改为显式 `grid-area:1/2`：
  ①`styles/layout.css.ts` grid 模板改 `0 minmax(0,1fr) 0`，并显式把
  `> [class*="centerCol"]` 钉到 2/1（否则旧代际自动落位会进 0px 抽屉轨）；
  ②同文件抽屉规则由 `> :first-child` 全改 `> [class*="sidebarCol"]`，补
  `visibility:visible`（0.2.2 关闭态用 visibility 隐藏），并 `display:none`
  宿主 mask；③`styles/misc.css.ts` 四处 `> :first-child` 同步换锚；
  ④`effects/sidebar-swipe.ts` 的 findDrawer 与 `effects/drawer-close.ts` 的
  drawerRoot 改 `:scope > [class*="sidebarCol"]`（旧写法拿到的是 mask，手势
  与点遮罩关闭都作用在 mask 上）；⑤`mobile-apply.tsx` 刘海 padding 选择器
  同步换锚。防回归：`test/mobile-drawer-host.test.js`；真机媒体条件下复验
  （390×844 / pointer:coarse）主页面、抽屉开合、滑动手势与点遮罩关闭。
  **2026-11-10 更新**：①的 grid 部分已被上游 3.0.11 的语义锚方案取代并退役
  （模板 `minmax(0,1fr) 0 0` + `> :has([data-conversation-region])` /
  `[class*="_centerCol"]` 钉 track 1），侧栏锚点 CSS 侧统一为上游客名后缀
  `_sidebarCol`；②的 mask `display:none` 与 `visibility:visible` 仍是本仓事实；
  ③④⑤的 sidebarCol 锚点继续有效。新契约：`test/mobile-frame-grid.test.js`
  （上游）+ 重写后的 `test/mobile-drawer-host.test.js`（本地不变量 + 旧方案禁回流）。
- #16 2026-11-05 同步 3.0.10 审查修复（origin 3.0.10 上游代码自带，非 sync 覆盖产物）——
  ①`styles/layout.css.ts` 两条 `_frame` 规则由后代锚
  `[data-mobile-nav="frame"] [data-question-key] [class*="_frame"]` 改为复合锚
  `[data-mobile-nav="frame"] [data-question-key][class*="_frame"]`：宿主
  0.2.2-rc.1 的 QuestionComposer 根节点**同一个元素**同时带 `data-question-key` 与
  `class="Mbwy4a_frame"`（宿主 `dsh-client-ui-user-questions/lib/client.js:1041-1044`），
  后代选择器不命中自身，`--dsha-mobile-question-band` 永不写入、展开按钮只换图标；
  两条都要改（手机档 padding + 全屏带变量）。
  ②`effects/session-focus-guard.ts` 常驻 `markerObserver` 补 `subtree: true`：
  `data-mobile-panel-exit` 设在 frame 后代上，只观察 documentElement 自身会让
  「属性兜底开窗」永不触发（同步事件 `dsh-mobile-panel-exit` 主路径仍在）。
  防回归：`test/upstream-v323-port.test.js`（复合锚 + 计数）与
  `test/composer-keyboard.test.js`（observer 配置）。

- #17 会话删除菜单改用宿主扩展面（2026-11-07；适配器层 pocket 文件 + 1 处 upstream 镜像补丁）——
  上游 `effects/session-menu.ts` 的 576 行 DOM 注入（克隆 menuitem、标签签名、fiber 取 id）
  不再被引用，文件原样留在镜像里等 sync 覆盖（未改）；删除入口改由
  `client/mobile/session-menu-slot.tsx` 注册，纯策略（touch/displayTitle/archived 真值表）
  在 `client/mobile/session-menu-policy.mjs`。
  **1 处 upstream 镜像补丁（已登记，sync 后必须重打）**：`client/mobile/upstream/index.tsx`
  删除 `installSessionMenuDelete` 的 import 与调用（连同两行注释，diff 共 5 行删除）。
  漏打则 sync 恢复旧效果并再次注册 DOM 注入，它会与 structured 删除项并存，手机菜单
  出现重复删除入口。旧 `effects/session-menu.ts` 仍未改未引用。
  **最低宿主：DSH 0.2.2-rc.1**（`package.json` 的 `engines.dsh` = `^0.2.2-rc.1`；
  `client/index.jsx` 的 inject 增补 `contextMenus`）。只保留 structured 一条路径：
  `ctx.contextMenus.register({ target:'session', order:700 })`；宿主内置 Archive 为
  order 600 且 `separatorBefore+afterContent`，700 落在它之后。动作
  `danger:true, separatorBefore:true, afterContent:true`，archived 通过
  `ctx.get('workspaces')?.list.getSnapshot().archivedSessionIds` 判定（兼容 Set/array；
  服务缺失时按未知处理，不隐藏）。
  缺少 `ctx.contextMenus` 时激活直接抛明确错误（提示需要 DSH >= 0.2.2-rc.1）；
  不再做运行时能力探测，也不再回退 `sidebar.workspaces.session.menu.item` legacy slot。
  确认框、`/api/mobile-nav.session.delete`、请求失败后的列表校验、epoch、当前会话 clear、
  列表 refresh、当前会话删后收抽屉原样保留。防回归：`test/session-menu-slot.test.js`
  （策略真值表 + structured-only 源码/产物契约 + legacy slot/DOM 标记缺席）。
  真机菜单样式/顺序未在真机媒体条件下验证。

- #18 `debug.ts` 调试 beacon 改为显式 `?beacon=<url>` 才启动（2026-11-08；Android Chrome
  142+ Local Network Access 提示）——旧实现 `params.get('beacon') || 'http://127.0.0.1:3199/diag'`
  在只带 `?mobile-nav-debug` 时每 2s POST 回环地址，Android Chrome 把回环请求视为访问本机
  服务并弹 LNA 授权。改为 `const beacon = params.get('beacon')`，仅当非 null 且非空才
  `setInterval`；`?mobile-nav-debug` 只保留徽章与错误捕获，不再发任何请求。
  防回归：`test/mobile-nav.test.js`（无 loopback 默认值 + 条件定时器源码契约；bundle
  不再含 `127.0.0.1:3199`）。

- #19 `effects/subagent-chip-touch.ts` 触摸打开后补发 synthetic click 置 pin（2026-11-08；
  真机：右上角「N 个子智能体」chip tap 后菜单约 1s 自动收起）——pointerup 仍用 ArrowDown
  走宿主键盘路径打开，但随后 capture 吞掉真实 tap click，宿主 native onClick 没跑，
  pinnedRef 仍为 false；宿主 CatalogDropdown 的 onPointerLeave(120ms) 把菜单收起。修法：
  ArrowDown dispatch 返回后（React 已 flush open 态）、`toggledTrigger` 赋值前，先清
  `toggledTrigger = null` 再 `trigger.click()`：synthetic click 不被本 shim 吞，宿主的
  native onClick 在 open 态只置 pinned；随后照旧登记并吞真实 tap click。Escape（关闭）
  路径不补 click——否则 native onClick 会把刚关的菜单重新打开。旧宿主无 onClick 时
  click 为 no-op，ArrowDown 仍打开；hover swallow 原样保留。
  防回归：`test/mobile-nav.test.js`（顺序契约 ArrowDown→click→arm + 关闭路径不 click +
  fake DOM 行为：synthetic click 到达 native、真实 click 被吞）。
  **2026-11-10 补记**：上游 v3.3.5 #283 已在同一文件把 `pointerout`/`pointerleave` 也
  纳入吞名单（宿主 0.2.2-rc.1 的关闭定时器挂在 `onPointerLeave`）。本地 synthetic click
  保留为第二层兜底：上游堵事件通道，本地在宿主 native onClick 上置 `pinnedRef`；宿主
  换代只改事件通道时仍有保险。两层共存无重复 toggle（synthetic click 在 open 态只置 pin）。
  bundle 断言已改为不钉压缩器变量名。

**历史对账基线：v3.2.0 (473a78b)（已被 2026-11-03 的 main @2cf9061 取代，见上一节）。**
当时相对 v3.1.0 的 14 条补丁：#12
`effects/reasoning-defaults.ts` 随上游 v3.2.0 退休整份删除、补丁作废；#13 的
stats-line 部分已按上游新 `locateRing` 代码重放；其余 12 条原样重打。v3.2.0
还吸收了本仓此前的两个真机修复点（viewport `interactive-widget=resizes-content`、
swipe `if (!tracking) return`），并新增 `effects/drawer-session-log.ts`（抽屉品牌行
图标，替代旧 `sidebar.footer.action` 胶囊）——本仓 POCKET_EXTRA_CSS 里对应的
`[data-mobile-nav="session-log"]` 触控高度规则已删除。

**历史（2026-10-14 对账基线 v3.1.0 (ab3a85b)）：** v3.0.3 清单 13 条的去向：#1 脏键豁免
（上游 reconciler 拆分——adapter 过滤 [data-chat-flow] 内全部记录 + core 的
characterData 脏键取代）、#4③ dispose 清注入（上游 injected Set）、#5 gesture-guard
清扫（上游 consumed 改 WeakMap，detached 节点天然可回收）**已被上游吸收**；NS 改名
与 stats 让位升级为脚本镜像期变换（见「同步步骤」节）。存活 11 条重编号如下
（⚠ 2026-10-14 审查更正：#2「frame 缓存 isConnected 检查」v3.1.0 上游**没有**吸收
——upstream/effects/phone-chrome.ts 上游仍是裸 `frame = findFrame()`，isConnected
短路是我们镜像里的本地补丁，回归存活清单，勿再误记）：

1. `effects/overlay-backdrop-fab.ts` — frame 缺失分支：清 backdropRemoveTimer、
   backdrop/FAB 引用后 early return（挂起的 stale 引用会让 frame 恢复后永不重挂）。
2. `effects/session-menu.ts` — ① capture 阶段 contextmenu 也更新 anchor（captureRow
   共用，长按/右键开菜单）；② 菜单卸载且再无会话菜单时 anchor 清空（removedMenu
   检测，防程序化开菜单命中过期 anchor）。③ dispose 清注入项上游已做（injected Set）。
3. `debug.ts` — observer 回调里的 `paint()` 改 rAF 合并（schedulePaint + dispose
   取消）；`?mobile-nav-debug=1` 下流式每批强制 reflow 的豁免。
4. `effects/sidebar-swipe.ts` — ① follow 合成层：armOpenFollow 设
   `style.willChange='transform'`，releaseFollowStyles 与 finishPendingCommit 两个
   内联出口同步 removeProperty（漏清理=抽屉常驻占一个合成层）；② 起手守卫：目标在
   `_composerSeat`/`[data-composer-card]`/`_dock` 内直接 false（输入区起手不开抽屉）。
5. `effects/file-viewer-compat.ts` — 备忘上次 panel 存在性 + frame 引用，同值同帧
   直接 return；dispose 清缓存。
6. `components/MobileNavToggle.tsx` — 抽屉开关 a11y：`useState`+`useEffect` 订阅
   `data-sidebar-collapsed`（documentElement 级 MutationObserver + attributeFilter，
   口径同 phone-chrome drawerOpen()），渲染 `aria-expanded`，开/关态 aria-label/title
   在 `t('open')`/`t('close')` 间切换。观察者回调必须：纯文本 childList 批次跳过 +
   其余 rAF 合并——attributeFilter 不挡 childList，流式每 token 都会进回调，裸跑
   readOpen = 每帧两次全文档 querySelector。（图标兜底已上游化：core/icon-compat.ts。）
7. `styles/layout.css.ts` — `html,body` 加 `-webkit-text-size-adjust/text-size-adjust:
   100%`（iOS 竖屏防文字自动放大）；`[class*="_scrollBody"]` 加
   `overscroll-behavior: contain`；composer 座底部安全区
   `padding-bottom: 2px !important`（`_composerSeat` 三选择器组）+ 输入卡外层
   root `:has(> [class*="_card"])` 底垫同收 2px。注意：v3.1.0 起 frame 自身
   已垫 `env(safe-area-inset-bottom)`（#193），座位不得再叠 inset——旧值
   `calc(5px + env(...))` 是 v3.0.3 时代 frame 不垫底部的补偿，照叠会把
   inset 计两遍（哈希代际变化时静默 no-op）。
8. `styles/compat.css.ts` — opPanel 补 `z-index: 60 !important`；cardShots 横滚容器补
   `overscroll-behavior-x: contain !important`；preview-full-toggle 的 :hover 包入
   `@media (hover: hover)`。
9. `styles/base.css.ts` — 三处 :hover（toggle/files、session-log、fab）包入
   `@media (hover: hover)`（:active 拆出保留），触屏点后不再粘滞灰底。
10. dvh 全量补 vh 回退双行（vh 行在前、dvh 行在后；iOS<15.4 无 dvh 引擎整条丢弃 dvh
    声明）：`compat.css.ts` explorer sheet（height/max-height）、preview sheet
    （height/max-height）、preview 全屏（height）、agent-preset 菜单（max-height）；
    `layout.css.ts` header `_menu`（max-height）、`_panel` 族（max-height calc-96px）、
    team-action 面板（max-height calc-200px）。
 11. `effects/phone-chrome.ts` — frame 引用缓存加 isConnected 短路：
     if (frame === null || !frame.isConnected) frame = findFrame()`。宿主 SPA 换页/
     重挂会把旧 frame 从文档摘除，裸缓存会让后续轮询一直对着游离节点打标。上游
     v3.1.0 仍是裸缓存（audit 2026-10-14 复核），勿信「已吸收」旧说。

2026-10-15 性能批新增 12–14（流式每-flush 固定税 + 轮询退避；#12 已于 v3.2.0 作废）：

12. ~~`effects/reasoning-defaults.ts`~~（**已作废**：v3.2.0 上游退休该文件） — 固定 10s describe 轮询改自调度退避：10s→60s→
    300s 封顶，describe 回合成功（ok=true）步进、失败（超时/拒绝/无 remote/上轮
    未完）回 10s。settings/document-updated 订阅已即时 fill，稳态每 10s 一次全量
    settings describe RPC 属重复劳动。fill 加可选 onDone(ok) 回调上报结果；2s
    retry 与事件路径不动。找点：`setInterval(fill, 10_000)` 处 + fill 尾部
    finally（onDone 调用）。
13. 每-flush 查询缓存批（四处，模式同 #11 phone-chrome frame 缓存 / installed-list
    resolveRoot 的 isConnected 短路；凡命中属性可能在保持连接的节点间移动的选择器
    （aria-current、data-phase、自有标记），缓存命中一律加 matches() 复验；缺席
    （null）不缓存负结果、照旧查询——负结果无法安全失效）：
    - `effects/stats-line.ts` — mark() 每趟的 `[data-mobile-nav="stats"]` 锚查询，
      闭包 cachedAnchor，dispose 清空；
    - `effects/panel-exit.ts` — panelOwnsMainArea() 的
      `[class*="panelRow"][aria-current="page"]`，模块级缓存（aria-current 随面板
      选中换宿主，matches 复验兜住）；
    - `effects/overlay-backdrop-fab.ts` — heroPhase() 的 `[data-phase="active"]`
      （ensure 每趟最多调两次），闭包缓存 + dispose 清空；注意别覆盖 #1 的
      frame-null 清理补丁；
    - `effects/aionui-compat.ts` — sheet-rise-replay ensure 的两列
      `[data-aionui-explorer-col]`/`[data-aionui-preview-col]`，闭包 colCache +
      dispose 清空。
14. `effects/session-menu.ts` — body 全树 MutationObserver 补 chat-flow 整批早退
    （照抄 installed-list 的过滤形态）：整批 records 全在 `[data-chat-flow]` 内
    直接 return，不跑 scheduleInject 也不跑 removedMenu 判定——会话菜单是 body 级
    portal，正文内 mutation 不可能含菜单开合。此前它是唯一缺这层过滤的观察者，
    流式期间每条记录都白跑一次 closest('[role="menu"]')。
15. ~~`effects/composer-keyboard-guard.ts` 的本地补丁~~ —— **2026-10-15 整条退役**，
     该文件现与上游逐字节一致（upstream/ 零足迹）。来龙去脉留着，因为退役理由不是
     「重复」而是**「更粗、会误伤」**：

     **当时的问题**：宿主 `dsh-client-ui-conversation` 在 `useEffect(..., [sessionId])`
     里调 `focusDraftEditor`，手机上点会话名 ⇒ sessionId 变 ⇒ 对 contenteditable 编程
     focus ⇒ 输入法弹起盖住半屏（issue #140）。基线当时没有上游那条解法，本仓补了一条。

     **上游已有正解**：v3.1.0 起 `effects/session-focus-guard.ts` 针对同一症状，策略更准
     ——由快照观测会话 id 变更触发（而非「任何编辑面点按开窗」的启发式）、800ms 有限
     窗口、MutationObserver 补装重挂载的编辑面、pointerdown 早关窗。上游还把
     `SHADOW_MARKER` 导出给本守卫共用（one marker, one own-property recipe），
     两条守卫本就设计成互通的。

     **退役的实测理由（两条，Chromium 390×844 + 触摸仿真可复现）**：
     ① *无差别吞焦*：本地那条的 focusin 兜底只看「意图窗口 + editorFocused」，从不看
        「守卫窗口是否开着」，于是无 pointerdown 的合法程序化 `focus()` 也被 blur——
        宿主的 shell.focus() 与 Lexical 内部的 rootElement.focus({preventScroll:true})
        都在这条路上；
     ② *B2「长按粘贴被吞」换路径复活*：长按卡片空白 → 引擎触摸校正约 500ms 后聚焦编辑面
        → markIntent 已因「点按不在编辑面」作废意图窗口 → focusin 命中「无意图 + 本无
        焦点」当场 blur。上游 2026-10-04 的 B2 修复只挡 onPointerDown 那条影子窗口，
        挡不住这个**另一个**监听器。

     **教训**：往 upstream/ 镜像里加**长期常驻**的全局拦截层之前，先确认上游是否已有
     更窄的解法——窗口化的守卫（只在会话切换时开窗）永远优于常驻启发式（按点按开窗）。
     契约测试已改锚 session-focus-guard.ts 的关键属性（窗口有限性、windowOpen 门控、
     早关窗、重挂载补装、marker 共享），见 `test/composer-keyboard.test.js`。
16. `styles/layout.css.ts` — **`[data-seat-panel]` 定位配方（上游已整体重写，严格覆盖
     本地修法，本地不再单独打补丁）**。本地原补丁只加一条 `transform: none`——旧配方
     `left:50%; right:auto; transform:translateX(-50%)` 里那条 translateX 就是手机端
     模型菜单甩出视口左侧 152px 的病因，详见下方「已知陷阱」一节。
     2026-10-15 rebase 对账：上游配方已把这一族整体重写——根节点改
     `position:static` 脱出包含块，面板改为卡片锚定居中（`left:0/right:0 !important`
     + `margin-left/right:auto !important` + `max-width:min(100%,420px)`），
     `transform: none !important` 压掉杂散位移（`left:0` 必须是 `!important` 才
     压得过插件的行内 left），并另加三条视口溢出守卫（矮屏 700px / 键盘弹起竖屏 /
     横屏改底部抽屉）。本地实测结论（`[data-seat-root]` 实测 `w:0 h:0`，卡片锚定
     不依赖根被撑开）已并入上游规则的注释台账，两边不冲突。
     **sync 覆盖后若上游配方再变，必须重新对账**（不是「重打」——本地已经不打补丁了，
     没有重打对象）：先跑 `test/mobile-nav.test.js` 的契约，它已钉死面板
     `transform:none`、面板 `left:0 !important`、居中 `margin auto`、根节点
     `position:static` 四项（变异测试确认：改回旧配方、或把根的 position:static 改成
     relative，都会立刻变红）；再按下方「已知陷阱」一节在真机媒体条件下实测——
     CSS 字符串断言只能证明那段文字还在，证明不了渲染结果。

### 已知陷阱：不要用 JS 重锚 `[data-seat-panel]`（2026-10-11 踩过，已回滚）

composer 的模型菜单有**两套**，极易混为一谈：

| | 官方菜单 | 席位面板 |
| --- | --- | --- |
| 出处 | 宿主 `dsh-client-ui-model-selection` | **第三方插件 `@hytime/dsh-thinking-effort`** |
| 类名 | `_7KE1Ra_*`（`menu` / `root` / `trigger` …） | `_3_LLuW_*`（`panel` / `root` / `chip` …） |
| 钩子 | 无 `data-seat-*`，只有 `data-composer-card` 等 4 个 | `data-seat-root` / `data-seat-panel` / `data-seat-range` … |
| 定位 | `createPortal` 到 `<body>` + `position:fixed` | 席位根内 `position:absolute` + `bottom:calc(100% + 8px)` |

`data-seat-*` **不是宿主提供的**：宿主 `node_modules\@deepseek-ai` 全量 grep 命中 0。
曾把它误读成「宿主 0.2.1 的新代际」，整条推理跟着跑偏。

席位面板的**位置由第三方插件自己的行内 `left` 决定**（实测 `left:-106px`，落点
16..352，本身已经摆正）。**本目录的 CSS 不能对它加第二份定位意见**：

- ❌ `transform: translateX(-50%)` —— 2026-10-12 实测这就是**病因本身**。插件行内
  `left` 已经把面板摆正，`translateX(-50%)` 叠上去变成一次无补偿的纯左移；又因为同一
  条规则里 `left:50%` 被行内优先级盖掉（死声明）、而上一行的 `flex:1 1 auto` 根本没把
  `[data-seat-root]` 撑开（实测根 rect `w:0 h:0`），位移没有任何补偿。算式与实测逐字节
  吻合：`根.x(122) + 行内 left(-106) + (-168) = -152`。**已修为 `transform: none`。**
- ❌ 从 JS 写它的 `left`/`top` —— 曾按相反方向改过一轮，两路独立只读审查判定净损害、
  已连同重建产物一并回滚（完整理由见提交「席位面板不再叠 translateX」的正文）：写
  `left` 压不掉 `transform`；
  补 `top` 而不清 `bottom` 会因该面板 `height:auto` + `bottom` 锚定而过约束、高度被
  `bottom - top` 解出而**钉死**，模型列表一变高内容就溢出卡片。

这类「CSS 静默错位」的诊断判据，**必须在真机媒体条件下跑**——桌面 UA 下
`(max-width:1023px) and (pointer:coarse)` 整块不生效，什么都测不出来（本仓已因此
误判过两次）。手机 DevTools Console 直接执行；桌面侧可用 CDP
`Emulation.setEmulatedMedia({features:[{name:'pointer',value:'coarse'}]})` +
`Emulation.setDeviceMetricsOverride({width:390,height:844,mobile:true})` 模拟：

```js
const p = document.querySelector('[data-seat-panel]');
({ rect: p.getBoundingClientRect(), transform: getComputedStyle(p).transform,
   offsetParent: p.offsetParent?.getBoundingClientRect() })
// transform 出现 matrix(...) 且 rect.left < 0 → 无补偿左移，clear 掉它
```

### 宿主 / 插件升级对账（sync 拦不住的两类失效）

sync 只覆盖 `upstream/`。**宿主 DSH 升级、以及第三方插件换代造成的失效，它一个字都拦
不住**。先查清某个类名/钩子到底出自谁——宿主命中 0 就去 profile 的插件里找：

```powershell
# 出处核对（PowerShell；$env: 是 PowerShell 的写法）
Select-String -Path "$env:APPDATA\npm\node_modules\@deepseek-ai\dsh\node_modules\@deepseek-ai\*\*\lib\*.js" -Pattern 'data-seat-' -List
Select-String -Path "$env:USERPROFILE\.dsh\profiles\web\node_modules\*\*\lib\*.js" -Pattern '_3_LLuW' -List
```

**DOM 相关的对账不要写 `node -e`**——Node 里没有 `document`，会报
`ReferenceError: document is not defined`。那些必须在页面 DevTools Console 执行：

```js
document.querySelectorAll('[data-mobile-nav]').length    // frame 门控是否还在
document.querySelectorAll('[class*="_7KE1Ra_"]').length  // 官方模型菜单哈希是否已死
```

立规矩：写死哈希类名是本仓最大的复发面（`_7KE1Ra` → `_3_LLuW` 那次教训的另一半是
**它们根本不是同一家**）。优先用稳定钩子（`data-*` / `role` / `aria-*`），其次用
「运行时从一个稳定锚点反推哈希前缀」，实在没有才写死并登记进上面的补丁清单。

#### 判「选择器是否失效」的正确方法（2026-10-12 踩坑后立规）

**不要用「DOM 里 0 命中」判死。** 元素没渲染（抽屉关着、菜单没开、面板在别的 tab）
和选择器失效，在这一条测量里长得一模一样。本仓已经因此误判过两次：

- 第一次：`[data-mobile-nav]` 0 命中 → 误判「整层惰性」，实际是桌面 UA 下
  `MOBILE_QUERY` 为 false，整层本来就不该挂载；
- 第二次：`_viewport` / `_itemIcon` / `_itemLabel` 全 0 → 误判「长按删除菜单坏了」，
  实际只是会话菜单当时没打开。菜单打开后实测三项全命中、删除项照常注入。

**可靠做法：从样式表反推宿主「能产出」的类名池**，它覆盖未渲染的元素。在页面
DevTools Console 执行：

```js
const pool = new Set();
for (const sh of document.styleSheets) {
  let rules; try { rules = sh.cssRules; } catch { continue; }
  for (const r of rules) for (const m of (r.cssText || '').matchAll(/\.((?:_)?[A-Za-z][A-Za-z0-9_-]*)/g)) pool.add(m[1]);
}
[...pool].find(c => c.includes('_viewport'));   // 命中 = 宿主仍能产出该本地名
```

注意：子串命中只证明「宿主能产出」，不证明「命中的是你以为的那个组件」——例如
`_stat` 会匹配到 `_status_…`、`_dock` 会匹配到 `_dockScrim_…`。判定某个具体选择器是否
有效，仍需**先把目标元素渲染出来**再测。

**必做的自证**（四条全绿才算环境到位，否则测出来的任何结论都无效）：

```js
matchMedia('(pointer: coarse)').matches                      // true
matchMedia('(max-width: 1023px) and (pointer: coarse)').matches  // true
document.body.getAttribute('data-dsh-pocket-layout')         // 'mobile'
document.querySelectorAll('[data-mobile-nav]').length        // > 0
```

桌面侧用 CDP 模拟：`Emulation.setEmulatedMedia({features:[{name:'pointer',value:'coarse'}]})`
+ `setDeviceMetricsOverride({width:390,height:844,mobile:true})` + `setTouchEmulationEnabled`，
再访问 `?dsh-layout=mobile`。**只改 viewport 宽度没用**，`(pointer: coarse)` 不成立时
整层不挂载。

#### 0.2.1-alpha.2 全量审计结论（2026-10-12）

环境自证：四条全绿，`[data-mobile-nav]` 命中 4（`frame` / `drawer-actions` /
`session-log` / `fab`）。类名池 4016 条。

**承重墙全部存活**（抽样实测）：`_frame` `_sidebarCol` `_centerCol` `_card` `_row`
`_trailing` `_composerSeat` `_composerStack` `_panel`(11) `_root`(12) `_overlay`(2)
`_header`(4) `_menu` `_search` `_newSession`(3) `_logoRow` `_settingsArea`
`_headerActions` `_dock` `_overlayLayer` `_sessionRow`(7) `_projectRow`(6)
`_rowActions`(12) `_groupSection`(6) `_tabBar`(2) `_titleRow`，另有
`hHd-Xa_toggle` `iWlSmW_trigger` `wSkVaW_*` `ZKlsPq_*` `nL4_yW_moreButton`。
宿主同时存在三种命名法（`pI_x6G_frame` 前缀哈希、`_viewport_4ub78_19` 本地名在前、
`hHd-Xa_root`），本地名子串匹配对三者都成立——这正是本仓选择器策略的价值。

**失效 13 条，逐条判定后无需修**：

| 选择器 | 位置 | 判定 |
| --- | --- | --- |
| `_7KE1Ra_menu` / `_trigger` / `_chevron` / `_triggerLabel` | model-menu-anchor.ts | 已知失效；该模块的 JS 重锚方案已回滚，面板改由 seat 插件 + layout.css 规则定位 |
| `h8S2Va_root` / `_menu` | subagent-chip-touch.ts:58 | **JS，但在多代备选 union 里**，`ZKlsPq_root` / `ZKlsPq_menu` 分支存活，功能正常 |
| `ZuhsRW` | layout/misc.css 多处 | 用在 `:not(:has(…))` **排除**里；类不存在时 `:not` 恒真 = 规则按预期生效，**无害** |
| `_searchBox` / `_tabBtn` | compat.css.ts:524-529 | 作用域是 `[data-aionui-explorer-col]`，官方 DSH 无 explorer → **无关** |
| `usg_` / `_statsRow` | compat.css.ts:439-442 | 用量统计行，属官方未内置的组件 → **无关** |
| `_sprite` | compat.css.ts:572-579 | 浮球隐藏规则失效，值得真机扫一眼有没有杂散浮球 |
| `QsffPG_root` | layout.css.ts 多处 `:has()` | header 给后台任务 chip 让位的装饰性规则失效 → 影响观感，不影响功能 |

**`data-dsh-responsive-part` 确认已从宿主消失**（`responsive-part` / `sidebar-toggle`
一并 0 命中），但**这是设计好的降级**：`phone-chrome.ts:120` 的 `HOST_TOGGLE_SELECTOR`
找不到真实 toggle 时，`ensureDismissShadow()` 会移除影子、把 dismiss 归属交回本仓
自己的路径（导航观察器 + backdrop 捕获点击）。实测点会话行抽屉正确收起
（`data-sidebar-collapsed` 置位、`transform: translateX(-308px)`）。

**结论：0.2.1-alpha.2 上移动端层无功能性损坏**，只剩上表里几条无害/无关的死规则。

### 适配器层的宿主侧配套（不在 upstream/ 内，随适配器一起维护）

- `lib/delete-session.mjs` + `lib/index.js` 挂 `/api/mobile-nav.session.delete`（移植
  上游 v3.0.3 宿主侧 delete-session）：会话删除入口（`client/mobile/session-menu-slot.tsx`，
  已替换旧 upstream session-menu）fetch 此端点，官方宿主没有——不挂则手机端删除永远 404。
  sameOrigin 放宽为「Origin 与 Host 同主机名（端口忽略）或均为 loopback」
  （dsh-pocket 代理会改写 Host/Origin 为 loopback 权威后转发，宽式的直连 3080 调试也放行）。
- `mobile-apply.tsx` POCKET_EXTRA_CSS：rc.2 右上角双入口治理。原生 corner
  （`[data-conversation-header-corner]`，dsh-client-ui-sidebar-right 注入）与插件
  files 按钮叠位；上游 v3.0.3 的两条 corner 规则锚的旧结构/旧哈希（wSkVaW_→D_tfqW_）
  在 rc.2 全不命中。按 dsh-pocket 上游方案：`mobileRightbarEnabled=off` 藏 corner；
  默认 on 时 corner 36px seat + files 左移 right:44px 让位。
  **代际护栏**：off 态规则特意加 html 前缀提到 (0,4,1)——它赢的前提是上游旧结构
  corner 规则在当前宿主不命中；若未来宿主把 corner 移回 wrapper 末子节点且上游
  重锚出 `(0,5,x)` 的 `display:flex`，需同步提权本规则。每次 sync 后用
  `git grep -n 'headerCorner' upstream/styles/` 对账。
- `mobile-apply.tsx` POCKET_EXTRA_CSS：宿主 0.2.2 顶栏遮挡治理（2026-11-04 真机
  反馈：侧边栏开关点不到、对话/轨迹重叠、右侧子智能体 chip 被裁）。0.2.2 给
  `titleCluster` 加了 `mask-image`，而插件的 toggle（absolute left:8）与谱系 chip
  （absolute right:8）都在该簇的 `headerActions` 槽内、落点在簇盒之外；mask 会裁掉
  簇外子代（overflow 的包含块例外不适用于 mask）→ 移动档把 mask 归零。另页签按钮
  新增左右 -10px 外边距，与手机档 16px gap 叠加后实体盒重叠 4px → 只归零横向
  margin，保留 top:-10px 的纵向对齐。防回归：`test/mobile-header-host.test.js`；
  真机媒体条件下复验（390×844 / pointer:coarse）顶栏按钮命中、页签间距与 chip
  完整显示。

### 本 fork 的后端功能补丁（非移动端移植）：Quick Tunnel

origin/main 在 `8828e14`（v3.0.0）删除了随机域名 Quick Tunnel，只保留用户自配的固定域名。
本 fork 在 `3.0.2-local.1` 恢复它（**不需要 Cloudflare 账号**）：

- `settings.tunnelMode()` 默认 `quick`；显式存 `named` 才用固定域名。
- `service.startTunnel()` 按模式分派 `startQuickTunnel` / `startNamedTunnel`；quick 用代理端口，
  named 用已保存的 Token/域名。
- Quick 每次开启轮换公网 PIN（自定义 PIN 除外）；`tunnel-auto.json` 记录 `mode:'quick'`，
  DSH 重启后按上次模式恢复（Quick 换新地址，Named 需完整配置、地址不变）；手动关闭后不恢复。
- CLI `--public` 默认 quick；设置里存了 named 且配置完整才走固定域名。
- 设置页公网卡提供「随机域名（免账号）/ 固定域名」切换，quick 不显示配置表单。

同步 `origin/main` 时，冲突解完必须跑 `npm test`；若 origin 再次改隧道语义，
先读 `AGENTS.md` 的「本地功能补丁：Quick Tunnel」一节，不要把 quick 分支当噪音删掉。

## 移植历史

- pocket 原移植基线 ≈ 上游 **v1.0.0**（MobileNavToggle/MobileDrawerFooter 逐字相同）。
- **2026-09-06 同步到 main @75d2311（v2.3.0 + PR #47）**：补齐 v1.5.0→v2.3.0 五个版本——
  - v1.5.0/v2.0.0：哈希类选择器改子串匹配 + `:not` 守卫（CSS 稳定性）、phase 2-4 代码重组
  - v2.1.1：大 JSON 压缩（宿主侧，pocket 未采用，见下）、子代理弹卡、抽屉点会话收起、输入区钉位
  - v2.2.0：抽屉「收起但不打开」修复 (#32)、子代理芯片一闪即退、iOS 点搜索框强制放大修复（PR#35 字号≥16px）、刘海屏输入框下方露白
  - v2.3.0：左缘 45% 右滑手势 (#16/PR#37)、流式每帧开销优化（raf-scheduler）、抽屉屏外跳渲染、手势后点按无响应、Android 左缘滑触发返回（overscroll-behavior-x）、起指让位横滚容器、减弱动态效果禁动画、debug 徽章重接线（?mobile-nav-debug=1）、隐形热区改纯几何判定
- **2026-09-28 同步到 main @a094288（v3.0.3 + PR #137，跨 v2.4.1 共 293 提交）**：
  - v2.4.1：浮球拖拽让位手势、session-delete 触屏全宽武装
  - v3.0.0（0.1.6-alpha.2 适配大版本）：core/icon-compat（图标两代命名运行时取）、
    core/sessions-compat（a2 双代会话形状）、输入区常驻文件入口（ComposerFileButton，
    0.1.6 删回形针后放回工具行）、侧栏面板退出路径（panel-exit）、workspace/team/
    composer-plus 三 chip 开关、model-menu-anchor、shortcut-modal-keyboard-guard、
    drawer⇄files 共存契约、#104 stats-line 脱离 React 卸载路径
  - v3.0.1–v3.0.3（0.1.7-alpha.2→rc.2 适配线）：settings/market 弹层 rc.2 portal 迁移
    重锚（#105 CSS 替代 reparent）、session-delete 0.1.7 冷启动（归档行/磨砂弹窗/
    same-origin/1MiB/trash 阶段）、stats-line/git-chip 纯 CSS 锚定、快捷键弹层手机端
    五轮修复（#120–#128 后 #137 回滚 #129–#136 为 pre-loop 树）
  - 合并时 pocket 补做：宿主侧 delete-session 路由移植（手机删除 404 断链）、
    rc.2 右上角双入口治理（见上「适配器层的宿主侧配套」）、老清单 20 条补丁对账
    重打（8 条已被上游吸收、2 条随文件删除作废、13 条存活重编号）
- **2026-10-14 同步到 v3.1.0 @ab3a85b（基于上游 v3.0.6 b78babc 的基线重放版）**：
  - 上游要点：C08 stats-line TPS 宽度不刷新（characterData scope）、panel-exit
    try/finally、disposer 按 ownership 删除、@patch 注册门禁、reasoning-effort
    自动档位（compat 不支持不写 tier）、顶栏座位重做（后台任务点进标题行、
    subagent chip 钉右、标题省略+展开）、性能第一批（header-metrics 几何重绑拆分、
    installed-list 容器缓存、model-menu-anchor 每帧 rect 缓存、composer-file-picker
    先比后写）、断点收敛 767px、!important 941→922
  - 架构变化：reconciler 拆 `core/reconciler-core.ts`（DOM-free）+
    `effects/reconciler-adapter.ts`（唯一全树 observer，characterData:true，
    **过滤 [data-chat-flow] 内全部记录**）；getFrame/findFrame 迁至
    `platform/frame.ts`；NS 家族改 `dshWebMobileNav` 前缀（与 dsh-pocket 撞车的
    #162 由上游在上游侧同时解决：pocket 应注册 pocketMobileNav——本仓由 sync
    脚本镜像期变换保证）
  - pocket 侧配套：sync 脚本新增镜像期变换 + 残留断言（见「同步步骤」节）；
    13 条补丁对账重打（4 条被上游吸收、存活 10 条重编号）；gesture-guard 的
    WeakMap 化使清扫补丁作废；session-menu ③ 上游 injected Set 化
- **2026-10-19 同步到 v3.2.0 @473a78b**（三方合并：变换后 v3.1.0 → 本仓补丁 diff →
  cherry-pick 到变换后 v3.2.0；唯一冲突 `styles/base.css.ts` 的 hover 规则按补丁形态解）：
  - 上游要点：#226 viewport 补 `interactive-widget=resizes-content`（Android 键盘
    不再把整页 pan 上去）、#223 iOS 首个 preventDefault 的 touchmove 取消整笔滚动
    导致左右死区、#227 抽屉「导出会话日志」从 footer 胶囊迁到品牌行 28×28 图标
    （新增 `effects/drawer-session-log.ts`，删 `components/MobileDrawerFooter.tsx`
    引用；镜像里该组件文件上游仍保留但已无引用）、#229 壁纸插件把侧栏底色置
    transparent 的补回、#216 宿主 0.2.1 stats 双档锚 + `locateRing`、#217 后台任务
    chip 形状锚、#214/#221 第三方卡顿与 z-index、#218 退休 reasoning-defaults、
    #219 退休 model-capabilities 面板适配
  - pocket 侧配套：14 条补丁三方合并（#12 作废、13 条存活）；POCKET_EXTRA_CSS
    删除旧 `[data-mobile-nav="session-log"]` 触控高度规则；`client/repro-activate.mjs`
    的 DOM 桩补 `querySelector` 等形状（新任务会查 frame 品牌行）
- **2026-11-03 同步到 main @2cf9061**（v3.2.1 #234、v3.2.2 #246/#250/#253 与
  #254/#257/#258 全部纳入；14 条补丁重打实录见上方「重打落点」）：
  - 上游要点：灯箱双指缩放（只缩 img，core/image-zoom-core.ts）、提问卡手动全屏回答
    （core/question-fullscreen.ts + 键盘期回答框滚回可视）、composer-clearance
    （#245 横屏键盘挤压：座位被顶栏盖住时 `data-mobile-nav-composer-tight` 收 dock 行）、
    抽屉一键设置齿轮 + 平板档单任务武装（TABLET_TOUCH_QUERY）、document-scroll-lock
    （JS 钉 document 滚动）、#254 死锚批量修复（后缀锚 + header:has 结构锚）、
    sidebar-swipe 速度窗口物理化（60ms 斜率 0.45 px/ms + 350ms 冷却）、panel-exit
    Android 返回键逐层退（pushState 必须提前备，同任务发的会被 WebView 丢）、
    host 半区 compress.ts 改 libuv 线程池（pocket 不采用——代理层已流式压缩）、
    file-transfer.js（DSHA 下载桥，pocket 不采用）
  - pocket 侧配套：14 条补丁重打（#8③/#9/#12 已被上游吸收，实打 11 条）+ 哈希重锚
    （question-fullscreen 四个 SELECTOR 常量换后缀锚，宿主 rc.5 = wnLwla_）+
    `repro-activate.mjs` window 桩补 `scrollBy`/`scrollX`（document-scroll-lock 需要）；
    冒烟 47 effects 全注册、locale NS 6 族正常、289/0/2 全绿

## pocket 附加层（适配器 mobile-apply.tsx 负责，上游没有的）

1. **布局门控（issue #74）**：`?dsh-layout=` > localStorage > auto。desktop → 整段 mobile 不挂。
2. **explorer 可用性标记（issue #48）**：官方 DSH 无 dsh-web-ui/aionui 列；探测
   `[data-aionui-explorer-col]` 存在与否 → `data-mobile-nav-explorer="0|1"`，
   配 POCKET_EXTRA_CSS 隐藏死掉的「文件浏览」入口。
3. **fileGuard（issue #17）**：拦文件链接点击、注入「复制」按钮（走 pocket RPC fileRead）、
   隐藏「添加工作区」。依赖的 CSS 规则（copy-file 按钮样式、aria-label 隐藏）也搬进了
   POCKET_EXTRA_CSS（上游样式表没有这些）。

## 故意不移植的部分

- **src/index.ts + src/compress.ts（宿主侧响应压缩）**：pocket 的 lib/proxy.mjs 已在代理层
  做大 JSON/文本的 gzip/br 流式压缩（跳过 SSE），上游的 ServerResponse 补丁与之重复且可能
  双重压缩，不采用。
- **上游 MobileNavOverlay → 已被上游自己的 reconciler 任务取代**：v2.3.0 的
  overlay-backdrop-fab 任务（createOverlayTask）就是 backdrop + FAB 的实现，pocket 旧
  MobileNavOverlay.tsx + nav-targets.mjs 已退役删除。

## 镜像内旧宿主兼容分支（故意保留，不在本地清理）

`upstream/` 是零手改的整目录镜像、sync 会覆盖，本地删只会把上游文件改成分叉，
下次同步还得重新解冲突。两类条目要分开看，但当前都**故意保留**，等上游自己退休再清：

- **仍在使用的旧宿主兼容层**：`core/icon-compat.ts`（宿主图标组件形状）、
  `core/sessions-compat.ts`（会话服务跨代形状）、`core/layout-compat.ts`（面板选择器
  探测）与依赖它们的 `components/ComposerFileButton.tsx`。这些仍被其它镜像模块 import，
  删掉会直接编译失败或丢功能，**不是清理候选**。
- **真正的 orphan（pocket 补丁造成）**：`styles/misc.css.ts` 里已无生产者的
  `[data-mobile-nav="session-delete"]` 选择器；已不再被 `index.tsx` 引用的
  `effects/session-menu.ts`（structured 删除只走 `ctx.contextMenus`，见上方补丁台账
  #17）。它们当前没有行为，但删除等于改镜像，sync 后照样要重解冲突；收益小、成本高。

## 已知行为差异（相对 pocket v1.0.0 时代移植）

1. **断点三处统一为上游 MOBILE_QUERY**：`(max-width: 1023px) and (pointer: coarse)`——
   上游 JS 效果（phone-chrome MOBILE_QUERY）、上游样式主 gate（原有裸 `(max-width:768px)`
   宽度臂已按下方补丁清单收窄）、pocket 的 narrowMQ（mobile-apply.tsx，驱动 auto 判定 /
   fileGuard / explorer 探测 / zoom-lock）现在同口径。此前 pocket 只看宽度：桌面浏览器
   窄窗会误判成 mobile（fileGuard 拦文件链接弹「手机上无法打开」、隐藏「添加工作区」）。
   真机 iPhone/安卓不受影响。
2. **`?dsh-layout=mobile` 强制模式部分降级**：pocket 附加层（fileGuard、explorer 探测）仍会
   强制挂载（resolveLayout 走 narrow mock 恒真）；但上游的样式与效果按 MOBILE_QUERY 门控，
   在鼠标指针的桌面浏览器上不会强制出移动布局（旧移植可以）。真机上强制 mobile 不受影响
   （本来就是 coarse pointer）。`?dsh-layout=desktop`（主要用法：宽屏手机/平板强制电脑布局）
   不受影响。
