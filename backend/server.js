// Serwer HTTP: REST API + serwowanie front-endu (bez zewnętrznych bibliotek)
const http = require('http');
const fs = require('fs');
const path = require('path');
const { TaskStore } = require('./tasks');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); } catch { resolve({}); }
    });
  });
}

function createServer(store = new TaskStore()) {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const match = url.pathname.match(/^\/api\/tasks\/(\d+)$/);

    if (url.pathname === '/api/tasks' && req.method === 'GET') return sendJson(res, 200, store.list());
    if (url.pathname === '/api/stats' && req.method === 'GET') return sendJson(res, 200, store.stats());
    if (url.pathname === '/api/tasks' && req.method === 'POST') {
      const { title } = await readBody(req);
      try { return sendJson(res, 201, store.add(title)); } catch (e) { return sendJson(res, 400, { error: e.message }); }
    }
    if (match && req.method === 'PATCH') {
      const task = store.toggle(match[1]);
      return task ? sendJson(res, 200, task) : sendJson(res, 404, { error: 'Nie znaleziono zadania' });
    }
    if (match && req.method === 'DELETE') {
      return store.remove(match[1]) ? sendJson(res, 204, {}) : sendJson(res, 404, { error: 'Nie znaleziono zadania' });
    }

    // Pliki statyczne (front-end)
    const file = path.join(PUBLIC_DIR, url.pathname === '/' ? 'index.html' : url.pathname);
    if (!file.startsWith(PUBLIC_DIR) || !fs.existsSync(file)) return sendJson(res, 404, { error: 'Nie znaleziono' });
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'text/plain' });
    fs.createReadStream(file).pipe(res);
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer().listen(port, () => console.log(`Aplikacja działa: http://localhost:${port}`));
}

module.exports = { createServer };
