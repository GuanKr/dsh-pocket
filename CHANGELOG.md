## 4.0.1-local.1 (2026-11-18)

> 本 fork 同步上游 v4.0.1，并保留免账号 Quick Tunnel、首屏快照缓存、手机会话头全页签与独立 CLI。

### Sync & Merge

* **同步 `origin/main` 至 4.0.1：** 采用 squash-merge 吸收 v4 的扫码免密配对、持久设备凭证、Named Tunnel Supervisor、Worker 会话列表瘦身与双分包架构；本地 41 个提交中的等价修复（ICS 网卡排除、hostPid 孤儿清扫、PIN 原子写、代理代际隔离等）与上游 v4 实现逐项比对，保留实现更完整的一方。
* **冲突取舍：** v4 内置的会话删除菜单与宿主兼容逻辑取代本地 `session-menu-slot` / `mutation-relevance` 补丁，删除对应重复测试与资源；本地 `lib/tunnel.mjs` 的跨进程下载、原子发布与缓存功能探测优先于上游简化实现。
* **恢复 Quick Tunnel：** 在 v4 Supervisor 上重新接入随机域名模式（默认），设置页增加 Quick/Named 切换；Quick 每次开启/自愈轮换地址与 PIN，Named 保持固定域名。
* **保留本地增强：** 首屏会话列表快照缓存、手机会话头显示全部视图页签、独立 CLI（`bin/dsh-pocket.mjs`）、Windows 控制台窗口隐藏、cloudflared 缓存功能探测。
* **安全语义：** Quick 公网 PIN 标记为 `ephemeral`（不写入密码管理器），Named/自定义 PIN 为 `persistent`；自愈与重启恢复按上次模式进行。
* **合并审查加固：** 启动阶段切换隧道模式会先取消旧启动再按新配置重启；自动恢复跳过仍存活宿主实例的 marker；恢复出厂同步清除自动恢复标记；`?token=` 首访的快照 scope 与后续 cookie 对齐；Quick 不再显示 Named 专用端口告警；兼容旧隧道桩返回 URL 字符串。

### Tests & Docs

* 更新隧道/设置/认证/挂载测试以覆盖 Quick 默认、Named 兼容与自动恢复模式匹配；新增页签 CSS 契约与会话列表缓存旁路回归。
* README（中/英）、AGENTS.md、PORTING.md 补充 fork 安装方式与 Quick Tunnel 说明。

## [4.0.1](https://github.com/daha1216/dsh-pocket/compare/v4.0.0...v4.0.1) (2026-11-18)

> v4.0.0 全量发布后经多视角终局安全与双代际客户端深度审查完成的 6 项加固补丁。

### Security & Stability

* **auth (`lib/auth/device-store.mjs`):** 将 `generation` 代际计数器、`flushTimer`、`flushPromise` 与 `unlinked` 迁入文件级共享缓存，为同步/异步 `.bak` 容灾备份生成唯一文件名；同步撤销/签发设备立即递增值代并取消挂起异步刷盘，若异步写盘期间发生并发变更则在写完后自动按最新代际重刷落盘，彻底消除已撤销设备在异步写盘竞争下重启复活的隐患。
* **proxy (`lib/proxy/upgrade.mjs`):** WebSocket 升级握手同步拦截 `channel-mismatch` 跨通道设备 Cookie（直接返回 `401 Unauthorized`，杜绝局域网设备凭证在相同自定义密码配置下经 `authCheck` 回落透传公网隧道），并在转发上游路径前通过 `stripPairParam` 彻底剥离 `?pair=` 参数。
* **rpc (`lib/web-rpc.js`):** 将 `fileRead` 的 `fs.realpath`（含悬空符号链接 `readlink`）、敏感凭据路径检查与工作区根目录边界校验全部前移至 `fs.stat(real)` 之前，闭合工作区外符号链接的存在性/目录类型/超大体积探测侧信道；同时修正 `pin.setCustom` 清空自定义密码（`value: ''`）时准确返回 `custom: false`。

### Bug Fixes & Maintenance

* **settings-ui (`client/settings/use-settings.ts`, `client/settings/AdvancedSection.tsx`):** DSH `0.2.2-rc.2+` 已通过 `meta.stylesheets` 托管渲染样式时不再重复注入未清理的 `#dshp-settings-css` `<style>` 标签，并复用入口持有的兜底样式避免关闭/卸载泄漏；设置页脚「更新方法」链接由失效的 `#-怎么用` 修正为 `#-快速开始`。
* **mobile & loader (`client/mobile/mobile-apply.tsx`, `client/index.tsx`):** 移动端激活层补齐与入口门控一致的 `dsh-mobile-nav-layout` 旧配置兼容回退；`client/index.tsx` 对 `importMobileChunk` 拉取失败或缺失导出支持重置状态并重挂监听器重试，同时强化异步 Cordis 环境下 `safeEffect`、`inject` 与 `slots.inject` 的一次性清理防重入保护。
* **docs & hygiene (`CHANGELOG.md`, `.gitattributes`, `scripts/`):** 将 `CHANGELOG.md` 中 5 处失效相对路径 `./docs/security-audit-2026-10-27.md` 修复为 `v3.1.0` 永久 GitHub 归档链接；删除废弃图标脚本 `scripts/make-icon.py`，并在 `.gitattributes` 补齐 `client/mobile/*.{ts,tsx}` 的 `eol=lf` 约束。

## [4.0.0](https://github.com/daha1216/dsh-pocket/compare/v3.1.0...v4.0.0) (2026-11-18)

> 全面迈入独立演进的 v4.0 架构：一步扫码免密配对、跨重启持久设备凭证与单台实时断流吊销、Named Tunnel 守护自愈与环境预检、64 MiB Worker 异步会话瘦身、桌面零开销双分包，以及对齐 DSH 官方 R20/0.5px 设计系统的 TSX 设置页与移动端代码预览抽屉。

### ⚠ BREAKING CHANGES

* **收敛为单一宿主 UI 移动入口并退役过渡模块：** 移除手机端独立轻量视图（`/__dsh-pocket/lite` 及 `lib/lite/**`）与本地使用探针（`lib/probe.mjs`、`client/mobile/probe-core.mjs`、`scripts/probe-report.mjs` 及 `probe.*` RPC 端点），集中精力打磨宿主桌面界面的移动端深度适配体验。
* **退役上游快照与补丁队列机制：** 移除 `vendor/dsh-web-mobile`、`patches/` 与 `upstream:*` 构建期打补丁脚本；`client/mobile/**` 正式转为第一公民化的 TypeScript/TSX 源码自主维护（完整保留 `mexiaosqwq/dsh-web-mobile` MIT 版权归属声明于 `NOTICE.md` 与 `client/mobile/LICENSE.dsh-web-mobile`）。
* **DSH `0.2.2+` 双代宿主与客户端全面兼容：** 宿主侧同时支持 `webserver/entry-url` 同步事件令牌捕获与 `auth: 'required'` + `Peer` 路由准入，客户端同时支持 `window.__ModuleLoader__.load` 的 `meta.stylesheets` 样式托管与 `require.async` 懒加载分包，并完整保留对 DSH `0.2.0–0.2.1` 的向下兼容回退。

### Security & Authentication

* **扫码免输密一步直连（`?pair=<ticket>`）：** 本机设置页自动签发 90 秒有效期的 128-bit CSPRNG 一次性配对票据（到期前 10 秒自动平滑续期），手机相机扫码即完成配对并签发持久凭证，全程免输密码、免电脑二次点击确认，单次核销即焚。
* **跨重启持久登录与设备级独立管理（`lib/auth/device-store.mjs`）：** 扫码或备用密码登录均签发 1 年期 `HttpOnly` 设备凭证 Cookie（`dsh_pocket_device`），磁盘 `$DSH_HOME/dsh-pocket/devices.json` 仅持久化 `sha256` 密钥哈希并以 `crypto.timingSafeEqual` 恒定时间校验，配合持久化 `cookie-secret` 实现 `dsh web` 重启与升级后手机免重新登录。
* **严格通道隔离与活跃 WebSocket 即时吊销：** `局域网` 与 `公网` 配对票据及设备凭证严格单向隔离（局域网授权设备绝不可访问公网隧道）；升级握手追踪每台设备的实时 Socket，设置页点击单台「移除」或「全部移除」时立即调用 `socket.destroy()` 毫秒级切断连接；轮换备用密码时仅精准吊销该通道以密码登录的会话，保留扫码配对设备。
* **全链路敏感参数脱敏：** `?pair=` 与 `?token=` 在兑换后立即 `302` 剥离，并同步清洗转发 URL、`Referer` 请求头与访问日志。

