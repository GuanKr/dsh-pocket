# AGENTS.md — dsh-pocket fork 的工作约定

> 面向编码 agent 与贡献者的**硬约定**。与 [`client/mobile/PORTING.md`](./client/mobile/PORTING.md) 互补：
> 这份讲这个 fork 怎么同步上游、怎么出包、哪些本地功能不能丢。

## 仓库身份

| 远端 | 指向 | 角色 |
| --- | --- | --- |
| `origin` | `daha1216/dsh-pocket` | **上游主仓，日常同步的源**（见第五节） |
| `mine` | `GuanKr/dsh-pocket` | 本 fork 的推送远端 |
| `upstream` | `shaobeichen/dsh-pocket` | 原作者仓库；**不要自己合** |

npm 上的 `dsh-pocket` 包归原作者（`leachzhou`）所有，本 fork **没有也不应该获得发布权限**。

当前同步基线：**v4.0.1**（`origin/main`）。本 fork 版本号见 `package.json`。

---

## 一、不走发布链路：永远本地打包安装

**本 fork 不向 npm 发包。`.releaserc.cjs`、`release` 脚本、`semantic-release` 相关 devDependencies 已刻意删除，不要恢复。**

远程会出现 `chore(release): 4.0.1` 这类提交，看着像自动发版，**它不是**：作者是维护者本人，只改 `package.json` 的 version。**不要追平它们，也不要为它们改动版本逻辑。**

### 出包流程

```sh
# 1. 改 package.json 的 version —— 必须 bump，不能复用旧版本号
#    本仓惯例：<对方当前发布号>-local.<递增序号>，例如 4.0.1-local.1
#    序号只在「对方发布号不变」时递增 —— 对方发布号一变就回到 1。
#    判定基准是 origin/main 的 package.json version，不是提交信息里的版本号。
# 2. 同步 lock（只解析 registry 元数据，不下载包、不动 node_modules）
npm install --package-lock-only

# 3. 打包
npm pack                      # → dsh-pocket-<version>.tgz

# 4. 装进 DSH profile
dsh plugin --profile web add "file:<仓库绝对路径>/dsh-pocket-<version>.tgz"
```

**为什么每次都必须 bump 版本号**：profile 的 `pnpm-lock.yaml` 用 `file:` specifier 指向 tarball，
并钉死 `sha512` integrity。同名同版本重新打包会让锁文件**静默不更新**，装上去的还是旧代码。

装完请核对两处：

```sh
node -e "console.log(require(process.env.DSH_HOME+'/profiles/web/package.json').dependencies['dsh-pocket'])"
node -e "console.log(require(process.env.DSH_HOME+'/profiles/web/node_modules/dsh-pocket/package.json').version)"
```

### 安装前先备份 profile

```sh
ts=$(date +%Y%m%d-%H%M%S)
cp "$DSH_HOME/profiles/web/package.json"   "$DSH_HOME/profiles/web/package.json.bak-$ts"
cp "$DSH_HOME/profiles/web/pnpm-lock.yaml" "$DSH_HOME/profiles/web/pnpm-lock.yaml.bak-$ts"
```

沿用 DSH 自己的 `.bak-YYYYMMDD-HHMMSS` 惯例。

### 装完必须重启 dsh web

插件在进程启动时加载，不重启就仍在跑旧代码。**除非用户当次明确说不要重启**，否则重启。

### 不要做的事

- ❌ 恢复 `.releaserc.cjs` / `release` 脚本 / `semantic-release` devDependencies
- ❌ `npm publish`
- ❌ `dsh plugin --profile web update dsh-pocket --latest` —— 会从 npm 拉官方版覆盖本地修复
- ❌ 看到远程 `chore(release)` 就去对齐版本号

---

## 二、客户端产物：双分包由 `npm run build` 生成

v4 起客户端是**双产物**：

- `client/client.js`：设置页 + 桌面入口（`client/index.tsx` 构建）
- `client/client.mobile.js`：移动端适配壳层（`client/mobile-chunk.ts` 构建，按需懒加载）

两者都是 **esbuild 打包产物**，由 `node client/build.mjs` 生成。**不要手改产物。**

改了 `client/**` 源码（含 CSS/TSX/TS）后必须：

