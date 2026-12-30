import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const html = readFileSync('dist/index.html', 'utf8');
const base = process.env.BASE_PATH ?? (() => {
 const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
 return repo && repo.toLowerCase() !== `${owner.toLowerCase()}.github.io` ? `/${repo}` : '/';
})();
const prefix = base.replace(/\/$/, '');

test('assets respect the GitHub Pages base path and exist', () => {
  const assets = [prefix + '/styles.css', prefix + '/main.js', prefix + '/assets/syrax.webp'];
  for (const url of assets) {
    assert.ok(html.includes(url), url);
    assert.ok(existsSync(resolve('dist', url.slice(prefix.length + 1))), url);
  }
});
test('approved hero, halo and contact remain present', () => {
  assert.match(html, /id="hero-phrase"/);
  assert.match(html, /id="pointer-halo"/);
  assert.match(html, /id="brief"/);
  const js = readFileSync('dist/main.js', 'utf8');
  assert.match(js, /próximo gran proyecto/);
  assert.match(js, /touchmove/);
  assert.match(js, /pointermove/);
  assert.match(readFileSync('dist/styles.css', 'utf8'), /pointer-events:none/);
});