### Availability & Diagnostics

* **Named Tunnel Supervisor 自动自愈与熔断：** `lib/service.mjs` 内置命名隧道守护器，`cloudflared` 意外退出时进入 `reconnecting` 状态并按 `[2s, 5s, 15s, 30s, 60s]`（±10% 抖动）指数退避自动重连；遇到 Token 鉴权错误或连续快速退出时触发熔断进入 `error` 状态，手动停止隧道立即取消待定重试。
* **主动环境预检（`lib/preflight.mjs`）：** 自动检测活跃的 Clash / Mihomo / sing-box / v2ray 等 TUN 虚拟网卡、Shell 代理环境变量及本地代理端口偏移，在设置页公网面板提前给出可操作的排障提示与本地目标服务地址一键复制。
* **零 I/O 鉴权心跳端点（`/__dsh-pocket/ping`）：** 在访问控制栅栏之后提供 `< 0.2ms` 的 `204 No Content` 探活响应，既消除移动端链路看门狗对重型 `pocket.status` RPC 的轮询开销，又能让被吊销设备第一时间感知 `401` 断权。

### Performance

* **64 MiB `worker_threads` 异步会话列表瘦身（`lib/proxy/slim-worker.mjs`）：** 将 `SESSION_LIST_SLIM_MAX` 从 16 MiB 提升至 64 MiB（覆盖 2,800+ 会话重度用户），并将解压、`JSON.parse`、字段裁剪与 Brotli/Gzip 重压缩全部卸载至带 `.unref()` 的复用 Worker 线程，彻底消除宿主事件循环阻塞。
* **`< 1ms` 瘦身缓存命中组装：** 缓存条目按 `"rpcId":` 切分为 `prefixBuf` + `suffixBuf` 并采用异步压缩，修复此前缓存命中仍同步重跑多 MB `JSON.stringify` + `brotliCompressSync` 导致的 CPU 尖峰。
* **无锁异步配置存储（`lib/settings.mjs`）：** 移除阻塞主线程的 `Atomics.wait` 自旋休眠，改为按 `DSH_HOME` 隔离的 `O(1)` 内存快照读取 + 后台串行原子落盘（`tmp` + `rename` + `.bak` 兜底）。
* **双分包桌面零开销懒加载（`client.js` + `client.mobile.js`）：** 纯桌面宽屏环境不加载移动端适配分包，仅在窄屏、触屏设备或窗口缩窄时按需动态拉取 `client.mobile.js`；移动端启动期将 3 次独立 `pocket.status` 合并为单次调用，并移除「回到底部」胶囊的 `1200ms` 轮询定时器。

### UI & UX

* **官方 DSH R20/0.5px 设计系统设置页重构（`client/settings/*.tsx`）：** 完全移除 `@deepseek-ai/dsh-client-ui-primitives` 运行时依赖，采用自有可访问原语与内联矢量图标重写为四大渐进披露分区（双通道连接中枢、已授权设备管理、手机端显示偏好、可折叠高级选项与维护），严格遵循 R8/R12/R16/R20/R28 圆角阶梯、`0.5px` 细描边、`corner-shape: round`、粗指针 `16px` 输入防缩放下限与独立叶子计时器 `<ElapsedTimer />`。
* **移动端工作区代码文件底部预览抽屉（`file-preview-sheet.ts`）：** 点击会话中的文件路径直接滑出带行号的代码预览面板（支持 128 KB 截断保护、全文一键复制、二进制识别，接入 `panel-stack.ts` 支持 `Escape` 与系统返回键关闭）。
* **折叠屏与 iPad `auto` 模式动态切换修复：** 修复 `auto` 模式下宽屏启动提前返回导致折叠/分屏后无法激活移动布局及平板快捷设置失效的问题。
* **现代化深浅色双语代理页面与插件商店资产：** 重写 `lib/proxy/pages.mjs`（自动跟随系统深色模式与 `Accept-Language`，右上角单按钮切换中英）；新增纯矢量 `assets/icon.svg`、`docs/preview.svg`（640×300 无文本纯图形）与 `docs/DETAIL*.md`。

## [3.1.0](https://github.com/daha1216/dsh-pocket/compare/v3.0.12...v3.1.0) (2026-11-17)

> 按终局评审做完 Phase 0 止血与 Phase 1 五项重构，并补上手机端轻量视图（路线 A）、使用探针与三处真机故障修复。

### Features

* **lite:** 手机端轻量视图 `GET /__dsh-pocket/lite`：由代理直出四个静态文件（index.html / app.css / app.js / manifest.webmanifest，进程内缓存按 mtime 失效），不加载宿主界面——线上宿主页带 225 个 `style[data-plugin]`、约 1.1 MB CSS，轻量视图只做「看会话、发消息、批审批」三件事，弱网和旧手机快得多，也能加到主屏幕（独立 manifest 与 theme-color）。数据走宿主自己的 `/api/session/list`、`session/messages`、`session/send`，审批走 `remote.mux` 的 `$events`，两边读写同一份会话；页面直出前代理先用 `GET /?token=…` 替浏览器换好宿主 cookie，所以手机上首屏没有二次跳转、token 也不留在地址栏。宿主界面仍是默认入口，轻量视图里和断线横幅里都有回主界面的入口
* **probe:** 使用探针（默认关）：`client/mobile/probe-core.mjs` 采集页面停留、点击区域、断线恢复耗时、锚点缺失与设备环境，宿主侧 `lib/probe.mjs` 用字段白名单 `normalizePacket` 重建后落盘 `$DSH_HOME/dsh-pocket/probe.jsonl`，8 MB 轮转、每分钟最多 60 包、两包间隔 ≥500ms，不联网也不含消息内容；`node scripts/probe-report.mjs --days 7` 出人读周报并给出「轻量视图 / 宿主 UI」判定。因为评审已直接定下路线 A，探针默认关闭，公开 fork 不默认采集，需要数据时在设置里打开
* **settings:** 缓存统一 36 MiB 预算（各类响应共享同一份配额，不再各自为政）并在设置页加「清缓存」；同时收掉 6 处体验断点：断线横幅、首访引导、登录页说明、局域网调试提示、回底胶囊、键盘动画期取消过渡

### Bug Fixes

* **mobile:** 左上角抽屉开关看不见——宿主给标题簇 `class*="_titleCluster"` 挂了 `mask-image: linear-gradient(to left, transparent calc(.3 * var(--title-cluster-fade)), #000 var(--title-cluster-fade))`（实测 `--title-cluster-fade` 为 20px），而 mask 盒只覆盖元素自身 border box；插件把 toggle 绝对定位在 header 的 `left: 8px`，整颗落在簇盒外被擦成透明（`elementFromPoint(22,12)` 只拿到标题行，按钮既画不出也点不到，但 `display: flex`、`visibility: visible`、`opacity: 1` 一切正常，所以按位置和层级怎么查都查不出来）。手机档把标题簇的 mask 关掉（`-webkit-mask-image: none !important; mask-image: none !important`），按钮恢复绘制与命中，顺带修好同排文件夹按钮右缘被渐隐咬淡
* **mobile:** 断线重连风暴，页面反复跳——插件链路看门狗在宿主自报断线时立刻 `connection.reconnect()`，与宿主自己的退避重连抢跑：实测 3 轮「断网 4 秒 / 恢复 7 秒」共建了 9 条 WebSocket（每轮 3 条），恢复时间被拖到 7 秒以上，页面每轮重建一次。改成只对「静默死」（快照说 up 但两次探活都失败）强制重连，宿主自报断线时等 15 秒才补一次；复测同样 3 轮只剩 1+3 条 socket
* **mobile:** 冷启动误报断线——首次连接成功前 `generation` 本来就是 undefined，判断被当成 down，页面还在「Loading plugins…」时就弹红条并抢跑 reconnect。改为首次连上之前一律不算断线，只保留 30 秒「一直连不上」的安全网；复测冷启动 0 条横幅，横幅本身也加了 1200ms 宽限与 3 秒绿条门槛，短抖动不再闪
* **lite:** 列表轮询把弱网拖死——宿主 `session/list` 没有分页参数（limit / maxSessions / projections 全被忽略），本机 2856 个会话一次 16.7 MiB JSON、2.2–4.2 秒，而轻量视图每 5 秒重拉一次且没有单飞保护。改为 localStorage 先渲染缓存、请求单飞、会话数 ≥400 时轮询降到 30 秒；页面资源改为按文件 mtime 失效，改 CSS/JS 不再需要重启宿主

