# dsh-pocket v4.0 移动端适配架构说明

自 **v4.0.0** 起，`client/mobile/` 已内化为本仓库的一等 TypeScript / TSX 源码，独立演进（不再依赖 `vendor/dsh-web-mobile` 快照、`patches/` 补丁队列与 `upstream:*` 同步脚本；轻量视图与使用探针亦已退役）。原衍生自 [dsh-web-mobile](https://github.com/mexiaosqwq/dsh-web-mobile) 的部分完整保留 MIT 许可证声明（见 [LICENSE.dsh-web-mobile](./LICENSE.dsh-web-mobile)）。

## 目录结构

```text
client/
  index.tsx                      ← 主入口（SettingsPage + 桌面零开销门控 + 按需异步加载 client.mobile.js）
  mobile-chunk.ts                ← 移动端分包入口（导出 mobileApply -> client/client.mobile.js）
  mobile/
    LICENSE.dsh-web-mobile       ← MIT 归属声明（必须保留）
    PORTING.md                   ← 本说明文档
    mobile-apply.tsx             ← 移动端编排器（布局判定 / auto 折叠屏动态门控 / upstream + pocket 装配）
    layout-mode.mjs              ← ?dsh-layout=desktop|mobile|auto 与 localStorage 持久化判定
    settling-watchdog.mjs        ← settling 卡死恢复与链路存活状态机（纯函数可单测）
    fileGuard.ts                 ← 文件预览抽屉兼容导出入口
    anchors.ts                   ← 宿主 CSS Modules [class*="..."] 锚点自动台账（勿手改）
    session-list-refresh.mjs     ← 首屏快照缓存成功后调用 ctx.sessions.refresh()（fork 本地）
    pocket/
      extra-styles.css.ts        ← 横屏刘海安全区、键盘座位抬升、settling 兜底、文件预览抽屉样式
      prefs-sync.ts              ← 单次 pocket.status 启动同步 4 项手机偏好 + CustomEvent 实时监听
      zoom-and-dialog.ts         ← iOS 条件捏合缩放锁（>1x 永远放行还原）+ 模态弹窗焦点约束
      link-and-settling.ts       ← settling 看门狗 + /__dsh-pocket/ping 零 I/O 探活与状态胶囊
      viewport-and-chrome.ts     ← --dshp-kb 键盘高度、iOS standalone 视口守卫、首次引导、无轮询回到底部胶囊
      file-preview-sheet.ts      ← 移动端文件链接底部代码预览抽屉（接入 panel-stack.ts 与 Android 返回键）
    upstream/                    ← 内化维护的移动壳层核心（抽屉手势、协调器、焦点域、面板栈与布局样式）
```

## 双分包按需加载（`client.js` + `client.mobile.js`）

`npm run build`（`node client/build.mjs`）产出两个模块包：

1. **`client/client.js`**：仅包含设置页（`SettingsPage`）、词典、协议常量与轻量布局门控，并通过 `meta().stylesheets` 向 DSH `0.2.2-rc.2+` 声明 `client/settings/styles.css`（旧版宿主自动走 `<style id="dshp-settings-css">` 回退）。纯桌面精细指针环境（`>= 1024px` 且非 `pointer: coarse`）启动时**零开销**，完全不下载或执行移动端适配代码。
2. **`client/client.mobile.js`**：包含完整的移动端壳层与 `pocket/` 增强模块，在窄屏、触屏设备（含 iPad 横屏与展开态折叠屏）、`?dsh-layout=mobile` 或窗口缩窄跨过断点时经 `require.async('./client.mobile.js')` 按需加载。

## Fork 本地补丁（同步上游时必须保留）

除上游 v4 的移动壳层外，本 fork 还叠了三个与手机体验直接相关的补丁。它们不属于上游设计，合并 `origin/main` 时不要当成冲突噪音删掉。

### 1. 会话头显示全部插件视图页签

宿主按 `row.clientWidth` 计算 `visibleViewLimit = max(1, floor((row.clientWidth - 48) / 120))`，真机 390×844 只渲染 2 个页签。`pocket/extra-styles.css.ts` 用纯 CSS：

- 给 `[data-slot="conversation.session.header"] > div:has(> [data-conversation-tabs])` 设 `min-width: 660px`（5×120+48=648，留 12px 余量），让宿主测量宽度落到 5 档；
- 给 tablist 设 `max-width: calc(100vw - 66px)`、`flex-wrap: nowrap`、`overflow-x: auto`，收回可视宽度并横向滚动；
- 给 `header:has([data-conversation-tabs])` 设 `overflow: hidden`，`@supports (overflow: clip)` 时改 `overflow-x: clip; overflow-y: visible`，避免整页横向滚动。

为什么必须改 row 的 `min-width` 而不是给 tablist 写 `flex`：上游 `layout.css` 的 `[role="tablist"] { flex: 1 1 auto !important }` 特异性更高，会把 `flex` 覆盖压掉。契约测试在 `test/mobile-header-tabs.test.js`。

### 2. 首屏会话列表快照缓存

手机每次打开会全量拉 `session/list`。服务端 `lib/pocket-boot-cache.mjs` 注入 IndexedDB 快照脚本，代理对主列表请求先返回上次快照，后台带 `x-dsh-pocket-no-slim-cache` 重拉；成功后会派发事件。`session-list-refresh.mjs` 监听该事件并调用 `ctx.sessions.refresh()` 增量合并，避免直接替换整个列表导致滚动位置/选中态丢失。

- 安装点：`client/index.tsx` 的 `ctx.effect`（只在有 `ctx.sessions` 时启用）。
- 服务端 scope：`lib/proxy.mjs` 的 `cacheScopeFor(cookieHeader, sessionKey, originClass)`，按会话 + 入口分级隔离。
- 回归：`test/pocket-boot-cache.test.js`、`test/session-list-refresh.test.js`、`test/session-list-slim.test.js`。

### 3. Quick Tunnel 的设置页入口

移动端本身不直接开隧道，但设置页 UI 在 `client/settings/ConnectionHubCard.tsx` / `use-settings.ts` / `client/pocket-locales.js`，与 `lib/service.mjs` 的 Supervisor 共用同一套 Quick/Named 模式语义。详见根目录 `AGENTS.md` 第六节。

### 4. 真机验证提醒

CSS 契约测试只证明字符串还在，不证明渲染结果。改会话头/键盘/抽屉样式后，必须在**真机媒体条件**下验证：桌面浏览器 UA 下 `(max-width: 1023px) and (pointer: coarse)` 整块不生效，容易误判为「已经修好」。推荐用手机远程调试或 Playwright 设备仿真 + 真机各看一遍。

## 宿主升级与锚点台账维护

手机层样式通过 `[class*="..."]` 子串锚定宿主 CSS Modules 类名，所有锚点集中登记在 `client/mobile/anchors.ts`：

```bash
npm run anchors:dump                  # 从本机 DSH Desktop (app.asar) 抽取真实类名快照
npm run anchors:gen                   # 根据 client/ 源码重算 client/mobile/anchors.ts
node scripts/gen-anchors.mjs --check  # 校验 anchors.ts 是否与源码完全一致
npm run anchors:report                # 输出 legacy / external 锚点与源码落点报告
```

## 常用验证命令

```bash
npm run typecheck             # TypeScript 全量类型检查 (tsc --noEmit)
npm run build                 # 构建 client/client.js 与 client/client.mobile.js
node client/repro-activate.mjs # 验证桌面零加载门控与移动端分包激活冒烟
npm test                      # 运行单元与集成测试套件
```