```sh
npm run typecheck
npm run build
```

并把 `client/client.js` + `client/client.mobile.js` 一起提交。只改 `lib/**` 不需要重建。

> esbuild 版本由 package-lock 钉住（当前 0.25.12）。不要用全局/不同版本重建，
> 否则会产生与上游/上次构建无功能差异的 minified diff。

---

## 三、`client/mobile/upstream/` 仍按上游代码对待

v4 已退役 `vendor/` + `patches/` 构建期补丁队列，`client/mobile/**` 转为第一公民源码；
但 `client/mobile/upstream/` 仍是内化的 `dsh-web-mobile` 壳层（MIT，见
`client/mobile/LICENSE.dsh-web-mobile`）。

- pocket 特有逻辑优先放 `client/mobile/pocket/**`、`client/mobile/mobile-apply.tsx`；
- 只有必须落到上游内部作用域时才改 `upstream/**`，并在 `client/mobile/PORTING.md` 登记；
- 上游文件里不要写长篇注释：下次同步会被覆盖，知识写进 PORTING。

---

## 四、测试

```sh
npm test          # 全量（当前 487 个用例：485 pass / 2 skip）
npm run typecheck
node client/repro-activate.mjs   # 桌面零加载门控与移动端分包激活冒烟
```

- `test/tunnel-args.test.js` 有少量 POSIX-only 隧道参数用例在 Windows 上 **skip**，
  这是预期行为，不是回归。`test/download.test.js` 也有非 Linux / POSIX-only 的 skip。
- 改 CSS 或样式时，**契约测试只证明字符串还在、不证明渲染结果**。这类改动必须在真机媒体
  条件下实测 —— 桌面 UA 下 `(max-width:1023px) and (pointer:coarse)` 整块不生效。
  方法论见 `client/mobile/PORTING.md`。
- 补断言时确认它**非空**：写完做一次变异测试（把被保护的东西改坏，确认测试真的变红）。

---

## 五、同步上游：用 squash-merge，不要 rebase

### 为什么不是 rebase

`local` 只存在于本机/本 fork，rebase 重写 SHA 会让备份分支、tag、`git bisect` 失效。
squash-merge 给出线性历史 + 不重写 SHA + 一条可审计的同步提交。

```
origin/main (daha1216)  ──squash-merge──▶  local  ──push──▶  mine/local
```

**不要自己去合 `upstream/main`**（shaobeichen）。那需要跑上游的镜像/变换流程，是 origin 维护者的职责。
`origin/main` 落后 `upstream/main` 是正常状态。

### 一次性配置

```sh
git config rerere.enabled true
git config rerere.autoupdate true
```

### 每次同步的流程

```sh
git fetch origin

# 1. 先看清这次上游变了什么
git log --oneline HEAD..origin/main
git diff --stat HEAD origin/main

# 2. 备份引用（不重写历史，成本为零）
git branch backup/pre-sync-$(git rev-parse --short HEAD)-$(date +%Y%m%d)

# 3. squash 合入
git merge --squash origin/main

# 4. 解冲突（v4 是一次全量重构，冲突面可能很大）
#    (a) package-lock.json 不要手解：
git checkout --ours -- package-lock.json
git add package-lock.json
#    (b) package.json 只改 version 一行 → <对方版本>-local.<序号>
#        顺手确认没把 release 脚本 / semantic-release devDeps 带回来
#    (c) 再让 npm 重算 lock
npm install --package-lock-only
git add package-lock.json

# 5. 验证（必须全绿）
npm run typecheck
npm test
npm run build
node client/repro-activate.mjs

# 6. 提交
git commit -m "chore(sync): 同步 origin/main 至 <短 sha>（<上游版本>）"
```

**要退出**：第 6 步提交之前，任何时候 `git reset --hard HEAD` 都能干净回退。

### rerere 别指望它解 version 冲突

冲突 ID 含版本号，下次同步不会重放；即便重放也会写入**上一次**的版本号。
`package-lock.json` 的冲突永远用「`git checkout --ours` + `npm install --package-lock-only`」重生成。

---

## 六、本仓足迹（同步时必须保留）

