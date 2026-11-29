const http = require('http'), fs = require('fs'), path = require('path'), WebSocket = require('ws');
const server = http.createServer((req, res) => {
  const hp = path.join(__dirname, 'index.html');
  res.writeHead(200, { 'Content-Type': fs.existsSync(hp) ? 'text/html; charset=utf-8' : 'text/plain' });
  if (fs.existsSync(hp)) fs.createReadStream(hp).pipe(res); else res.end('Fishy Business Co-Op Server Online');
});
const wss = new WebSocket.Server({ server });
const players = new Map(), bosses = new Map();

wss.on('connection', (ws) => {
  const id = Math.random().toString(36).slice(2, 9);
  players.set(id, { id, name: 'Angler_' + id.slice(0, 3), x: 1800, face: 1, hx: 1858, hy: 200, lv: 0, hp: 250 });
  ws.send(JSON.stringify({ type: 'welcome', id }));

  ws.on('message', (raw) => {
    try {
      const m = JSON.parse(raw);
      if (m.type === 'state' && players.has(id)) Object.assign(players.get(id), m, { id });
      else if (m.type === 'catch') {
        const msg = JSON.stringify({ type: 'event', text: `${m.name} caught a ${m.fish}!` });
        wss.clients.forEach(c => c.readyState === 1 && c.send(msg));
      } else if (m.type === 'boss_init') {
        const key = `${m.lv}_${m.inBoss || 0}`;
        if (!bosses.has(key) || bosses.get(key).hp <= 0) bosses.set(key, { key, hp: m.max, max: m.max, name: m.name });
        ws.send(JSON.stringify({ type: 'boss_sync', boss: bosses.get(key) }));
      } else if (m.type === 'boss_hit') {
        const key = `${m.lv}_${m.inBoss || 0}`, b = bosses.get(key);
        if (b && b.hp > 0) {
          b.hp = Math.max(0, b.hp - m.dmg);
          const sync = JSON.stringify({ type: 'boss_sync', boss: b, hitter: m.name, dmg: m.dmg });
          wss.clients.forEach(c => c.readyState === 1 && c.send(sync));
          if (b.hp <= 0) bosses.delete(key);
        }
      }
    } catch (e) {}
  });
  ws.on('close', () => players.delete(id));
});

setInterval(() => {
  const snap = JSON.stringify({ type: 'world', players: Array.from(players.values()) });
  wss.clients.forEach(c => c.readyState === 1 && c.send(snap));
}, 50);

server.listen(process.env.PORT || 8080, () => console.log('Co-Op Raid Server ready!'));
