import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const catalog = JSON.parse(readFileSync(new URL('../lib/catalog.json', import.meta.url)));

test('all 26 artwork entries have unique pages, images and thumbnails', () => {
  assert.equal(catalog.length, 26);
  assert.equal(new Set(catalog.map((art) => art.slug)).size, catalog.length);
  for (const art of catalog) {
    assert.ok(art.alt && art.width > 0 && art.height > 0);
    assert.ok(existsSync(new URL('../seed-images/' + (art.image || art.slug + '.webp'), import.meta.url)));
    assert.ok(existsSync(new URL('../seed-images/thumb-' + art.slug + '.webp', import.meta.url)));
    if (art.size !== null) assert.equal(art.size.length, 2);
  }
});

test('Word notes and the drawing credit are retained without pricing', () => {
  assert.deepEqual(catalog.filter((art) => !art.image && (!art.technique || !art.inspiration)).map((art) => art.slug), ['winter-lake']);
  assert.equal(catalog.find((art) => art.slug === 'bavarian-deer').credit, 'Drawing by Helena');
  assert.doesNotMatch(JSON.stringify(catalog), /€|\b(price|EUR)\b/i);
});

test('the six artifact imports retain their JPEGs and have bilingual descriptions', () => {
  const imports = catalog.filter((art) => art.image?.endsWith('.jpg'));
  assert.deepEqual(imports.map((art) => art.code), ['AK 004', 'AK 008', 'AK 012', 'AK 014', 'AK 015', 'AK 017']);
  for (const art of imports) {
    assert.equal(Math.max(art.width, art.height), 1500);
    assert.ok(art.description && art.technique && art.german.title && art.german.alt && art.german.description && art.german.technique);
    assert.equal(art.size, null);
    const file = readFileSync(new URL('../seed-images/' + art.image, import.meta.url));
    assert.equal(file.subarray(0, 3).toString('hex'), 'ffd8ff');
  }
});
