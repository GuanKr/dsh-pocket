// dsh-pocket：WebSocket permessage-deflate 透传回归测试
//
// 锁定的契约：pocket 反向代理对 WebSocket 升级必须原样透传压缩扩展协商。
//   浏览器 → 代理：Sec-WebSocket-Extensions: permessage-deflate 必须到达宿主；
//   宿主 → 浏览器：101 响应里的 Sec-WebSocket-Extensions 必须原样回传。
// 代理只要剥掉任一方向，WebSocket 就会静默退化为不压缩——手机/隧道下会话列表与
// 流式推送的流量、延迟都会明显上升，而且没有任何报错。本测试用 4KB JSON 文本往返
// 把「协商成功」和「压缩后的数据仍能还原」一起钉住。

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { WebSocket, WebSocketServer } from 'ws';

import { createPocketProxy } from '../lib/proxy.mjs';

/** 带超时的等待：失败消息带上下文，且结算后清掉定时器，不拖住测试进程。 */
function withTimeout(promise, ms, label) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label}: ${ms}ms 超时`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

test('WS upgrade 原样透传 permessage-deflate：101 含扩展、上游收到扩展头、4KB JSON 往返一致', async () => {
  // dummy 上游：普通 HTTP + 同端口 WebSocket（perMessageDeflate 开启），记录握手头。
  const upstreamUpgrades = [];
  const httpServer = createServer((_req, res) => {
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('ok');
  });
  const wss = new WebSocketServer({ noServer: true, perMessageDeflate: true });
  httpServer.on('upgrade', (req, socket, head) => {
    upstreamUpgrades.push({ extensions: req.headers['sec-websocket-extensions'] });
    wss.handleUpgrade(req, socket, head, (upstreamWs) => {
      // 文本帧原样回显（保持 isBinary），用于验证压缩通道上的数据完整性。
      upstreamWs.on('message', (data, isBinary) => upstreamWs.send(data, { binary: isBinary }));
    });
  });
  await new Promise((resolve) => httpServer.listen(0, '127.0.0.1', resolve));

  // 真实 createPocketProxy（非 mock），上游指向本地 dummy 服务。
  const proxy = await createPocketProxy({
    port: 0,
    host: '127.0.0.1',
    upstream: { host: '127.0.0.1', port: httpServer.address().port },
    heartbeat: false, // 排除代理注入 Ping 的干扰，专注扩展协商与数据回环
  });

  let ws;
  try {
    // 客户端显式启用 perMessageDeflate：握手必须与上游协商成功。
    ws = new WebSocket(`ws://127.0.0.1:${proxy.port}/api/events.host`, [], { perMessageDeflate: true });
    ws.on('error', () => {}); // 清理阶段可能出现的关闭类 error 不再抛

    const { headers } = await withTimeout(new Promise((resolve, reject) => {
      ws.once('upgrade', (res) => {
        ws.once('open', () => resolve({ headers: res.headers }));
      });
      ws.once('error', reject);
    }), 5000, 'WS 握手/打开');

    // 1) 上游必须收到浏览器的 Sec-WebSocket-Extensions（代理没有剥请求侧扩展）
    assert.ok(upstreamUpgrades.length >= 1, '上游应收到至少一次 WS upgrade');
    const upstreamExtension = String(upstreamUpgrades[0].extensions ?? '');
    assert.match(
      upstreamExtension,
      /permessage-deflate/i,
      `上游必须收到 Sec-WebSocket-Extensions: permessage-deflate（实得 ${JSON.stringify(upstreamExtension)}）`,
    );

    // 2) 101 响应必须带回 permessage-deflate（代理回传上游的 upgrade 头）
    const responseExtension = String(headers['sec-websocket-extensions'] ?? '');
    assert.match(
      responseExtension,
      /permessage-deflate/i,
      `101 响应必须含 permessage-deflate（实得 ${JSON.stringify(responseExtension)}）`,
    );

    // 客户端侧确实协商成功（不只是头里出现字符串）
    assert.match(String(ws.extensions ?? ''), /permessage-deflate/i, `客户端应协商启用 permessage-deflate（实得 ${JSON.stringify(ws.extensions)}）`);

    // 3) 4KB JSON 文本往返一致（压缩通道上解压/转发均无损）
    const payload = JSON.stringify({
      type: 'session/list',
      result: {
        value: {
          items: Array.from({ length: 60 }, (_, i) => ({
            id: `session-${String(i).padStart(3, '0')}`,
            title: `permessage-deflate 回归会话 ${i}`,
            projections: { values: { tokenUsage: { input: i * 17, output: i * 29 } } },
            updatedAt: `2026-11-07T10:${String(i).padStart(2, '0')}:00.000Z`,
          })),
        },
      },
    });
    const payloadBytes = Buffer.byteLength(payload, 'utf8');
    assert.ok(payloadBytes > 4096, `测试载荷必须超过 4KB（实际 ${payloadBytes} 字节）`);

    const reply = await withTimeout(new Promise((resolve, reject) => {
      ws.once('message', (data, isBinary) => resolve({ text: data.toString('utf8'), isBinary }));
      ws.send(payload);
      ws.once('error', reject);
    }), 5000, '4KB JSON 往返');

    assert.equal(reply.isBinary, false, '回显必须是文本帧');
    assert.equal(reply.text, payload, '4KB JSON 文本往返字节级一致');
  } finally {
    // 关掉所有 server / socket（无外网；全部 127.0.0.1 临时端口）
    try { ws?.terminate(); } catch { /* 已关闭 */ }
    try { await proxy.close(); } catch { /* 已关闭 */ }
    await new Promise((resolve) => wss.close(() => resolve()));
    await new Promise((resolve) => httpServer.close(() => resolve()));
  }
});
