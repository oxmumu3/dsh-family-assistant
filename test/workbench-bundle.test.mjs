import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {bundledWorkbench} from '../src/http.mjs';

test('bundled workbench inlines the dark palette and keeps the host shim', async () => {
  const html = await bundledWorkbench();
  assert.match(html, /--legacy-paint-0:#19171000/);
  assert.match(html, /html\[data-host-theme="dark"\]/);
  assert.match(html, /__FamilyHostFetch/);
  assert.doesNotMatch(html, /<link[^>]+theme-dark\.css/);
});

test('the Hearth footer never advertises a fixed package version', async () => {
  for (const file of ['client-hearth.mjs', 'client.js']) {
    const source = await readFile(new URL('../src/' + file, import.meta.url), 'utf8');
    const footer = source.match(/'data-testid': 'hearth-colophon'[^]*?h\('span', null, '([^']+)'/);
    assert.equal(footer?.[1], '乐乐家庭助手 · MIT 开源', file);
  }
});
