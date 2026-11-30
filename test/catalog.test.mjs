import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const catalog = JSON.parse(readFileSync(new URL('../lib/catalog.json', import.meta.url)));

test('twenty unique artwork pages have images and descriptions', () => {
  assert.equal(catalog.length, 20);
  assert.equal(new Set(catalog.map((art) => art.slug)).size, 20);
  for (const art of catalog) {
    assert.ok(art.alt && art.width > 0 && art.height > 0);
    assert.ok(existsSync(new URL('../seed-images/' + art.slug + '.webp', import.meta.url)));
    assert.equal(art.size.length, 2);
  }
});

test('Word notes and the drawing credit are retained without pricing', () => {
  assert.deepEqual(catalog.filter((art) => !art.technique || !art.inspiration).map((art) => art.slug), ['winter-lake']);
  assert.equal(catalog.find((art) => art.slug === 'bavarian-deer').credit, 'Drawing by Helena');
  assert.doesNotMatch(JSON.stringify(catalog), /€|\b(price|EUR)\b/i);
});
