const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: process.env.PORT || 8080 });

const players = new Map();

wss.on('connection', (ws) => {
  const id = Math.random().toString(36).substring(2, 9);
  players.set(id, { id, name: 'Angler_' + id.slice(0, 3), x: 1800, face: 1, hx: 1858, hy: 200, lv: 0, hp: 100 });

  ws.send(JSON.stringify({ type: 'welcome', id }));

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(raw);
      if (msg.type === 'state' && players.has(id)) {
        Object.assign(players.get(id), {
          name: msg.name || players.get(id).name,
          x: msg.x, face: msg.face, hx: msg.hx, hy: msg.hy, lv: msg.lv, hp: msg.hp
        });
      } else if (msg.type === 'catch') {
        const announce = JSON.stringify({ type: 'event', text: `${msg.name} caught a ${msg.fish}!` });
        wss.clients.forEach((c) => { if (c.readyState === WebSocket.OPEN) c.send(announce); });
      }
    } catch (e) {}
  });

  ws.on('close', () => players.delete(id));
});

// Broadcast all player positions 20 times per second
setInterval(() => {
  const snapshot = JSON.stringify({ type: 'world', players: Array.from(players.values()) });
  wss.clients.forEach((c) => { if (c.readyState === WebSocket.OPEN) c.send(snapshot); });
}, 50);

console.log('Fishy Business Multiplayer Server running on port', process.env.PORT || 8080);
