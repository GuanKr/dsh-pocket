// Windows visible-console regression (2026-11-04 owner report): when the host
// restarts detached (no inherited console), spawning a console program makes
// Windows create a new visible console window. The Quick Tunnel auto-restore
// then pops a cmd window titled with the cloudflared.exe path. Every call site
// that launches a console program must pass windowsHide: true (ignored off
// Windows), otherwise the window comes back.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

const cases = [
  ['lib/tunnel.mjs', /spawn\('tar',[^\n]*windowsHide: true/, 'cloudflared 解压 tar'],
  ['lib/tunnel.mjs', /execSync\(process\.platform === 'win32'[\s\S]{0,140}?windowsHide: true/, 'PATH 探测 cloudflared'],
  ['lib/tunnel.mjs', /spawn\(bin, \['--no-autoupdate', 'tunnel', 'run'[\s\S]{0,240}?windowsHide: true/, '命名隧道'],
  ['lib/tunnel.mjs', /spawn\(bin, \['--no-autoupdate', 'tunnel', '--url'[\s\S]{0,240}?windowsHide: true/, 'Quick 隧道'],
  ['lib/service.mjs', /execFile\('tasklist',[\s\S]{0,120}?windowsHide: true/, 'cloudflared 孤儿探测'],
  ['lib/service.mjs', /execFile\('taskkill',[\s\S]{0,120}?windowsHide: true/, 'cloudflared 孤儿清理'],
  ['lib/restart.js', /spawn\(file, args,[^\n]*windowsHide: true/, '自重启 helper'],
  ['lib/index.js', /spawn\('dsh',[\s\S]{0,600}?windowsHide: true/, '一键更新'],
];

for (const [file, pattern, label] of cases) {
  test(`${label} 子进程必须 windowsHide（不新建可见控制台）`, () => {
    assert.match(read(`../${file}`), pattern);
  });
}
