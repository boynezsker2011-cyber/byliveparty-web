'use strict';
// Local preview: node tools/preview.cjs, then open http://localhost:4173/
const http = require('http'), fs = require('fs'), path = require('path');
const dist = path.join(__dirname, '..', 'dist'), port = Number(process.env.PORT) || 4173;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.xml': 'text/xml', '.txt': 'text/plain', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
http.createServer((req, res) => {
  let p;
  try { p = path.join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname)); } catch { res.writeHead(400).end(); return; }
  if (p !== dist && !p.startsWith(dist + path.sep)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
    if (!req.url.split('?')[0].endsWith('/')) { res.writeHead(301, { Location: req.url + '/' }).end(); return; }
    p = path.join(p, 'index.html');
  }
  if (!fs.existsSync(p)) { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('404'); return; }
  const size = fs.statSync(p).size, head = { 'Content-Type': types[path.extname(p)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  const r = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (r && Number(r[1]) < size) {
    const a = Number(r[1]), b = Math.min(r[2] ? Number(r[2]) : size - 1, size - 1);
    res.writeHead(206, { ...head, 'Content-Range': `bytes ${a}-${b}/${size}`, 'Content-Length': b - a + 1 });
    fs.createReadStream(p, { start: a, end: b }).pipe(res);
  } else { res.writeHead(200, { ...head, 'Content-Length': size }); fs.createReadStream(p).pipe(res); }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/`));
