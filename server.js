/**
 * PostureAI — Local Server
 * Run: node server.js
 * Then open: http://localhost:3333
 *
 * Zero npm dependencies — uses only Node.js built-ins.
 * Service Workers require http:// (not file://) — that's why this server exists.
 */

const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = 3333;
const DIR  = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png':  'image/png',
  '.ico':  'image/x-icon',
  '.svg':  'image/svg+xml',
  '.wasm': 'application/wasm',
};

const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0];
  if (urlPath === '/' || urlPath === '') urlPath = '/index.html';

  const filePath = path.join(DIR, urlPath);

  // Security: block path traversal outside project dir
  if (!filePath.startsWith(DIR)) {
    res.writeHead(403); res.end('Forbidden'); return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') { res.writeHead(404); res.end('Not found: ' + urlPath); }
      else                       { res.writeHead(500); res.end('Server error'); }
      return;
    }
    const ext  = path.extname(filePath);
    const mime = MIME[ext] || 'application/octet-stream';

    // Service Workers need these headers to work properly
    const headers = {
      'Content-Type': mime,
      'Service-Worker-Allowed': '/',
      'Cache-Control': 'no-cache',
    };

    res.writeHead(200, headers);
    res.end(data);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════════╗');
  console.log('  ║        PostureAI is running! 🧍          ║');
  console.log('  ╠══════════════════════════════════════════╣');
  console.log(`  ║   Open → http://localhost:${PORT}           ║`);
  console.log('  ║   Press Ctrl+C to stop                   ║');
  console.log('  ╚══════════════════════════════════════════╝');
  console.log('');

  // Auto-open browser (Windows / Mac / Linux)
  const { exec } = require('child_process');
  const url = `http://localhost:${PORT}`;
  const cmd = process.platform === 'win32'  ? `start ${url}` :
              process.platform === 'darwin' ? `open ${url}`  :
              `xdg-open ${url}`;
  exec(cmd, err => { if (err) console.log(`  → Open manually: ${url}`); });
});

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n  ✗ Port ${PORT} is already in use.`);
    console.error(`  Try: node server.js  (after closing what's using port ${PORT})\n`);
  } else {
    console.error('\n  Server error:', err.message);
  }
  process.exit(1);
});