### 重构与维护

* **upstream:** `client/mobile/upstream/` 不再是「没人知道改了哪」的手改 fork：源换成 `vendor/dsh-web-mobile/`（git archive v3.2.3 = 91b328c 的 72 个文件快照 + 逐文件 sha256 清单），构建期套三条变换（T0 换行归一化、T1 命名空间改名、T2 stats 选择器让位），本地补丁固化进 `patches/`（40 个补丁，+1246/−1326）并带 MANIFEST 与哈希校验；`npm run upstream:check|apply|regen|bump` 取代原先硬编码落点的私人同步脚本。`client/mobile/PORTING.md` 重写，补上补丁 ↔ 历史台账 #1…#17 的对照；`.gitattributes` 钉住 LF，新 clone 直接 `upstream:check` 就 OK
* **proxy:** `lib/proxy.mjs` 从 2454 行降到 390 行，按职责拆成 `lib/proxy/` 下 13 个模块（auth / auth-flow / cache / handshake / hosts / html-inject / inject / pages / response-encode / response-gate / slim-response / upgrade / ws），27 个公开导出一个没变，调用方无需改动
* **settings:** `client/index.jsx` 从 1253 行降到 142 行，拆出 `client/settings/` 下 `use-settings.js`（20 个状态 + 7 个 ref 的数据层，`useSettings()` 单一数据源，10 秒轮询只在页面可见时跑）、`sections.jsx`（连接 / 偏好 / 维护 / 弹窗四个分区的纯渲染函数）、`ui.jsx`、`util.js`、`styles.js`；七个源码断言测试改用 `test/helpers/settings-source.js` 拼源码，断言口径不变
* **mobile:** Phase 1 ④ 收敛键盘与 Escape 归属：4 个 focus / keyboard guard 合成一个 `focus-domain`（唯一 `installMobileEffect`、单影子槽、单窗口、按下事件统一分发，composer 长按粘贴的关闭判据抽成纯逻辑 `core/focus-press.ts`）；3 个抽屉 effect 的 Escape 收归 `platform/panel-stack.ts`，优先级固定为「宿主 `aria-modal` 弹窗 > 插件可关闭层 > 抽屉」，一次 Esc 只关一层
* **phase 0:** 删死路径（CLI 独立模式、`installComposerKeyboardLift`、aionui 兼容层，CSS 6907 → 6633 行）；新增锚点契约测试把 170 个锚点（118 host / 25 legacy / 27 external）钉在 `client/mobile/anchors.ts`；更新检查不再探测 npm registry、也不代用户跑更新；断线恢复从约 12 秒降到约 2.9 秒

### 测试

* 全量 468 项（466 通过 / 2 跳过）。新增 `anchors-contract`、`upstream-transform`、`upstream-provenance`、`focus-domain`、`drawer-panel-stack`、`lite-view`、`probe-store`、`mobile-nav` 等测试；CI 继续校验 `client/client.js` 必须与源码同步构建

### 升级提示

* 轻量视图与使用探针都是新增入口，宿主界面不变，探针默认关闭；重跑一次 `dsh plugin --profile web add github:daha1216/dsh-pocket -w` 即可升级
* 设置页改成四个分区（连接 / 偏好 / 维护 / 弹窗），条目名称未变但位置有移动
* `client/mobile/upstream/` 现在是生成物：要改手机界面行为，请改 `patches/` 里的补丁或上游镜像之外的效果层，然后 `npm run upstream:regen`（细节见 `client/mobile/PORTING.md`）
## [3.0.12](https://github.com/daha1216/dsh-pocket/compare/v3.0.11...v3.0.12) (2026-11-09)

> 修三个手机端故障：页签文字互相压住、滑开侧栏又自动收回、宿主静默断线后不自愈。

### Bug Fixes

* **mobile:** 页签文字互相压住——真机截图里「对话」「轨迹」「上下文」读成一串「话轨迹上下文」：宿主给每个页签 `margin-left/right: -10px` 做视觉贴边，相邻页签盒互相重叠 4px、整组还越出容器左缘 10px，文字因此互相压住，激活下划线只盖住半个字；装了带 `conversation.view` 的插件后页签从两个变三个，重叠更明显。页签负 margin 归零 + 容器 `gap: 6px`，实测（430x932 DPR3、宿主 0.2.2-rc.1）页签 x 由 6/28/50 变 16/48/80、盒间由 −4px 变 +6px，页签行仍 19px、header 仍 64px
* **mobile:** 滑开侧栏又自动收回——#275 允许任意位置起手后，「arm 已把抽屉打开、抬手时位移却不足 open 阈值」成了常规路径，而 `endStroke()` 的 `armedOpen` 分支只在 `verdict === 'open'` 时保持、否则立即 `commitFollowClose()`。改为方向判据：arm 之后只要仍是开方向且位移 ≥ `OPEN_FOLLOW_ARM_PX` 就保持打开，只有真正退回才关
* **mobile:** 宿主静默断线后不自愈——宿主只在 socket 的 close 事件上重连，而 iOS 主屏 PWA 被冻结、宿主进程重启、隧道抖动都可能让 close 回调根本不执行（socket 已死但 `readyState` 仍是 1，`waitForSocket` 直接把它交回去），页面停在断线态只能手动刷新。新增链路看门狗：前台且连续 12 秒判定为 down 就主动 `connection.reconnect()`，退避 6/12/24/60 秒递进且不封顶尝试次数，恢复后立即归零；后台完全不动作，切回前台那一刻立即评估

### 测试

* 全量 356 项通过；页签几何在真实隧道页面上复测（`gap: 6px`、`margin: 0px/0px`、三页签 x=16/48/80、header 430x64）

## [3.0.11](https://github.com/daha1216/dsh-pocket/compare/v3.0.10...v3.0.11) (2026-11-09)

> 修宿主 0.2.2-rc.1 上手机端整页空白（frame 三轨网格把会话列压成 0 宽），并吸收上游 v3.3.5 的谱系 chip 触摸修复与插件页图标/双语元数据。

### Bug Fixes

* **mobile:** 手机端整页空白：宿主 0.2.2-rc.1 给 frame 子元素加了显式 grid 放置（会话列 grid-area 1/2、右栏 1/3、新增整宽 bottomRow），而移动壳把宽度只留在第 1 轨、第 1 轨又因侧栏改绝对定位而空——会话列因此拿到 0px，整页什么都不画（实测 390x844：轨道 `390px 0 0`、会话列 `[390,0 0x844]`、输入区 `0x433`、hero 标题 0px；页面文本仍在 DOM 里，属布局塌陷而非脚本崩溃）。新增 `html [data-mobile-nav="frame"] > :has([data-conversation-region]) { grid-column: 1; grid-row: 1 }`，按语义（谁承载会话区）而不是子元素序号选人，旧宿主自动放置时该声明无副作用
* **mobile:** 侧栏列改按类名后缀 `[class*="_sidebarCol"]` 定位，不再用 `> :first-child`：宿主把自带的抽屉遮罩插成 frame 第 0 个子元素，序号锚点整体错位（`layout.css.ts` 4 处、`misc.css.ts` 5 处，覆盖抽屉定位、壁纸填充、reduced-motion、tree 的 content-visibility、文本选择白名单）
* **mobile:** 谱系 chip 触摸 shim 补吞 `pointerout`/`pointerleave`：宿主 0.2.2-rc.1 把关闭定时器从 mouse 族搬到 `onPointerLeave`（120ms），而 shim 走键盘路径不置组件 `pinnedRef`，触摸自带的 pointerleave 会把刚打开的卡在 150ms 内关掉（上游 #283；CDP 读数：expanded 在 pointerup 后 true、60ms 仍 true、150ms 变 false）

### Features

