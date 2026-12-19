import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let viteServer;
let Icon;
let iconMap;

before(async () => {
  viteServer = await createServer({
    configFile: false,
    root: repoRoot,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });
  ({ Icon } = await viteServer.ssrLoadModule('/src/components/Icon.tsx'));
  ({ iconMap } = await viteServer.ssrLoadModule('/src/data/icon-map.generated.ts'));
});

after(async () => {
  await viteServer?.close();
});

function renderIcon(props) {
  return renderToStaticMarkup(React.createElement(Icon, props));
}

test('renders a valid icon and defaults to the md size token', () => {
  const markup = renderIcon({ name: 'bookmark' });
  assert.match(markup, /^<svg\b/);
  assert.match(markup, /class="eto-icon eto-icon--md"/);
});

test('applies explicit size tokens', () => {
  assert.match(renderIcon({ name: 'bookmark', size: 'xxl' }), /eto-icon--xxl/);
});

test('defaults to mono when both variants exist', () => {
  assert.equal(
    renderIcon({ name: 'bookmark' }),
    renderIcon({ name: 'bookmark', variant: 'mono' }),
  );
});

test('uses the available variant when the default mono variant is absent', () => {
  assert.equal(
    renderIcon({ name: 'arrow-group-ascending' }),
    renderIcon({ name: 'arrow-group-ascending', variant: 'bold' }),
  );
});

test('does not fall back when an explicitly requested variant is unavailable', () => {
  const warnings = [];
  const originalWarn = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    assert.equal(renderIcon({ name: 'arrow-group-ascending', variant: 'mono' }), '');
  } finally {
    console.warn = originalWarn;
  }
  assert.match(warnings.join('\n'), /arrow-group-ascending.*mono.*bold/);
});

test('returns no markup for an unknown runtime icon name', () => {
  const warnings = [];
  const originalWarn = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    assert.equal(renderIcon({ name: 'not-an-icon' }), '');
  } finally {
    console.warn = originalWarn;
  }
  assert.match(warnings.join('\n'), /unknown icon name.*not-an-icon/);
});

test('maps only exact primary-blue fills and strokes to currentColor', () => {
  const filled = renderIcon({ name: 'bookmark' });
  const stroked = renderIcon({ name: 'colour-picker', variant: 'bold' });
  assert.match(filled, /fill="currentColor"/);
  assert.doesNotMatch(filled, /#0071D0/);
  assert.match(stroked, /stroke="currentColor"/);
});

test('preserves intentional grey and multicolour paints', () => {
  const rating = renderIcon({ name: 'rating-unfilled', variant: 'bold' });
  const sds = renderIcon({ name: 'sds', variant: 'bold' });
  assert.match(rating, /#A5A5AE/);
  assert.match(sds, /fill="white"/);
  assert.match(sds, /#D53428/);
  assert.match(sds, /#EBDC47/);
  assert.match(sds, /#4D86C6/);
  assert.match(sds, /stroke="#1B1B1D"/);
});

test('scopes clip-path IDs uniquely across repeated icon instances', () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      React.Fragment,
      null,
      React.createElement(Icon, { name: 'code-brackets', key: 'first' }),
      React.createElement(Icon, { name: 'code-brackets', key: 'second' }),
    ),
  );
  const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const references = [...markup.matchAll(/clip-path="url\(#([^)]+)\)"/g)]
    .map((match) => match[1]);

  assert.equal(ids.length, 2);
  assert.equal(new Set(ids).size, 2);
  assert.deepEqual(new Set(references), new Set(ids));
  assert.ok(ids.every((id) => /^[A-Za-z][A-Za-z0-9_-]*$/.test(id)));
});

test('rewrites inline style attributes into React style properties', () => {
  const markup = renderIcon({ name: 'colour-picker', variant: 'bold' });
  assert.match(markup, /style="mix-blend-mode:multiply"/);
});

test('marks decorative icons hidden from assistive technology', () => {
  const markup = renderIcon({ name: 'bookmark' });
  assert.match(markup, /aria-hidden="true"/);
  assert.doesNotMatch(markup, /\brole=/);
});

test('exposes a labelled icon as an accessible image', () => {
  const markup = renderIcon({ name: 'bookmark', 'aria-label': 'Save item' });
  assert.match(markup, /role="img"/);
  assert.match(markup, /aria-label="Save item"/);
  assert.doesNotMatch(markup, /aria-hidden=/);
});

test('preserves the original narrow viewBox and intrinsic dimensions', () => {
  const markup = renderIcon({ name: 'arrow-group-ascending' });
  assert.match(markup, /width="12"/);
  assert.match(markup, /height="24"/);
  assert.match(markup, /viewBox="0 0 12 24"/);
});

test('retains the generated asset mapping and variant availability', () => {
  assert.equal(iconMap['arrow-group-ascending'].bold.assetPath, 'bold/Arrow - Group - Ascending.svg');
  assert.equal(iconMap['arrow-group-ascending'].mono, undefined);
});
