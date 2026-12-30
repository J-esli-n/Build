import test from 'node:test';
import assert from 'node:assert/strict';
import { createEntry, isItemImage, normalizeTags, searchEntries, updateEntry, validateEntry } from '../domain.js';

test('normalizes comma-separated tags and removes duplicates', () => {
  assert.deepEqual(normalizeTags(' Home, useful later, #home,  '), ['home', 'useful later']);
});

test('requires a title and an item location', () => {
  assert.equal(validateEntry({ type: 'item', title: '  ', location: '' }), 'Add a title.');
  assert.equal(validateEntry({ type: 'item', title: 'Keys', location: '' }), 'Add where this item is stored.');
});

test('accepts only HTTP or HTTPS links', () => {
  assert.equal(validateEntry({ type: 'link', title: 'Guide', url: 'javascript:alert(1)' }), 'Use an http or https link.');
  assert.equal(validateEntry({ type: 'link', title: 'Guide', url: 'https://example.com' }), '');
});

test('creates an item with trimmed text and timestamps', () => {
  const entry = createEntry({ type: 'item', title: '  Spare key ', location: ' Hall drawer ', tags: 'Home, Spare' }, '2026-12-01T10:00:00.000Z');
  assert.equal(entry.title, 'Spare key');
  assert.equal(entry.location, 'Hall drawer');
  assert.deepEqual(entry.tags, ['home', 'spare']);
  assert.equal(entry.createdAt, '2026-12-01T10:00:00.000Z');
  assert.equal(entry.updatedAt, entry.createdAt);
});

test('updates fields while preserving identity and creation time', () => {
  const original = { ...createEntry({ type: 'note', title: 'Old note' }, '2026-12-01T10:00:00.000Z'), id: 'entry-1' };
  const updated = updateEntry(original, { type: 'note', title: 'New note' }, '2026-12-02T10:00:00.000Z');
  assert.equal(updated.id, 'entry-1');
  assert.equal(updated.createdAt, original.createdAt);
  assert.equal(updated.updatedAt, '2026-12-02T10:00:00.000Z');
  assert.equal(updated.title, 'New note');
});

test('searches all text fields and applies type and tag filters', () => {
  const entries = [
    { id: '1', type: 'item', title: 'Spare key', location: 'Hall drawer', url: '', details: '', tags: ['home'], updatedAt: '2026-12-01' },
    { id: '2', type: 'link', title: 'Plant guide', location: '', url: 'https://example.com', details: 'balcony herbs', tags: ['garden'], updatedAt: '2026-12-02' },
  ];
  assert.deepEqual(searchEntries(entries, { query: 'balcony herbs' }).map((entry) => entry.id), ['2']);
  assert.deepEqual(searchEntries(entries, { query: 'drawer', type: 'item' }).map((entry) => entry.id), ['1']);
  assert.deepEqual(searchEntries(entries, { tag: 'garden' }).map((entry) => entry.id), ['2']);
});

test('stores optional raster photos only on items and allows removal', () => {
  const image = 'data:image/webp;base64,YWJj';
  const input = { type: 'item', title: 'Camera', location: 'Shelf', image };
  const item = createEntry(input);
  assert.equal(item.image, image);
  assert.equal(updateEntry(item, { ...input, image: '' }).image, '');
  assert.equal(createEntry({ type: 'note', title: 'Note', image }).image, '');
  assert.equal(isItemImage('https://example.com/photo.png'), false);
  assert.equal(isItemImage('data:image/svg+xml;base64,YWJj'), false);
  assert.ok(validateEntry({ ...input, image: 'invalid' }));
});