* **meta:** 插件页图标与双语元数据（上游 #279）：`assets/icon.png`（256×256 RGBA，蓝色渐变 + 手机轮廓 + 屏内 `>_` 提示符，生成器 `scripts/make-icon.py` 可重跑）、`locale/{zh,en}.json` 的 `meta.title`/`meta.description`；package.json 补 `icon` 字段、`exports` 暴露 `./locale/*.json`、`files` 收录 `assets` 与 `locale`

### 测试

* 新增 `test/mobile-frame-grid.test.js` 4 项（会话列占满轨道、侧栏按类名后缀定位、遮罩不再被当作侧栏）与 `test/upstream-v335-port.test.js` 6 项（吞名单六项齐全、注释点名 `onPointerLeave`/`pinnedRef`、icon 指向、locale 可经 exports 解析、双语 meta 非空、PNG 头 256×256 带 alpha）；全量 355 项通过

## [3.0.10](https://github.com/daha1216/dsh-pocket/compare/v3.0.9...v3.0.10) (2026-11-05)

> 吸收上游 v3.2.3（#260 批次，d3b0a2e…91b328c）并修复上次同步漏网的 28 条提问卡死锚；客户端产物加构建期注释剥离，bundle 从 635KB 降到 339KB。

### Bug Fixes

* **mobile:** 提问卡死锚（上次同步漏网）：`layout.css.ts` 里 28 条 `[class*="Mbwy4a_*"]` 精确哈希选择器在宿主 0.2.1-rc.5（`wnLwla_` 代）上全部 0 命中，提问卡的整套适配自 3.0.9 起静默失效——全部改后缀锚 `[class*="_X"]` 并逐条加 `[data-question-key]` 作用域前缀（QuestionComposer 根节点自带属性，排掉同包 Nksazq/BfLV8a 的同名后缀冲突）
* **mobile:** viewport-meta：可见带 `--dsha-mobile-visible-vh` 改为停稳两帧后才写入 `:root` 并派发 `dsh-mobile-visible-band` 事件——键盘 300ms 上升期逐帧写根变量引发整树重排/白屏（上游 #260）
* **mobile:** session-focus-guard 观察窗口化：常驻 observer 只监听 `data-mobile-panel-exit` 属性，全树 childList 观察只在 800ms 防键盘窗口内挂、restore 即断——流式输出期间不再每次 DOM 变动都跑一遍 querySelector（上游 #260）
* **mobile:** question-fullscreen：seat/card 双层查找缓存（isConnected 存活校验）；监听 `dsh-mobile-visible-band` 在键盘收起停稳后重新测量，修全屏卡高度不回弹；滚动主体升级为「卡自身溢出则滚卡」，提交按钮 sticky 钉卡底（上游 #260）

### Features

* **mobile:** `question-card-single-scroll` @patch（上游 #260 第四轮口径）：提问卡整卡单滚动区（卡 overflow-y:auto + body 两轴 visible + footer sticky 贴底），撤掉标题 155px 封顶与 0.5px 分隔线——长问题不再把回答区压成一条缝
* **mobile:** 统计行环带兜底（上游 #260）：子代理 composer 无模型胶囊时环锚点 `margin-left:auto` 当吸收器 + 发送键 auto 清零，修 188px 空档；组间距/药丸内边距按店主三轮口径收拾
* **build:** 新增 `scripts/strip-css-comments.mjs` 并挂进构建：源码注释（设计记录）全保留，产物里剥掉——esbuild minify 改名常量后按内容识别（无插值 + @media 族 + 选择器/注释开头），bundle 635KB → 339KB（-47%），每页加载的 CSS 解析量同比例下降

### 测试

* 新增 `test/upstream-v323-port.test.js` 12 项（移植不变量：死锚清零、作用域计数、@patch 块、事件订阅对称性）与 `test/strip-css-comments.test.js` 6 项（规则列表剥注释前后一致的安全性钉子）；全量 345 项通过

## [3.0.9](https://github.com/daha1216/dsh-pocket/compare/v3.0.8...v3.0.9) (2026-11-03)

> 同步上游移动端适配 dsh-web-mobile（v3.2.1 → main@2cf9061）并重打全部移植补丁；附 iOS PWA 后台冻结后重连输入框消失的看门狗修复（1fe1e03）。

### Features

* **mobile:** composer-clearance（上游 #245）：横屏+软键盘把 composer 座位上半截压进顶栏盒子时，实测发布 `data-mobile-nav-composer-tight`，让座位压过顶栏并收起次要行——修复「横屏打字输入框错位/消失只能刷新」
* **mobile:** question-fullscreen：提问卡手动全屏回答 + 键盘期把回答框滚回卡片 body 可视区（宿主卡片 `max-height` 随键盘缩水把回答框挤出滚动区，「打字看不见自己打的字」）
* **mobile:** image-lightbox-zoom：原图灯箱双指缩放，只缩图片本身（保持根 `touch-action: pan-y pinch-zoom` 契约，页面不跟缩）
* **mobile:** drawer-quick-settings + tablet-quick-settings：抽屉一键设置齿轮；平板档（≥1024 触屏）用独立轻量 observer 单独武装该任务，不放宽全树协调器
* **mobile:** document-scroll-lock：宿主 caret helper 的 `window.scrollBy` 会把整个壳顶出可见带（`overflow:hidden` 拦不住、`position:fixed` 炸绘制），JS 同任务把 document 钉回 scrollY=0

### Bug Fixes

* **mobile:** iOS 主屏 PWA 被系统冻结后恢复，socket 僵死而 generation 不经过 undefined，宿主 `handleConnected` 不触碰会话 `openState`，settling 相位把输入框永久隐藏——新增 settling-watchdog 用 generation/state/pageshow/时间空洞四路证据识别冻结恢复，先 `connection.reconnect()` 换 socket 再 `resync()` 会话，都修不动时仅还原输入框可见性（同轮最多 3 次，防活锁）
* **mobile:** #254 死锚批量修复：宿主 0.2.1 哈希换代使上游 86+18 条 CSS 失效，上游改后缀锚与 `header:has([class*="_headerLeading"])` 结构锚，本仓已并入
* **mobile:** 哈希重锚：宿主 0.2.1-rc.5 提问卡哈希换代（`wnLwla_`），question-fullscreen 四个选择器常量从 `Mbwy4a_*` 精确锚改后缀锚，核验无跨包误命中
* **mobile:** sidebar-swipe 速度窗口物理化（60ms 斜率 0.45px/ms 阈值 + 350ms 冷却），抽屉跟手手感升级
* **mobile:** panel-exit Android 返回键逐层退（`pushState` 提前备——同任务里发的会被 WebView 丢弃）

### 副作用与兼容

* 上游 inject 名单不变（slots/layout/locale/sessionLogDownload/sessions），无需重启宿主即可热载；仓库自带构建产物，装完刷新页面即可
* 上游 host 半区的 `compress.ts`（同步压缩改线程池）与 `file-transfer.js`（DSHA 下载桥）不采用——pocket 代理层已有流式压缩、无 DSHA 桥
* 14 条移植补丁重打实录见 `client/mobile/PORTING.md`（2026-11-03 基线段）

## [3.0.8](https://github.com/daha1216/dsh-pocket/compare/v3.0.7...v3.0.8) (2026-10-27)

