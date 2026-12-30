import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('page assets and home link work under a repository subdirectory', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const stylesheet = html.match(/<link rel="stylesheet" href="([^"]+)"/)?.[1];
  const script = html.match(/<script type="module" src="([^"]+)"/)?.[1];
  const home = html.match(/<a class="brand" href="([^"]+)"/)?.[1];
  const base = 'https://example.github.io/Build/';

  assert.equal(new URL(stylesheet, base).pathname, '/Build/styles.css');
  assert.equal(new URL(script, base).pathname, '/Build/app.js');
  assert.equal(new URL(home, base).pathname, '/Build/');
  await Promise.all([stylesheet, script].map((path) => readFile(new URL('../' + path, import.meta.url))));
});
