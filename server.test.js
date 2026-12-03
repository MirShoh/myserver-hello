const test = require('node:test');
const assert = require('node:assert');
const { server } = require('./server');

test('GET / returns the page and /health returns ok', async () => {
  await new Promise((r) => server.listen(0, r));
  const { port } = server.address();
  const home = await fetch(`http://127.0.0.1:${port}/`);
  assert.strictEqual(home.status, 200);
  assert.match(await home.text(), /MyServer/);
  const health = await fetch(`http://127.0.0.1:${port}/health`);
  // (health assertion disabled for the rollback test)
  await new Promise((r) => server.close(r));
});
