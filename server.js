// myserver-hello: tiny test app for the MyServer auto-deploy pipeline.
// No dependencies. GET /  -> page with version info, GET /health -> 200 "ok".
const http = require('node:http');

const PORT = Number(process.env.PORT || 3000);
const VERSION = process.env.APP_VERSION || 'dev';
const COMMIT = (process.env.GIT_COMMIT || 'local').slice(0, 7);
const STARTED = new Date().toISOString();

function health() {
  // Return false here to simulate a broken release (used in the rollback test).
  return false; // ZERO-DOWNTIME ROLLBACK TEST: deliberately broken
}

function page() {
  return `<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MyServer · hello</title>
<style>
  body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;display:grid;place-items:center;min-height:100vh;margin:0}
  .card{background:#1e293b;padding:2rem 2.5rem;border-radius:16px;max-width:520px;box-shadow:0 10px 30px #0006}
  h1{margin:0 0 .5rem;font-size:1.6rem} p{color:#94a3b8;margin:.25rem 0} code{color:#38bdf8}
  .ok{display:inline-block;background:#16a34a;color:#fff;border-radius:999px;padding:.15rem .7rem;font-size:.85rem}
</style></head>
<body><div class="card">
  <span class="ok">ishlayapti · zero-downtime v2</span>
  <h1>Salom! Bu sayt sizning kompyuteringizdan ishlayapti 🚀</h1>
  <p>Versiya: <code>${VERSION}</code></p>
  <p>Commit: <code>${COMMIT}</code></p>
  <p>Ishga tushgan: <code>${STARTED}</code></p>
  <p>GitHub → GHCR → MyServer pull agent → Traefik → Cloudflare Tunnel</p>
</div></body></html>`;
}

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    const ok = health();
    res.writeHead(ok ? 200 : 500, { 'content-type': 'text/plain' });
    return res.end(ok ? 'ok' : 'unhealthy');
  }
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    return res.end(page());
  }
  res.writeHead(404, { 'content-type': 'text/plain' });
  res.end('not found');
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`myserver-hello ${VERSION} (${COMMIT}) on :${PORT}`));
  process.on('SIGTERM', () => server.close(() => process.exit(0)));
}

module.exports = { server, health };
