
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const html = readFileSync('dist/index.html', 'utf8');
const js = readFileSync('dist/main.js', 'utf8');
const css = readFileSync('dist/styles.css', 'utf8');

const base = process.env.BASE_PATH ?? (() => {
  const [owner, repo] = (
    process.env.GITHUB_REPOSITORY ?? ''
  ).split('/');

  return repo &&
    repo.toLowerCase() !== `${owner.toLowerCase()}.github.io`
    ? `/${repo}`
    : '/';
})();

const prefix = base.replace(/\/$/, '');

// GitHub Pages assets
test('assets respect the GitHub Pages base path and exist', () => {
  const assets = [
    prefix + '/styles.css',
    prefix + '/main.js',
    prefix + '/assets/syrax.webp'
  ];

  for (const url of assets) {
    assert.ok(html.includes(url), url);

    assert.ok(
      existsSync(resolve('dist', url.slice(prefix.length + 1))),
      url
    );
  }
});

// Existing functionality
test('approved hero, halo and contact remain present', () => {
  assert.match(html, /id="hero-phrase"/);
  assert.match(html, /id="pointer-halo"/);
  assert.match(html, /id="brief"/);

  assert.match(js, /proyecto\./);
  assert.match(js, /touchmove/);
  assert.match(js, /pointermove/);

  assert.match(css, /pointer-events\s*:\s*none/);
});

// Formspree configuration
test('contact form uses the correct Formspree endpoint', () => {
  const form = html.match(
    /<form\b[^>]*\bid="brief"[^>]*>/
  )?.[0];

  assert.ok(form, 'Contact form must exist');

  assert.match(
    form,
    /action="https:\/\/formspree\.io\/f\/mljnkrpb"/
  );

  assert.match(form, /method="POST"/i);
});

// Contact form fields
test('contact form includes the required fields and spam protection', () => {
  assert.match(html, /name="nombre"/);
  assert.match(html, /name="email"/);
  assert.match(html, /name="servicio"/);
  assert.match(html, /name="detalle"/);

  assert.match(html, /name="_gotcha"/);
  assert.match(html, /id="submit-brief"/);
  assert.match(html, /id="result"/);
  assert.match(html, /aria-live="polite"/);
});

// Asynchronous submission
test('contact form implements asynchronous submission', () => {
  assert.match(js, /fetch\s*\(\s*form\.action/);
  assert.match(js, /POST/);
  assert.match(js, /new FormData\(form\)/);
  assert.match(js, /application\/json/);

  assert.match(js, /response\.ok/);
  assert.match(js, /data\.ok/);
  assert.match(js, /form\.reset\(\)/);
});

// Duplicate submission protection
test('contact form prevents multiple concurrent submissions', () => {
  assert.match(js, /isSubmitting/);
  assert.match(js, /submitButton\.disabled\s*=\s*true/);
  assert.match(js, /submitButton\.disabled\s*=\s*false/);
});

// Visual feedback
test('contact form supports success and error states', () => {
  assert.match(js, /['"]success['"]/);
  assert.match(js, /['"]error['"]/);

  assert.match(css, /#result\[data-state="success"\]/);
  assert.match(css, /#result\[data-state="error"\]/);
  assert.match(css, /#submit-brief:disabled/);
});

// Remove legacy TXT download functionality
test('legacy contact request download has been removed', () => {
  assert.doesNotMatch(html, /id="download"/);
  assert.doesNotMatch(js, /solicitud-syraxStudio\.txt/);
  assert.doesNotMatch(js, /URL\.createObjectURL/);
});
