import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeMangaForDetail,
  normalizeChapterForRow,
  normalizeSourceMeta
} from '../client/catalogue-core.mjs';

test('normalizeMangaForDetail guarantees genres and description arrays/strings when omitted or null', () => {
  const fromEmpty = normalizeMangaForDetail(undefined);
  assert.deepEqual(fromEmpty.genres, []);
  assert.deepEqual(fromEmpty.altTitles, []);
  assert.equal(fromEmpty.description, '');
  assert.equal(fromEmpty.title, 'Untitled');
  assert.equal(fromEmpty.status, 'UNKNOWN');
  assert.equal(fromEmpty.rating, undefined);
  assert.equal(fromEmpty.follows, undefined);

  const partial = normalizeMangaForDetail({
    id: 'comix-abc',
    sourceId: 'comix',
    title: 'Solo Leveling',
    genres: undefined,
    description: null,
    rating: null,
    follows: 'not-a-number',
    year: ''
  });
  assert.deepEqual(partial.genres, []);
  assert.equal(partial.description, '');
  assert.equal(partial.rating, undefined);
  assert.equal(partial.follows, undefined);
  assert.equal(partial.year, undefined);
});

test('normalizeMangaForDetail preserves fallback fields when details or offline cache has undefined fields', () => {
  const base = {
    id: 'mangadraft-14800',
    sourceId: 'mangadraft',
    title: 'Dragon Ball Kakumei',
    description: 'Original synopsis',
    coverUrl: 'https://example.com/cover.jpg',
    status: 'ONGOING',
    genres: ['Action', 'Shonen'],
    rating: 4.9,
    follows: 12000,
    author: 'Reenko'
  };
  const cachedWithUndefined = {
    id: 'mangadraft-14800',
    genres: undefined,
    description: undefined,
    coverUrl: '',
    rating: null,
    status: 'INVALID_STATUS'
  };
  const merged = normalizeMangaForDetail(cachedWithUndefined, base);
  assert.deepEqual(merged.genres, ['Action', 'Shonen']);
  assert.equal(merged.description, 'Original synopsis');
  assert.equal(merged.coverUrl, 'https://example.com/cover.jpg');
  assert.equal(merged.status, 'UNKNOWN');
  assert.equal(merged.rating, 4.9);
  assert.equal(merged.follows, 12000);
  assert.equal(merged.author, 'Reenko');
});

test('normalizeMangaForDetail strips non-string and blank genre entries and accepts numeric rating strings', () => {
  const cleaned = normalizeMangaForDetail({
    id: 'comix-1',
    sourceId: 'comix',
    title: 'Test',
    genres: [' Action ', '', null, 42, 'Fantasy'],
    rating: '8.75',
    follows: '5000',
    year: '2024'
  });
  assert.deepEqual(cleaned.genres, ['Action', 'Fantasy']);
  assert.equal(cleaned.rating, 8.75);
  assert.equal(cleaned.follows, 5000);
  assert.equal(cleaned.year, 2024);
});

test('normalizeChapterForRow prevents undefined title.length and NaN chapterNumber crashes', () => {
  const missing = normalizeChapterForRow({
    id: 'ch-1',
    mangaId: 'comix-1',
    sourceId: 'comix',
    title: undefined,
    chapterNumber: undefined
  });
  assert.equal(missing.title, '');
  assert.equal(missing.chapterNumber, 0);

  const valid = normalizeChapterForRow({
    id: 'ch-2',
    mangaId: 'comix-1',
    sourceId: 'comix',
    title: 'The Awakening',
    chapterNumber: '12.5'
  });
  assert.equal(valid.title, 'The Awakening');
  assert.equal(valid.chapterNumber, 12.5);
});

test('normalizeSourceMeta provides safe name and color fallback when source is undefined', () => {
  const fallback = normalizeSourceMeta(undefined, 'mangadraft');
  assert.equal(fallback.id, 'mangadraft');
  assert.equal(fallback.name, 'mangadraft');
  assert.equal(fallback.color, '#F0B77B');

  const valid = normalizeSourceMeta({ id: 'comix', name: 'Comix', color: '#E11D48' });
  assert.equal(valid.name, 'Comix');
  assert.equal(valid.color, '#E11D48');
});