> 第六轮对抗验证（CLI/更新链路、并发与内存生命周期）后的补丁，完整记录见 [docs/security-audit-2026-10-27.md](https://github.com/daha1216/dsh-pocket/blob/v3.1.0/docs/security-audit-2026-10-27.md)。

### Security

* **update:** Windows 上 `spawn('dsh', …)`/`taskkill` 固定 `cwd: homedir()`——两者都会先搜当前目录，宿主工作区里放同名的 `dsh.cmd`/`tasklist.exe` 就能在“检查更新”“启停隧道”时以宿主权限执行（横穿 DSH 沙箱边界）；`tasklist`/`taskkill` 同样处理
* **restart:** 自重启日志改为 `mkdtemp` 私有目录（0700）+ 文件 0600：旧实现把可预测名字的 0644 日志放共享 tmpdir，同机用户可预建符号链接读走 dsh web 的启动 token
* **restart:** 辅助进程异步 `error` 或拿不到 pid 时不再安排 500ms 自杀——旧实现会把旧宿主杀掉而不拉起新进程，服务直接停摆
* **cli:** `--no-auth` 不再静默压过 `--pin`/`DSH_POCKET_PIN`（现在直接拒绝启动），并在非 `--public` 时提示用户自建隧道/端口转发同样会暴露无密码入口
* **cli:** `--host`/`--port`/`--launch-token` 缺值不再吞掉下一个 flag；`--port` 校验 1-65535；`--host` 私网 IP 直接用于局域网二维码（此前打印未监听的网卡地址）
* **cli:** 新增 `--launch-token`，新版 dsh 首屏 `/api` 401 时可显式传入（CLI 拿不到 `dsh web` 打印的启动 token，插件模式会自动注入）
* **ip:** `isValidIpv4` 拒绝 `0.0.0.0`/广播/组播/前导零地址，避免把不可展示的地址写进二维码

### Bug Fixes

* **proxy:** WS 并发增加每 IP 上限（32）与全站 `maxConnections=256`、`headersTimeout`/`requestTimeout`——无上限时单个出口 IP 开几百条长连接即可耗尽 fd/内存
* **proxy:** session/list 瘦身上限 64MB→16MB，并限制同时瘦身的并发数（3）——无全局预算时 32 条 64MB 响应约 2GB RSS，OOM 的是 dsh web 宿主
* **proxy:** 手工清缓存导出 `clearProxyCaches()`；代理关闭时清空 immutable/session-list 缓存（此前 34MB 缓存常驻到进程退出）；handshake 重试计数按 4096 上限淘汰
* **proxy:** WS 升级成功后释放 `proxyReq._header`（内含 cookie）并摘掉“升级前断开”监听，不再按连接数累积
* **ci:** 测试前重建 `client/client.js` 并 `git diff --exit-code`，源码改了产物没重建会直接红
* **pkg:** `files` 补 `NOTICE.md`

## [3.0.7](https://github.com/daha1216/dsh-pocket/compare/v3.0.6...v3.0.7) (2026-10-27)

> 第五轮对抗验证（proxy 安全回归，48b5ea9 → 9af15ca）后的补丁，完整记录见 [docs/security-audit-2026-10-27.md](https://github.com/daha1216/dsh-pocket/blob/v3.1.0/docs/security-audit-2026-10-27.md)。

### Security

* **proxy:** 已配置密码但当前 Host 不受保护（本机入口 / 关掉局域网密码）时，分享链接里的 `?token=<PIN>` 现在也会在转发前剥离——旧实现只在受保护 Host 上构造剥离列表，明文密码会进上游访问日志与地址栏；HTTP 与 WS 两条通道都补了 `__pocketTokenScrubbed` 标记
* **proxy:** issue #91 的 303 握手过渡页也注入地址栏清理脚本，PIN 不再留在浏览器历史；同时删除上游 303 的 `content-encoding`，避免明文过渡页被按 gzip 解码成白屏
* **proxy:** HTML 注入跳过 204/304（无正文响应），不再写出与实际不符的 `content-length`、不再清掉 304 的 `etag`/`last-modified` 缓存验证器
* **proxy:** `?token` / `?token=` 空值不再计为一次密码尝试——扫描器或截断的分享链接不能把共享出口 IP 锁 60 秒

### Bug Fixes

* **proxy:** `::ffff:127.0.0.1` 这类 IPv4-mapped IPv6 字面量按嵌入的 IPv4 分类，protected 模式下本机访问不再被要求公网 PIN
* **proxy:** WS 上游握手补 `x-dsh-pocket-origin`，与 HTTP 侧来源分级保持一致
* **test:** 新增未保护 Host 的 PIN 剥离、303 过渡页清理脚本、304 不改写、空 token 不计数、IPv4-mapped 分类 5 条回归

## [3.0.6](https://github.com/daha1216/dsh-pocket/compare/v3.0.5...v3.0.6) (2026-10-27)

> 第四轮对抗验证（settings 生命周期 / PIN 缓存 / pnpm 安装布局）后的补丁，完整记录见 [docs/security-audit-2026-10-27.md](https://github.com/daha1216/dsh-pocket/blob/v3.1.0/docs/security-audit-2026-10-27.md)。

### Security

* **settings:** 恢复出厂改为「持锁 + 墓碑回滚」：先把 `settings.json` 改名成墓碑、删完全部派生文件后才丢弃；任一派生文件（`.bak`/`.tmp`，可能含 `tunnelToken`）删不掉就回滚主文件并返回失败。旧实现吞掉删除错误仍报成功，主文件缺失时新加的 `.bak` 回退会让旧配置整份复活，恢复出厂形同虚设
* **settings:** 恢复出厂拿不到锁（另一进程正在写）时直接返回失败，不再等 750ms 后无锁执行——否则另一进程随后整份写回，同样变成「提示成功、实际撤销」

### Bug Fixes

* **index:** PIN 写盘失败后障碍解除会自动补写（每秒最多试一次），不再出现「设置页显示 PIN-A、重启后变 PIN-B、用户按页面上的值登录被拒」；Windows 同 tick 改写按内容判定，不再因 mtime 相同而认旧值
* **index:** `inferProfile` 支持 pnpm 的 `.pnpm/<pkg>@<ver>/node_modules` 布局，一键更新不再错误地打到 `web` profile
* **settings:** 主文件是数组（`[]`）时视为损坏并回退 `.bak`（旧实现把数组当有效配置，整份落默认值）；stale 锁删掉后仍会检查等待截止时间，避免对手反复重建过期锁时无限循环
* **rpc:** 回退 `rpc.handle` 的降级告警在完全缺 `webServer` 时也会打印，排障时能看到公网语义为何降级
* **mobile:** 弹层「替换」时保留 opener，关闭后焦点仍回到最初的触发按钮（上一版 pop 掉 opener 会让焦点落回 body）
* **docs:** README 中英文补充「手工删配置前先删 `.bak`，恢复出厂请用设置页按钮」

## [3.0.5](https://github.com/daha1216/dsh-pocket/compare/v3.0.4...v3.0.5) (2026-10-27)

> 第二轮/第三轮对抗审查（认证隐私、settings 生命周期、客户端/移动端三路只读审计）后的补丁，完整记录见 [docs/security-audit-2026-10-27.md](https://github.com/daha1216/dsh-pocket/blob/v3.1.0/docs/security-audit-2026-10-27.md)。

### Security

* **proxy:** `?TOKEN=` 大写、`?token=<PIN>;foo=1` 这类变体现在同样能认证、同样在转发前剥离；地址栏清理脚本按键名小写匹配，同名参数只摘 PIN、不误删 dsh 启动 token
* **proxy:** 源为 loopback 且带 `cf-ray`/`cf-connecting-ip`/`X-Forwarded-For`/`X-Real-IP`/`Forwarded` 的请求强制按公网判定——命名隧道或本地反代把 Host 改写成 `127.0.0.1` 不再能把公网入口降级成免密本机
* **proxy:** `classifyHost`/`isLoopbackHost` 共用同一套归一化（`127.evil.com`、`127.0.0.1.`、IPv6 字面量不再误判）；全局锁期间错误猜测要消耗比较预算，分布式穷举失去无限比对
* **rpc:** 公网来源禁止 `update`/`restart`（会拉 npm 包并重启宿主），设置页更新横幅在公网来源下不渲染；回退 `rpc.handle` 通道对无请求上下文的宿主显式告警降级原因
* **settings:** 恢复出厂改为持锁 + 白名单删除（不再误删 `settings.json.mybackup` 或别人持有的 `.lock`）；stale 锁删不掉时不再无限忙等；主文件损坏/丢失时回退读 `.bak`
* **tunnel:** Homebrew bottle 拿不到 Homebrew digest 时不再回退 GitHub digest（两份构建哈希不同，会把正品误报「投毒」）；bottle 版本按数字段比较

### Bug Fixes

* **settings:** 锁等待从 2s 降到 750ms，减少设置写入阻塞主线程
* **service:** 字符串形式的 `hostPid` 也能被孤儿清扫识别，不再误杀共用 `$DSH_HOME` 的活实例
* **index:** PIN 文件被删后会重新生成（不再被缓存永久挡住）；`inferProfile` 锚定到插件安装路径，避免 `DSH_HOME` 路径含 `profiles` 时更新错目标
* **mobile:** 焦点陷阱过滤隐藏/inert 弹层并取最上层，弹层替换时 pop 旧 opener；文件复制按钮与链接按 id 清理失配项
* **client:** 公网来源不显示更新/重启按钮；LAN PIN 读取失败与「公网不显示」分开提示；bridge 500 文案不再带内部错误细节

## [3.0.4](https://github.com/daha1216/dsh-pocket/compare/v3.0.3...v3.0.4) (2026-10-27)

> 完整记录见 [docs/security-audit-2026-10-27.md](https://github.com/daha1216/dsh-pocket/blob/v3.1.0/docs/security-audit-2026-10-27.md)。

### Security

* **proxy:** `?token=` 认证通过后从上游请求行 / 子资源 `Referer` / 访问日志中剥离明文 PIN，并在首屏 HTML 注入 `history.replaceState` 清掉地址栏里的密码
* **proxy:** 限速器区分单 IP 锁与全局锁——全局锁期间正确密码仍可登录，未认证请求不能再靠打满失败次数把主人永久锁在门外；WS 认证与 HTTP 对齐 fail-closed
* **proxy:** 认证后按不可伪造来源（loopback/lan/public）写入 `x-dsh-pocket-origin`；`status` 只向 loopback 回传公网 PIN、不向公网回传局域网 PIN
* **rpc:** 公网来源禁止刷新/开关局域网、禁止改隧道配置与启停隧道、禁止恢复出厂（服务端 `forbidden`，设置页同步隐藏）
* **rpc:** fileRead 工作区边界改为 fail-closed（枚举失败/为空/形状异常一律拒绝），扩充凭据黑名单，非字符串路径 400，错误文案不再回显绝对路径
* **delete:** 删除路由改用宿主 `connection.requestRejection`（含浏览器认证），无该方法才回退 Host/Origin 检查
* **bin:** CLI 与插件统一 8 位 PIN 下限；拒绝 `--public` + `--no-auth`；`--pin` 缺值不再吞掉下一个 flag；纯空白 PIN 报错
* **tunnel:** macOS 清华 bottle 源改为用 Homebrew API 的 sha256 校验，拿不到 digest 时显式告警（此前该源完全跳过校验）

### Bug Fixes

* **proxy:** 给 `session/list` 请求体与响应、HTML 注入分支加缓冲上限/解压上限，避免单请求让宿主涨 150MB 级内存或被解压炸弹打爆
* **settings:** 恢复出厂清掉 `.bak/.tmp/.lock`，不再残留含 `tunnelToken` 的临时文件
* **service:** `tunnel-auto.json` 记录宿主 pid，孤儿清扫不再误杀共用 `$DSH_HOME` 的另一个实例正在用的 cloudflared；端口顺延后拒绝开公网；主动停止隧道时同步摘掉 spawnedPids
* **index:** PIN 原子写 + 按 mtime 失效缓存；更新超时用 `taskkill /T` 杀整棵进程树；fork 守卫校验 registry 响应状态，探测失败不再放行覆盖本地 fork
* **restart:** 交接辅助进程使用宿主实际端口，不再因 argv 缺 `--port` 回退 3080 白等 20s
* **client:** `withPending` 引用计数、fetch 超时、`waitForHostThenReload` 可中断、Esc 不冒泡；PIN 输入框补 autocomplete 并对被过滤字符提示
* **mobile:** 弹层被替换时焦点陷阱直接迁移而不是当成关闭；文件复制按钮与链接绑定 id，React 重建后清理失配按钮

## [3.0.3](https://github.com/daha1216/dsh-pocket/compare/v3.0.2...v3.0.3) (2026-10-27)

> 3.0.0–3.0.2 是 named-only 安全加固线（关闭 semantic-release 的 npm 发布后未再生成条目），本版起恢复手写记录。

### Bug Fixes

* **service:** 引入卸载门与代理世代号，消除启停竞态——dispose 后在途的 createProxy 落地会自行关闭，不再留下插件卸载后仍在监听的端口；startTunnel 提前建 AbortController，代理启动窗口内 stopTunnel 能真正取消
* **service:** 隧道 onExit 按对象身份比对，上一代进程的迟到退出不再把刚起来的隧道从状态里抹掉
* **delete:** 删除会话在 payload 改名或目录搬迁半途失败时逆序回滚，"删除失败"不再等于会话凭空消失（既扫不到也恢复不了）
* **tunnel:** cloudflared 下载改为比对 GitHub Release 资产的 sha256 digest，镜像投毒/中间人可被识别并丢弃；API 不可达时降级为尺寸校验但显式告警，不再只验"大于 1MB"
* **proxy:** WebSocket 心跳只在帧边界插入 Ping，控制帧不再落进大消息 payload 触发浏览器 1002 断开
* **proxy:** 206 分片响应不再套 Content-Encoding；带失效 cookie 走 `?token=` 时正确换发，不必手清 cookie
* **proxy:** session/list 瘦身缓存加条目与字节预算，缓存键去掉 rpcId（命中时回填当前 rpcId），真实客户端能命中
* **rpc:** fileRead 相对路径按会话 `header.cwd` 解析，多工作区下不再读错项目；realpath 之后再判敏感路径与工作区边界
* **settings:** 设置文件 rename 退路不再先删目标文件（失败可恢复）；PIN 写盘失败、恢复出厂不完整都会在设置页告警，不再宣称已保存
* **mobile:** `?dsh-layout=auto` 成为权威不被残留 localStorage 覆盖；复制文件改用会话 provenance；fileGuard 在两个 await 后复查 active；设置页轮询丢弃乱序旧快照；捏合只拦放大、缩小永远放行；上游弹层补焦点约束与焦点归还

## [2.10.6](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.5...v2.10.6) (2026-09-10)


### Bug Fixes

* **mobile:** 替换手机端模型设置加载失败提示为引导信息，增加本地真机冒烟测试 ([5ab2ad4](https://github.com/shaobeichen/dsh-pocket/commit/5ab2ad444ba276c5df2bf87fa104c4b16b2081f9))

## [2.10.5](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.4...v2.10.5) (2026-09-10)


### Bug Fixes

* **rpc:** 以方法形式调用 requestRejection 保留 this 绑定，修复 /dsh-pocket/* 全部 403（issue [#117](https://github.com/shaobeichen/dsh-pocket/issues/117)） ([282f71c](https://github.com/shaobeichen/dsh-pocket/commit/282f71c1d844b0e6123b9c976ad0401c3c4a84e7))

## [2.10.4](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.3...v2.10.4) (2026-09-10)


### Bug Fixes

* **client:** prevent iOS Safari input auto-zoom on mobile ([8d5b3fa](https://github.com/shaobeichen/dsh-pocket/commit/8d5b3fa1a14385816e61f92bd83fb239f7d8e74f)), closes [#114](https://github.com/shaobeichen/dsh-pocket/issues/114)
* **mobile:** 侧边栏先开后弹出 aria-modal 弹窗时自动收起，修复卡死 ([#99](https://github.com/shaobeichen/dsh-pocket/issues/99)) ([f2e60b0](https://github.com/shaobeichen/dsh-pocket/commit/f2e60b0eb03ac1b065788e231590a56316a7cfcf))
* **proxy:** shim transport.createApiClient for dsh 0.1.1-rc.2 (issue [#96](https://github.com/shaobeichen/dsh-pocket/issues/96)) ([61cadf8](https://github.com/shaobeichen/dsh-pocket/commit/61cadf871ec817f51135277b7fb3085d9492959e))
* **proxy:** 移除与 DSH Desktop 2.0.4+ 不兼容的 LOOPBACK_ENV_PATCH，修复远程/手机访问白屏 ([#105](https://github.com/shaobeichen/dsh-pocket/issues/105)) ([a1b813d](https://github.com/shaobeichen/dsh-pocket/commit/a1b813d854da5900b55c5893f3190a272cd4a0fc)), closes [#100](https://github.com/shaobeichen/dsh-pocket/issues/100) [#58](https://github.com/shaobeichen/dsh-pocket/issues/58)
* **rpc:** 适配 dsh v0.1.5-alpha.1 的 webServer inject 收缩，堵住启动崩溃 ([#112](https://github.com/shaobeichen/dsh-pocket/issues/112)) ([2ac8efd](https://github.com/shaobeichen/dsh-pocket/commit/2ac8efdb46de19959c1fc59eeddf2f12b42cb909)), closes [#109](https://github.com/shaobeichen/dsh-pocket/issues/109) [#113](https://github.com/shaobeichen/dsh-pocket/issues/113) [#111](https://github.com/shaobeichen/dsh-pocket/issues/111)
* **security:** 收紧限速身份键与登录比较，修隧道失败态残留，移除已删功能的 README 残留 ([517eb00](https://github.com/shaobeichen/dsh-pocket/commit/517eb004ce869f5e140159dfa118ab833a37fd6c)), closes [#69](https://github.com/shaobeichen/dsh-pocket/issues/69)
* **tunnel:** 进程退出不再清除自动恢复标记，修复重启后公网隧道不自动恢复 ([#107](https://github.com/shaobeichen/dsh-pocket/issues/107)) ([db1e5c4](https://github.com/shaobeichen/dsh-pocket/commit/db1e5c418cae91ae1e56f4d6c5c05413ddea02c2)), closes [#11](https://github.com/shaobeichen/dsh-pocket/issues/11) [#106](https://github.com/shaobeichen/dsh-pocket/issues/106)

## [2.10.3](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.2...v2.10.3) (2026-09-03)


### Bug Fixes

* **security:** CLI 模式默认开启访问密码，堵住 0.0.0.0 上的无认证访问（issue [#90](https://github.com/shaobeichen/dsh-pocket/issues/90) [#8](https://github.com/shaobeichen/dsh-pocket/issues/8)） ([5d3a6d0](https://github.com/shaobeichen/dsh-pocket/commit/5d3a6d03e4e1c4fe84626fd3dfd7a4fec28641cc))

## [2.10.2](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.1...v2.10.2) (2026-09-03)


### Bug Fixes

* **mobile:** restore compact usable composer ([#89](https://github.com/shaobeichen/dsh-pocket/issues/89)) ([#93](https://github.com/shaobeichen/dsh-pocket/issues/93)) ([5c56d24](https://github.com/shaobeichen/dsh-pocket/commit/5c56d24c2953022c4300973627dae4d3aebcfbb2))
* **mobile:** snap composer popups to viewport sheet; scroll containers clipped them half-visible on phones ([#88](https://github.com/shaobeichen/dsh-pocket/issues/88)) ([7209de8](https://github.com/shaobeichen/dsh-pocket/commit/7209de8540cf324dd578b18f10bec6b1ff8ea3c4))
* **mobile:** 触摸切换会话等宿主完成导航后再关抽屉 ([#85](https://github.com/shaobeichen/dsh-pocket/issues/85)) ([80b9d16](https://github.com/shaobeichen/dsh-pocket/commit/80b9d16369e3e33457afe8d9c1a48dfa42dc4397)), closes [#84](https://github.com/shaobeichen/dsh-pocket/issues/84)
* **proxy:** loopback trust patch so remote browsers can load settings (issue [#58](https://github.com/shaobeichen/dsh-pocket/issues/58)) ([#87](https://github.com/shaobeichen/dsh-pocket/issues/87)) ([1d67152](https://github.com/shaobeichen/dsh-pocket/commit/1d67152a8a1808d36743162ff24abe3a061cedcd))
* **security:** 堵住 ?token=/WS 的限速旁路，PIN 改 CSPRNG，Host 头伪造按源地址收紧（issue [#90](https://github.com/shaobeichen/dsh-pocket/issues/90)） ([0bfe15a](https://github.com/shaobeichen/dsh-pocket/commit/0bfe15a56c2063e14f1eea5de2ef0cd4e1e54b0d))

## [2.10.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.10.0...v2.10.1) (2026-09-03)


### Bug Fixes

* **proxy:** 打断 Safari 局域网入口的 303 无限重定向（issue [#91](https://github.com/shaobeichen/dsh-pocket/issues/91)） ([4dd4c01](https://github.com/shaobeichen/dsh-pocket/commit/4dd4c017d5ad4b11ac003058dbda1d8d6507f079))

# [2.10.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.9.1...v2.10.0) (2026-08-30)


### Features

* **security:** 移除会话指纹防钓鱼机制（issue [#82](https://github.com/shaobeichen/dsh-pocket/issues/82)/[#83](https://github.com/shaobeichen/dsh-pocket/issues/83) 后续） ([8f91960](https://github.com/shaobeichen/dsh-pocket/commit/8f91960a8379ac7ec16a7c3577ff0134cb2f6204))

## [2.9.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.9.0...v2.9.1) (2026-08-30)


### Bug Fixes

* **security:** 防钓鱼校验只在公网启用，局域网不再误报（issue [#83](https://github.com/shaobeichen/dsh-pocket/issues/83)） ([059163e](https://github.com/shaobeichen/dsh-pocket/commit/059163e26457a15a9f9ce1b21aea539db9ecb803))

# [2.9.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.8.0...v2.9.0) (2026-08-30)


### Bug Fixes

* **auth:** Tailscale/CGNAT(100.64/10) 与手动局域网地址覆盖走局域网密码（issue [#79](https://github.com/shaobeichen/dsh-pocket/issues/79)） ([e3c2e7b](https://github.com/shaobeichen/dsh-pocket/commit/e3c2e7b97700b375bdc17a68ed3523588796ba21)), closes [#66](https://github.com/shaobeichen/dsh-pocket/issues/66)
* **tunnel:** 把 --no-autoupdate 移到全局位置，兼容 cloudflared 2026.x（issue [#78](https://github.com/shaobeichen/dsh-pocket/issues/78)） ([4abc6b9](https://github.com/shaobeichen/dsh-pocket/commit/4abc6b9f9400443bc691d52e7e13c2f7b93aee58))


### Features

* **proxy:** 上游桌面门禁 403 forbidden 对导航请求返回可操作提示页（issue [#81](https://github.com/shaobeichen/dsh-pocket/issues/81)） ([ff003b6](https://github.com/shaobeichen/dsh-pocket/commit/ff003b66a63f55eebc10b4b96f06b2b1984fdc8c))
* **security:** 公网会话指纹 + 链接 ephemeral 提示，防快速隧道子域复用跳陌生站点（issue [#82](https://github.com/shaobeichen/dsh-pocket/issues/82)） ([5bfc039](https://github.com/shaobeichen/dsh-pocket/commit/5bfc0399a1c4d6765fdc815043b6861b08ad5267))

# [2.8.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.7.1...v2.8.0) (2026-08-29)


### Bug Fixes

* **mobile:** 去掉 isInsidePocket 误杀，让对话文件链接在手机上弹提示并注入复制按钮（issue [#17](https://github.com/shaobeichen/dsh-pocket/issues/17)） ([5fca020](https://github.com/shaobeichen/dsh-pocket/commit/5fca0202623df513e11b4654868210f287ea6ffd))


### Features

* **mobile:** 文件链接旁「复制」按钮经主机 RPC 读取正文（issue [#17](https://github.com/shaobeichen/dsh-pocket/issues/17) 内容复制） ([06f69fd](https://github.com/shaobeichen/dsh-pocket/commit/06f69fdef5fd1706846d433ece8bc10944549563))

## [2.7.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.7.0...v2.7.1) (2026-08-29)


### Bug Fixes

* **mobile:** 移动端拦截文件链接点击改提示、隐藏添加工作区，移除冗余复制按钮（issue [#17](https://github.com/shaobeichen/dsh-pocket/issues/17)） ([96ed896](https://github.com/shaobeichen/dsh-pocket/commit/96ed896201045b009068b198e6f5f444a43cfb23))

# [2.7.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.6.3...v2.7.0) (2026-08-29)


### Features

* **mobile:** 文件块支持「复制内容」按钮（issue [#17](https://github.com/shaobeichen/dsh-pocket/issues/17)），移除放大输入 ([c7351ac](https://github.com/shaobeichen/dsh-pocket/commit/c7351acefb8f78b2c26218d812d59a648cd22c7d))

## [2.6.3](https://github.com/shaobeichen/dsh-pocket/compare/v2.6.2...v2.6.3) (2026-08-29)


### Bug Fixes

* 移除临时访问 PIN 功能并修复撤销时的崩溃 ([238864c](https://github.com/shaobeichen/dsh-pocket/commit/238864c92999f73b2a42c103163180053fd10c49)), closes [#69](https://github.com/shaobeichen/dsh-pocket/issues/69)

## [2.6.2](https://github.com/shaobeichen/dsh-pocket/compare/v2.6.1...v2.6.2) (2026-08-29)


### Bug Fixes

* **client:** 补上 MobileComposerFullscreen 缺的 import（P0） ([a71319d](https://github.com/shaobeichen/dsh-pocket/commit/a71319dd66f6b3e70a8f904ce3dca236e6615dbd))

## [2.6.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.6.0...v2.6.1) (2026-08-29)


### Bug Fixes

* **tunnel:** linux 改用裸二进制，不再下载上游已下架的 .tgz (issue [#45](https://github.com/shaobeichen/dsh-pocket/issues/45)) ([26bdb69](https://github.com/shaobeichen/dsh-pocket/commit/26bdb69a9dc8480c67d99bc4dba76fcdc79052e0))

# [2.6.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.5.1...v2.6.0) (2026-08-29)


### Features

* **mobile:** 'expand composer' button on phone (issue [#23](https://github.com/shaobeichen/dsh-pocket/issues/23)) ([ec6f115](https://github.com/shaobeichen/dsh-pocket/commit/ec6f115655964fca882df1e99171cbb5fc59efab))

## [2.5.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.5.0...v2.5.1) (2026-08-29)


### Bug Fixes

* **proxy:** support `?token=<raw pin>` and seed the auth cookie (issue [#35](https://github.com/shaobeichen/dsh-pocket/issues/35)) ([734afbd](https://github.com/shaobeichen/dsh-pocket/commit/734afbdb800ed4b2a1d4dff085cdf2ef074917db))

# [2.5.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.4.0...v2.5.0) (2026-08-29)


### Bug Fixes

* **proxy:** 转发前清掉历史遗留的 dsh-desktop-* 参数 (issue [#75](https://github.com/shaobeichen/dsh-pocket/issues/75)) ([8979594](https://github.com/shaobeichen/dsh-pocket/commit/89795940e2aeb28675b79a1541862331fe3aef5f))


### Features

* **tunnel:** honor a custom cloudflared path (issue [#45](https://github.com/shaobeichen/dsh-pocket/issues/45)) ([b9c0c9f](https://github.com/shaobeichen/dsh-pocket/commit/b9c0c9f0ea37aecdcf004fccfb9e0f5bfc1fd381)), closes [#proxy](https://github.com/shaobeichen/dsh-pocket/issues/proxy)

# [2.4.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.3.0...v2.4.0) (2026-08-29)


### Features

* **auth:** temporary access PINs with auto-expiry (issue [#69](https://github.com/shaobeichen/dsh-pocket/issues/69)) ([965195e](https://github.com/shaobeichen/dsh-pocket/commit/965195e21841e3cfba719e6d6bf6424036e149ad))

# [2.3.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.2.0...v2.3.0) (2026-08-29)


### Features

* **proxy:** make the proxy port configurable from settings.json (issue [#70](https://github.com/shaobeichen/dsh-pocket/issues/70)) ([20bb1b5](https://github.com/shaobeichen/dsh-pocket/commit/20bb1b50eaa06a0d7070e97f516cc44d3cdc475b))

# [2.2.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.4...v2.2.0) (2026-08-29)


### Features

* **mobile:** add layout mode switch for wide-screen phones (issue [#74](https://github.com/shaobeichen/dsh-pocket/issues/74)) ([018aef0](https://github.com/shaobeichen/dsh-pocket/commit/018aef0db644093a13d6cb1db427655138c86799))

## [2.1.4](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.3...v2.1.4) (2026-08-29)


### Bug Fixes

* **mobile:** 抽屉层级压过 dsh-web-ui-all 的全屏遮罩 (issue [#67](https://github.com/shaobeichen/dsh-pocket/issues/67)) ([88605d9](https://github.com/shaobeichen/dsh-pocket/commit/88605d93a145af61e345f91b96db2850bb8f1e56))

## [2.1.3](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.2...v2.1.3) (2026-08-29)


### Bug Fixes

* **mobile:** 抽屉里的工作区菜单点不动，并给 iOS 触摸加自愈 (issue [#72](https://github.com/shaobeichen/dsh-pocket/issues/72)) ([9f7c427](https://github.com/shaobeichen/dsh-pocket/commit/9f7c4279049c499f2f33b6ded45f2bd92625b476))

## [2.1.2](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.1...v2.1.2) (2026-08-29)


### Bug Fixes

* **desktop:** stop injecting dsh-desktop-* markers into proxied pages ([17c2d97](https://github.com/shaobeichen/dsh-pocket/commit/17c2d97e6c2da5951a11e171efdd1e436184b04c)), closes [3/#4](https://github.com/shaobeichen/dsh-pocket/issues/4)

## [2.1.1](https://github.com/shaobeichen/dsh-pocket/compare/v2.1.0...v2.1.1) (2026-08-29)


### Bug Fixes

* **proxy:** complete the dsh web browser-session handshake (issue [#77](https://github.com/shaobeichen/dsh-pocket/issues/77)) ([ffc12dd](https://github.com/shaobeichen/dsh-pocket/commit/ffc12ddfcd2113ee4ba80424b2346efee85c0c0f))

# [2.1.0](https://github.com/shaobeichen/dsh-pocket/compare/v2.0.0...v2.1.0) (2026-08-29)


### Bug Fixes

* **ui:** center the toast and narrow it to 280px ([2bcaff0](https://github.com/shaobeichen/dsh-pocket/commit/2bcaff0a3db7847f4cc9941293026ab78b1398c4))
* **ui:** show only the current language half of backend error messages ([bd79283](https://github.com/shaobeichen/dsh-pocket/commit/bd79283d5bad1888933a9fceda886204f59d450c))


### Features

* **pocket:** factory reset entry at the bottom of the settings page ([672b31b](https://github.com/shaobeichen/dsh-pocket/commit/672b31ba04083e4223c15ef1f326fab9a6e5faf7))
* **ui:** toast feedback after factory reset ([074744d](https://github.com/shaobeichen/dsh-pocket/commit/074744d2524584e48de19fdc1b301e85cbd7623e))

# [2.0.0](https://github.com/shaobeichen/dsh-pocket/compare/v1.16.1...v2.0.0) (2026-08-29)


* feat!: redesign settings page layout into structured cards ([1b7d494](https://github.com/shaobeichen/dsh-pocket/commit/1b7d494554ed80eadd701c1e2574760ff130580c))


### BREAKING CHANGES

* the settings page DOM structure and locale keys changed
(lanAddressHint removed; wanAccess/pinLabel/modeLabel/advAddress/
wanOffHint added). Custom styles or scripts targeting the old settings
DOM/keys need updating.

## [1.16.1](https://github.com/shaobeichen/dsh-pocket/compare/v1.16.0...v1.16.1) (2026-08-29)


### Bug Fixes

* **ui:** mode selector only after public access enabled; selected-state highlight; drop lan address hint ([cf6abc0](https://github.com/shaobeichen/dsh-pocket/commit/cf6abc091ac398158e9e8213d9bddcf554b8f87a)), closes [#66](https://github.com/shaobeichen/dsh-pocket/issues/66)

# [1.16.0](https://github.com/shaobeichen/dsh-pocket/compare/v1.15.0...v1.16.0) (2026-08-29)


### Features

* **tunnel:** named tunnel mode (fixed public hostname) + fail-closed host trust boundary ([a7bf98e](https://github.com/shaobeichen/dsh-pocket/commit/a7bf98e54b25e59d03c6dc03c08bc2b4a74d84f5))

# [1.15.0](https://github.com/shaobeichen/dsh-pocket/compare/v1.14.5...v1.15.0) (2026-08-29)


### Bug Fixes

* **ci:** drop setup-node registry-url to avoid .npmrc conflict with semantic-release ([bb41482](https://github.com/shaobeichen/dsh-pocket/commit/bb41482cf499533741cd22a28b5004be253d4f4f))


### Features

* **pin:** allow 8-char alphanumeric custom PINs (letters + digits) ([527abba](https://github.com/shaobeichen/dsh-pocket/commit/527abbac7097a4b7748180ec093f6d5f48a8ce39)), closes [#33](https://github.com/shaobeichen/dsh-pocket/issues/33)