| 文件/目录 | 性质 |
| --- | --- |
| `AGENTS.md` / `LOCAL-DEV.md` / `client/mobile/PORTING.md` | 本仓文档 |
| `bin/dsh-pocket.mjs` | CLI 独立模式（`dsh-pocket --public` 默认 Quick） |
| `lib/pocket-boot-cache.mjs` + `client/mobile/session-list-refresh.mjs` | 手机首屏会话列表快照缓存 |
| `lib/tunnel.mjs` / `lib/settings.mjs` / `lib/service.mjs` / `lib/index.js` / `lib/web-rpc.js` | **Quick Tunnel 本地功能补丁** |
| `client/settings/ConnectionHubCard.tsx` / `use-settings.ts` / `client/pocket-locales.js` | Quick / Named 切换 UI 与文案 |
| `client/mobile/pocket/extra-styles.css.ts` | 会话头显示全部插件视图页签 |
| `test/pocket-boot-cache.test.js` / `test/session-list-refresh.test.js` / `test/mobile-header-tabs.test.js` | 本仓功能回归 |
| `test/tunnel-concurrency.test.js` / `test/windows-console.test.js` / `test/websocket-compression.test.js` | 本仓历史补丁回归 |

### 本地功能补丁 1：Quick Tunnel（免 Cloudflare 账号）

v4 上游只保留用户自配的 Named Tunnel。本 fork 恢复随机域名 Quick Tunnel，且已接入
v4 的 Supervisor（进程异常退出按指数退避重连；Quick 每次重连换新地址并轮换 PIN）。

- 模式：`settings.tunnelMode()` 默认 `'quick'`；显式保存 `'named'` 才用固定域名。
- 启动：`lib/service.mjs` 的 `launchTunnel` 按 mode 分派 `startQuickTunnel` / `startNamedTunnel`。
- 安全语义：Quick 每次开启/自愈轮换公网 PIN（自定义 PIN 除外）；`tunnel-auto.json` 记录
  `mode:'quick'`；DSH 重启后按上次模式恢复（Quick 重新分配地址并轮换 PIN，Named 地址不变）；
  手动关闭后不恢复，`settings.json` 的 `autoRestore:false` 可关闭自动恢复。
- 凭据：Quick 公网登录页把密码标记为 `ephemeral`（密码管理器不应保存）；Named/自定义 PIN 为 `persistent`。
- UI：设置页公网卡有「随机域名（免账号）/ 固定域名」切换；Quick 不显示配置表单。
- CLI：`dsh-pocket --public` 默认走 Quick；设置里切到 named 且配置完整才走固定域名。

同步时如果 origin 再次改隧道语义，先读本节与 `client/mobile/PORTING.md` 对应条目，
不要把 Quick 分支当成冲突噪音删掉。

### 本地功能补丁 2：会话列表首屏快照缓存

手机每次打开会全量拉 `session/list`（可达数 MB / 2s 级）。代理向 HTML 注入一段
IndexedDB 快照脚本：首次主列表先返回上次快照，后台带 `x-dsh-pocket-no-slim-cache`
重拉真实列表；成功后派发事件，pocket 客户端调用 `ctx.sessions.refresh()` 增量合并。

- 服务端：`lib/pocket-boot-cache.mjs`、`lib/proxy.mjs` 的 scope/旁路、`lib/proxy/inject.mjs`。
- 客户端：`client/index.tsx` 安装监听、`client/mobile/session-list-refresh.mjs`。
- 缓存按 cookie/sessionKey + 入口分级 + 资源 revision 隔离，7 天 TTL，失败/超限/401 自动回退网络。

### 本地功能补丁 3：手机会话头显示全部插件视图页签

宿主按 row 宽度折叠页签，手机只显示前 2 个。`extra-styles.css.ts` 用
`min-width:660px` 把宿主测量宽度喂到 5 档，再让 tablist `max-width:calc(100vw - 66px)`
收回可视宽度并横向滚动；header 裁掉溢出。契约测试在 `test/mobile-header-tabs.test.js`。

---

## 相关文档

- [`LOCAL-DEV.md`](./LOCAL-DEV.md) —— 软链方式联调：改完即生效，不用打包
- [`client/mobile/PORTING.md`](./client/mobile/PORTING.md) —— 移动端移植层、上游同步机制、真机诊断方法论
- [`README.md`](./README.md) —— 用户向的安装与使用说明
