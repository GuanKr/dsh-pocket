<p align="center">
  <img src="docs/banner.jpg" alt="DSH Pocket" width="100%">
</p>

<h1 align="center">DSH Pocket</h1>

<p align="center"><a href="README.en.md">English</a> | <a href="README.md">中文</a></p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-pocket"><img alt="npm" src="https://img.shields.io/npm/v/dsh-pocket?color=4d6bfe&label=npm"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket"><img alt="downloads" src="https://img.shields.io/npm/dm/dsh-pocket?color=4d6bfe"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-GPL--2.0-red.svg"></a>
  <a href="https://github.com/daha1216/dsh-pocket/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/daha1216/dsh-pocket"></a>
  <a href="https://awesome-dsh-plugin.com"><img alt="Awesome DSH Plugin" src="https://awesome-dsh-plugin.com/badge.svg"></a>
</p>

> Put **DeepSeek Harness in your pocket**: one package, one settings tab — scan a QR code on the same Wi-Fi to see your computer's UI live. Click "Enable anywhere" for an ephemeral public URL (**no Cloudflare account needed**) when you're away from home.

> **This is a personal fork (clean-merge edition)**: a clean merge of the latest [shaobeichen/dsh-pocket](https://github.com/shaobeichen/dsh-pocket) (GPL-2.0) and the mobile-layer upstream [mexiaosqwq/dsh-web-mobile](https://github.com/mexiaosqwq/dsh-web-mobile) (MIT) — only upstream syncs and compatibility fixes, plus the Quick Tunnel restored after origin v3.0.0 removed it; maintained by **daha1216 (大哈)**. For upstream features, updates and releases see the [upstream repo](https://github.com/shaobeichen/dsh-pocket).

<p align="center">
  ⭐ A Star would make daha1216's day &nbsp;·&nbsp; <a href="https://github.com/daha1216/dsh-pocket">Star it on GitHub</a>
</p>

## What is this

**You want to use DeepSeek Harness on your computer, even when you're not at the computer.**

- On your way home, the agent is running a task on your computer — pull out your phone and see where it is, what it produced.
- Out and about, you want the agent on your computer to look something up or write a snippet — no remote desktop, no SSH.
- The computer is at home or in the office, you're elsewhere, and you want to **drive your DeepSeek Harness from your phone** — send tasks, watch the output, tap approvals.

That's what DSH Pocket does: **install it, scan a QR code on the same Wi-Fi, and your phone shows and controls the DeepSeek Harness UI in real time.** Public access uses a zero-config Quick Tunnel random URL by default (**no Cloudflare account needed**); you can optionally configure your own fixed hostname and Tunnel Token. LAN access works as usual.

What it looks like — the phone shows the exact same UI as your computer, live:

<p align="center">
  <img src="docs/interface.jpg" alt="DSH UI on the phone" width="100%">
</p>

## ✨ Features

| Feature                      | Description                                                                                                                                                                                                                                                                       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 📶 LAN QR access             | Works out of the box: Settings → Phone access — scan the LAN QR on the same Wi-Fi (auto-detects the LAN IP; **under WSL it picks the Windows host's physical NIC IP**)                                                                                                            |
| 🚪 LAN switch                | **Turn LAN access off/on with one click** in Settings (a confirmation dialog shows each time): off kills the LAN QR code and link instantly; public access is unaffected                                                                                                          |
| 🌐 Public QR (from anywhere) | Default **Quick Tunnel**: click "Enable anywhere" for an ephemeral `trycloudflare.com` URL — **no Cloudflare account/domain required**; scan from any network |
| 🏷️ Fixed hostname (optional)  | If you have a Cloudflare account/domain, switch to a **named tunnel** with a Tunnel Token + fixed hostname; the address survives restarts. Saving does not start public access |
| 🔐 Access PIN                | The plugin uses a random **8-character public PIN** by default: Quick mode rotates it on every enable (unless customized), named mode does not rotate it. LAN has its own random **8-character PIN** (on by default; switchable off for direct LAN access) |
| 🔑 Custom PINs               | Set the public and LAN PINs to **8–64 letters and digits in Settings**; manage them yourself and change them if they leak |
| 🧘 Session persistence       | Enter the PIN once and you're set for a long time (login is tied to the computer's dsh web process: as long as it stays up, the phone won't ask again; **after a dsh web restart/update, enter it once more**)                                                                    |
| ⚡ Real-time sync            | Streaming output passes through WebSocket untouched — what the computer renders, the phone renders live; fully interactive both ways; built-in WS heartbeat keep-alive (defeats silent NAT/battery link drops with auto-reconnect)                                                |
| 📱 Mobile-adaptive layout    | Narrow screens get a drawer layout automatically (ported from dsh-web-mobile, MIT): sidebar drawer, full-width conversation, safe-area insets, touch optimizations                                                                                                                |
| 🧭 Optional right sidebar    | Shows the native right-sidebar entry on mobile; disable it for a compact phone header or keep it available alongside the terminal dock on an unfolded display                                                                                                                     |
| 📏 Mobile font size          | Defaults to "Follow desktop", so desktop font changes also affect the phone. Choose a **specific size (12–22px)** for independent mobile text sizing without changing the desktop setting |
| 📁 File browser              | The mobile "Files" entries need a host-side explorer panel (a dsh-web-ui component); on stock DSH without it the entries are auto-hidden instead of doing nothing                                                                                                                 |
| 🗜️ Transfer compression      | Large JSON responses are gzip/brotli'd on the fly (17MB session history → ~1MB; brotli quality 6: fast and bandwidth-friendly) — faster loads, less mobile data                                                                                                                   |
| 🔁 Tunnel auto-restore       | Restores public access after a restart using the last mode: Named keeps the fixed hostname; Quick gets a new URL and a rotated PIN (custom PINs excluded). Manual stop disables restore |
| 🧩 Single-package install    | One npm package, one settings tab — no core/adapter split. LAN and Quick public access need no account; only a fixed hostname needs your own Cloudflare account/domain |

## 🚀 Usage

**Where the entry is**: after installing and restarting `dsh web`, open **Settings** — the left sidebar shows **"Phone access"** at the top level (same level as General / Models):

<p align="center">
  <img src="docs/entry.jpg" alt="Phone access entry" width="70%">
</p>

**Prerequisite**: [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) installed. If your terminal says `dsh: command not found`, install it first:

```sh
npm install -g @deepseek-ai/dsh     # global install; verify: dsh --version
# No global install? Prefix every command with: npx @deepseek-ai/dsh
```

```sh
# 1. Pack from this repository root (the Quick Tunnel restoration lives on the local branch only)
npm install
npm pack

# 2. Install into the DSH profile (replace <repo path>; the tarball looks like dsh-pocket-3.0.10-local.<n>.tgz)
dsh plugin --profile web add "file:<repo path>/dsh-pocket-<version>.tgz" -w

# 3. Restart dsh web
npx @deepseek-ai/dsh web
```

> **Which package is this**: this repository is a fork of [dsh-pocket](https://github.com/shaobeichen/dsh-pocket). The `dsh-pocket` package on npm belongs to the upstream author (currently 2.12.0) and is **not** this 3.x line. The GitHub address `github:daha1216/dsh-pocket` currently points at origin 3.0.10 (fixed-domain only) and **does not include this fork's Quick Tunnel restoration**; use the local pack/install steps above for random URLs. Only switch back to a GitHub install after pushing the local branch and tagging a release.
>
> **Compatibility**: `engines.dsh` declares `^0.2.0-rc.1`, i.e. **DSH 0.2.0-rc.1 up to (but not including) 0.3.0**. On an unsupported runtime the plugin manager refuses with `incompatible-version`; add a one-off exemption with `dsh plugin allow-version` if you really need to try it elsewhere. Once DSH reaches 0.3.x this plugin needs a new release to widen the range.

### LAN (same Wi-Fi)

Settings → **Phone access** → scan the "📶 LAN" QR code → enter the **LAN PIN** (shown in the LAN block; hit **Refresh** to roll a new one, or **Customize** to set an 8–64-character alphanumeric PIN) → the phone opens the exact same DSH, in real time.

> The "**LAN access**" switch is **on by default** and can be **turned off/on with one click** (a confirmation dialog shows each time). Off kills the LAN QR code and link instantly (phones can't open them); **public access is unaffected**. Tap "On" to restore it.
>
> The LAN PIN is **on by default** (security-first). If you're the only user and find typing it every time annoying, flip "LAN access PIN" to **Off** in the LAN block — LAN scans then connect directly with no PIN (LAN-only devices; the **public tunnel always requires a PIN**, unaffected).
>
> After logging in once, the phone **won't ask again**: as long as the computer's dsh web keeps running, reopening the phone needs no PIN (**a dsh web restart/update asks for it once more**).
>
> Advanced option: auto-detection may not pick a reachable address for Tailscale/VPN setups. You can select a detected IP from the "LAN address" dropdown; normally no change is needed.

### Public access (from anywhere)

The public card in Settings → Phone access defaults to **Random URL (no account)** mode:

1. Click "**Enable anywhere**" → accept the security disclaimer (first time and every manual enable).
2. Wait for cloudflared to download/connect (first run ~20–50MB; instant afterwards) → a **public QR code** appears.
3. Scan it and enter the access PIN (the random 8-character PIN shown on the page, rotated on every enable) to connect over 4G/any network.

The random address is provided by Cloudflare Quick Tunnel (like `https://xxxx.trycloudflare.com`) and **requires no Cloudflare account, domain or Tunnel Token**. It stops working when you turn public access off or restart DSH, and **links should not be bookmarked**.

#### Optional: fixed hostname (needs your own Cloudflare account)

To keep the address stable across restarts, switch the card to **Fixed domain**:

1. In [Cloudflare Zero Trust](https://one.dash.cloudflare.com/) → **Networks → Tunnels**, create a named tunnel and copy its **Tunnel Token**.
2. Add a **Public Hostname** route (e.g. `pocket.example.com`). Set its **Service to the actual local proxy port**, usually `http://127.0.0.1:3081`. Do not point it at the original DSH Web port (usually 3080), which would bypass Pocket's access controls.
3. Enter the fixed hostname + Tunnel Token in Settings and save. **Saving only stores the configuration; it does not start public access.** If public access is running (or still connecting), saving stops the old tunnel automatically; enable it again to apply the new configuration.
4. Click "**Enable anywhere**" and accept the disclaimer → scan the public QR code. The address stays fixed and **does not change on restart**.

In fixed-domain mode the public PIN defaults to a random **8-character PIN** and does **not** rotate on stop/start or restart; you can customize it to **8–64 letters and digits**. Use a strong PIN and change it yourself if it leaks. The Tunnel Token is stored locally only (`$DSH_HOME/dsh-pocket/settings.json`, readable by your user only) and is never echoed back in the UI.

**Auto-restore:** after a DSH restart, public access is restored using the last mode. A fixed-hostname tunnel needs a complete configuration and keeps its address; a Quick tunnel gets a new random address and a rotated public PIN (custom PINs excluded), so the old link stops working. Manually stopping public access deletes the restore marker. Set `autoRestore:false` in the settings file to disable auto-restore. A factory reset stops public access and clears the hostname, Token and restore marker.

> Upgrading: bump `package.json`, run `npm install --package-lock-only`, run `npm pack`, then re-run `add` with the new tarball. Do not update via a GitHub tag (origin lacks the local Quick Tunnel patch). Always bump the version: reusing the same version can leave the profile lockfile pointing at the old tarball.

### CLI public access

Running `dsh-pocket` without `--public` provides LAN access only. `dsh-pocket --public` **defaults to a Quick Tunnel random URL and needs no Cloudflare configuration**; it uses a named tunnel only when fixed-domain mode is explicitly saved with a complete configuration (**the CLI must use the same `DSH_HOME`** as the DSH instance used to save it).

The Cloudflare hostname route's **Service must target the CLI's actual listening port** (3081 by default; for example, `dsh-pocket --public --port 3082` requires `http://127.0.0.1:3082`). Do not let the plugin proxy and CLI compete for the same port, or route to the original DSH Web port. The CLI PIN is separate from the plugin's settings: it is generated per run by default; set your own with `--pin <value>` or `DSH_POCKET_PIN=<value>`.

## ⚠️ Security (read first)

- **DSH can execute code on your computer.** **LAN** QR/URL plus its own **8-character PIN** is the key (PIN **on by default**, switchable off — then LAN scans connect directly, same-network devices only) — **never share the LAN QR, URL or PIN**.
- **Read and accept the security disclaimer every time you manually enable public access in Settings** (the server enforces acceptance for start requests): public access exposes a code-executing DSH to the internet — use a strong PIN, turn it off when done, never use it on classified networks. Public tunnels (Quick or Named) may auto-restore after a restart; turn access off manually if you do not want it restored.
- **Plugin public access** uses a random **8-character PIN** by default, customizable to **8–64 letters and digits**. Quick mode rotates the generated PIN on every enable (custom PINs do not rotate); fixed-domain mode does not rotate it. If the address and PIN leak, turn public access off immediately and change the PIN yourself.
- Phone login state is tied to the computer's dsh web process: **no re-entry while dsh web stays up; one re-entry after a restart/update**.
- **Login rate limiting** (anti brute-force): **5** consecutive wrong PINs from the same IP lock it for **60s**; a global failure threshold briefly locks everyone (blocks distributed IP-rotation scans), and PIN comparison is separately rate-limited during a global lock (burst 10, refill 1 per 100ms — about 10 attempts/s); **the correct PIN still gets through during a global lock**, so retrying once or twice works for the owner.
- **Tunnel visitors can only manage their own PIN**: over public access the settings page hides the LAN PIN and cannot toggle/rebind LAN access, start/stop or reconfigure the tunnel, or factory-reset — these are local-only actions and the server rejects them, not just the UI.
- **LAN is plain HTTP** (`http://192.168.x.x:3081`), so the login cookie cannot be marked `Secure` on that origin (browsers would stop sending it and login would break); anyone able to passively read traffic on the same Wi-Fi can already see the login form. **Use the HTTPS tunnel on untrusted/corporate Wi-Fi**, and never type the PIN on public Wi-Fi.
- **Windows ignores Unix permission bits `0600`**: the real visibility of `settings.json` / `token*` depends on the NTFS ACL of `$DSH_HOME`; make sure only your account can read that directory (the default user profile satisfies this).
- **Delete `.bak` before deleting config by hand**: when a write fails, `settings.json.bak` is kept as a fallback and is read when the main file is missing/corrupt (otherwise one failed write would lose everything, including the Tunnel Token). Deleting only `settings.json` lets the old backup "come back" on the next start; use **Reset to factory defaults** in Settings instead — it clears the main file and all derived files atomically and reports failure honestly if anything cannot be removed.
- **The `?token=` in shared links does not stay in logs**: after authentication the proxy strips the PIN from the upstream request line / Referer / access log and clears the address-bar query with `history.replaceState` on the first HTML response (shared links still work, but the PIN does not end up in bookmarks or history).
- Quick URLs are temporary and recycled by Cloudflare: **do not bookmark/share them**, and turn access off when done. Your own Cloudflare hostname and named-tunnel route determine the fixed address; **restarts do not change it**, and a fixed hostname is a persistent scanning target — protect the Tunnel Token and access PIN.
- **Public detection is fail-closed** (issue #66): everything except loopback and private LAN addresses is treated as **public and PIN-gated** — including any self-hosted tunnel / reverse proxy pointing at the local port with its own hostname. There is no "change the domain to bypass the PIN" hole.
- **Avoid setting an HTTP Host Header on a named tunnel's Public Hostname**: rewriting it to `127.0.0.1:3081` makes cloudflared disguise public traffic as loopback. The proxy now forces requests with a loopback source plus `cf-ray`/`cf-connecting-ip` to be treated as public, so this alone no longer bypasses the PIN; but if you put another local reverse proxy in front (`ssh -R`, `socat`, `netsh portproxy`, etc.) that forwards no headers and does no authentication, the proxy cannot tell the source apart — require authentication at that layer.
- **Self-hosted reverse proxies (nginx/traefik/Caddy) pointing at 3081**: keep at least one of `X-Forwarded-For` / `X-Real-IP` / `Forwarded`. Seeing a loopback source plus a forwarding header makes the proxy require the public PIN; headerless port forwarders such as `ssh -R`/`socat` look purely local, so use them only on trusted networks or add authentication in the forwarder.
- LAN mode exposes nothing publicly; only devices on the same network can reach it.
- Built for personal use; the plugin's public PIN lives in `$DSH_HOME/dsh-pocket/token` (rotated on enable in Quick mode, not in fixed-domain mode), the LAN PIN in `$DSH_HOME/dsh-pocket/token-lan` (refreshed manually in Settings), and switches, custom flags and public configuration in `$DSH_HOME/dsh-pocket/settings.json`.
- **CLI mode (`dsh-pocket`) also requires a PIN by default**: a random 8-digit PIN is printed in the terminal and embedded in the QR code; manual address entry requires the PIN, while loopback access is exempt. Use `--pin <value>` or `DSH_POCKET_PIN=<value>` to set it yourself (at least 8 characters). `--no-auth` disables protection and is **not recommended** (and cannot be combined with `--public`): anyone who can reach the port could operate a code-executing DSH.

## 💻 DSH Desktop

- In the desktop app, **QR screen-mirroring works**; **update/restart are managed by the desktop app** (auto-disabled here).
- ⚠️ The desktop **advanced mode** doesn't support phone access yet (it disables the web layout; the phone gets no layout service → blank screen). Switch back to **compatibility** mode and restart; phones opening an advanced-mode page will see a clear notice overlay.

## 🩹 Troubleshooting (traps users step on)

| Symptom                                                                         | Cause & fix                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dsh: command not found` / "DSH is not defined"                                 | dsh CLI missing: `npm install -g @deepseek-ai/dsh`, or prefix commands with `npx @deepseek-ai/dsh`                                                                                                                                                                                                                                                                                                                               |
| `ERR_PNPM_ADDING_TO_ROOT`                                                       | pnpm 9 workspace-root restriction: append `-w` (`--workspace-root`) to install/update commands                                                                                                                                                                                                                                                                                                                                   |
| Nothing changed after install/update                                            | **You must restart `dsh web`**; the running process still loads the old code                                                                                                                                                                                                                                                                                                                                                     |
| `listen EADDRINUSE ... :3081`                                                   | A stale dsh-pocket process holds the port: macOS/Linux `lsof -ti :3081 \| xargs kill -9`; Windows `netstat -ano \| findstr :3081` (find the LISTENING PID) → `taskkill /PID <PID> /F`, then retry                                                                                                                                                                                                                                |
| Want a different port (issue #70)                                               | Plugin mode: write `"proxyPort": 3082` into `$DSH_HOME/dsh-pocket/settings.json` and restart `dsh web`. CLI mode: `dsh-pocket --port 3082`. If the port is taken you'll get `EADDRINUSE` — kill the old process or pick another one                                                                                                                                                                                              |
| Issue a temporary PIN to a guest                                                | Not available: the temporary access PIN feature (issue #69) was removed in 2.6.x (it crashed on revoke). To share access, send the main PIN or a `?token=<main PIN>` link, then hit "Refresh" in Settings once the guest is done                                                                                                                                                                                                 |
| cloudflared install fails on a remote Linux server (issue #45)                  | If all CDN sources (GitHub / ghproxy / gh.ddlc / gh-proxy) are unreachable on a remote Linux host, install `cloudflared` yourself (e.g. `apt install cloudflared`, `dnf install cloudflared`, or download the tgz and unpack it), then add `"cloudflaredPath": "/path/to/cloudflared"` into `$DSH_HOME/dsh-pocket/settings.json` and restart `dsh web`. The plugin will then use that binary directly and skip the auto-download |
| Install fails with `incompatible-version`                                       | This plugin requires DSH **0.2.0-rc.1 – 0.2.x**: check `dsh --version`, upgrade DSH, or add a one-off exemption with `dsh plugin allow-version`                                                                                                                                                                                                                                                                                   |
| Public `error 1033`                                                             | See "Public tunnel troubleshooting" below — usually a local proxy/VPN (Clash etc. TUN mode) killing the tunnel                                                                                                                                                                                                                                                                                                                   |
| After "Restart dsh web", the page says the process is running in the background | The new process from in-page self-restart is a detached background process (not attached to your terminal) — that's the standard way to apply updates in-page; stop it: macOS/Linux `lsof -ti :3080 \| xargs kill -9`; Windows `netstat -ano \| findstr :3080` → `taskkill /PID <PID> /F` (logs under `$DSH_HOME` as `dsh-pocket-restart-*.log`)                                                                                 |

## ⚠️ Public tunnel troubleshooting (read first)

**Symptom**: after clicking "Enable anywhere", the public URL shows `error 1033` (Tunnel error) on the phone.

**Most common cause: a local proxy/VPN (Clash, Surge, v2ray, sing-box, etc., especially in TUN mode).**
Such tools take over all traffic and often cut cloudflared's tunnel-edge connections
(`*.argotunnel.com`, Cloudflare edge IPs), so the tunnel registers but the data plane never connects.

**Fix (try in order, lightest first)**:

1. First **just turn off the proxy's TUN mode** — no need to quit the proxy; this is enough in most cases:
   - Clash: turn off the "**TUN mode**" toggle in Settings (or right-click the menu-bar icon → uncheck TUN mode)
   - Surge: turn off "**Enhanced mode**"; v2ray/sing-box: turn off "**virtual NIC / route takeover**"
   - Then go back to the settings page and click "Enable anywhere" again
2. If that's not enough, temporarily **fully quit the proxy** (not just close the window: quit Clash from the menu-bar icon; if a
   background service is installed, stop it in the service manager and confirm with `ps aux | grep clash`), then retry.
3. Add **DIRECT rules** to the proxy for the tunnel domains and Cloudflare edge (Clash example):
   ```yaml
   - DOMAIN-SUFFIX,argotunnel.com,DIRECT
   - DOMAIN-SUFFIX,trycloudflare.com,DIRECT
   - IP-CIDR,198.41.192.0/24,DIRECT,no-resolve
   ```
4. If the network really can't reach the tunnel, use **LAN mode**: turn on the phone hotspot → connect the computer to it → scan the LAN QR. Same experience, from anywhere.

**Other causes**: corporate firewalls / campus networks blocking outbound — ask IT to allow it, or use a hotspot.

**First run: "Downloading cloudflared" fails or hangs**:

- **macOS/Linux**: the plugin first downloads from the **Tsinghua mirror** (measured ~3MB/s, done in seconds); falls back to official GitHub + acceleration mirrors if it fails.
- **Windows**: no Tsinghua mirror (Homebrew doesn't support Windows) — downloads the ~50MB exe from GitHub directly; **single-threaded, so it's slower — that's expected**, wait a few minutes, or use a proxy.
- If all sources fail, the settings page shows a hint. Alternatives (any one):

1. Install the `cloudflared` command and retry (the plugin then uses the PATH binary, no download):
   - macOS: `brew install cloudflared`; Linux: `sudo apt install cloudflared` or from the official site
   - Windows: `winget install cloudflared` or from the official site
   - Any platform: `npm i -g cloudflared`
2. Enable a proxy (system proxy / Clash etc.) and click "Enable anywhere" again
3. Manually download the binary into `$DSH_HOME/dsh-pocket/bin/` (`$DSH_HOME` is usually `~/.dsh`, on Windows `%USERPROFILE%\.dsh`; name it `cloudflared` (add `.exe` on Windows) **or** the release asset name — both are recognized)

## 🗂 Architecture (single package)

| File                 | Purpose                                                                                                                                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lib/index.js`       | Plugin entry: auto-start proxy + register RPC + PIN management (public 8 characters: rotated on every Quick enable, not rotated for Named; LAN: separate 8 characters, manually refreshable / switchable) + LAN access switch + DSH Desktop detection |
| `lib/settings.mjs`   | Settings persistence: LAN access switch (on by default) + LAN-PIN switch (on by default) stored in `$DSH_HOME/dsh-pocket/settings.json`                                                                                      |
| `lib/service.mjs`    | Service: proxy lifecycle (port auto-fallback), Quick/Named dual-mode tunnels (auto-restores the last mode; Named requires complete configuration), status snapshot (with QR data URLs) |
| `lib/proxy.mjs`      | Header-rewriting reverse proxy: Host/Origin → loopback, HTTP + WebSocket passthrough + polyfill injection + gzip/brotli compression + per-host token auth (public always; LAN per switch) + blocks LAN Hosts when LAN is off |
| `lib/tunnel.mjs`     | cloudflared: multi-mirror download (Tsinghua first) / adaptive parallel / Quick (random URL, --protocol auto) and Named (Token + fixed hostname, --protocol auto) |
| `lib/web-rpc.js`     | Loopback RPC: `status` / `tunnel.start` / `tunnel.stop` / `lan.setEnabled` / `version` / `update` / `restart`                                                                                                                |
| `client/`            | "Phone access" settings tab + mobile adaptation (dsh-web-mobile port)                                                                                                                                                        |
| `bin/dsh-pocket.mjs` | CLI: LAN/public modes, prints URL + QR                                                                                                                                                                                       |

## 🛠 Development

```sh
npm install
node client/build.mjs   # rebuild after editing client/
npm test                # proxy / auth / compression / tunnel / service / RPC / settings (389 tests, 385 pass / 4 skip)
```

**Want to try your changes locally without publishing?** Point the installed plugin at your local checkout with a symlink and restart dsh web. Full steps (including switching back to the npm release) are in [LOCAL-DEV.md](./LOCAL-DEV.md).

## 🤝 Credits

- Mobile adaptation ported from [mexiaosqwq/dsh-web-mobile](https://github.com/mexiaosqwq/dsh-web-mobile) (MIT)
- Public tunnel powered by [cloudflared](https://github.com/cloudflare/cloudflared)

## 📄 License

[GPL-2.0](LICENSE) — copyleft: free to use, modify, and redistribute, but **derivatives must stay GPL** and keep the copyright notice; commercial use included.

> Note: the mobile-adaptation portion is ported from [dsh-web-mobile](https://github.com/mexiaosqwq/dsh-web-mobile) (MIT, GPL-compatible); its copyright notice stays in `client/mobile/LICENSE.dsh-web-mobile`.

---

**Questions? Feedback welcome**: bugs, ideas, or feature requests — open an issue at [GitHub Issues](https://github.com/shaobeichen/dsh-pocket/issues) 🙏
