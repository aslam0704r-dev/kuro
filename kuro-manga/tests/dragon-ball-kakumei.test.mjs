import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeMangaDraftQuery,
  extractMangaDraftProjectId,
  parseMangaDraftChapterId,
  extractFirstPageFromHtml,
  mapMangaDraftSeries,
  mapMangaDraftChapters,
  normalizeMangaDraftPageUrl,
  mapMangaDraftPages,
  createMangaDraftAdapter
} from '../server/catalogue/adapters/mangadraft.mjs';
import { validNewIdentity } from '../web-export/catalogue-model.mjs';
import { registry } from '../server/catalogue/policy.mjs';
import { createCatalogueService } from '../server/catalogue/service.mjs';

const provider = {
  id: 'mangadraft',
  name: 'Manga Draft',
  website: 'https://www.mangadraft.com/',
  language: 'en'
};

test('normalizeMangaDraftQuery strips English qualifiers while preserving core title', () => {
  assert.deepEqual(normalizeMangaDraftQuery('Dragon Ball Kakumei English'), {
    original: 'Dragon Ball Kakumei English',
    query: 'Dragon Ball Kakumei',
    wantsEnglish: true
  });
  assert.deepEqual(normalizeMangaDraftQuery('Dragon Ball Kakumei (ENG)'), {
    original: 'Dragon Ball Kakumei (ENG)',
    query: 'Dragon Ball Kakumei',
    wantsEnglish: true
  });
  assert.deepEqual(normalizeMangaDraftQuery('kakumei'), {
    original: 'kakumei',
    query: 'kakumei',
    wantsEnglish: false
  });
});

test('MangaDraft identities validate cleanly with validNewIdentity and parsers', () => {
  const registered = registry.providers.map(p => p.id);
  assert.equal(validNewIdentity('mangadraft-14800', 'mangadraft', registered), true);
  assert.equal(extractMangaDraftProjectId('mangadraft-14800', 'mangadraft'), '14800');
  assert.deepEqual(parseMangaDraftChapterId('mangadraft:14800~36283', 'mangadraft'), {
    projectId: '14800',
    categoryId: '36283'
  });
});

test('mapMangaDraftSeries produces English altTitles and safe metadata for Dragon Ball Kakumei (ENG)', () => {
  const mapped = mapMangaDraftSeries(
    {
      id: 14800,
      name: 'Dragon Ball Kakumei (ENG)',
      slug: 'dragon-ball-kakumei-eng.en',
      description: 'Multiversal War after the Tournament of Power.',
      avatar: 'https://img.mangadraft.com/avatar/1006/647dd86ee5e75.jpg',
      project_status: 'Project in progress',
      project_status_id: 0,
      genres: [{ name: 'Action' }, { name: 'Adventure' }],
      user: { name: 'DBKAKUMEI' },
      created_at: '2021-08-17T15:40:16.000000Z'
    },
    provider,
    { chapterCount: 30 }
  );

  assert.equal(mapped.id, 'mangadraft-14800');
  assert.equal(mapped.title, 'Dragon Ball Kakumei (ENG)');
  assert.equal(mapped.author, 'DBKAKUMEI');
  assert.equal(mapped.status, 'ONGOING');
  assert.equal(mapped.latestChapter, 'Ch. 30');
  assert.ok(mapped.altTitles.includes('Dragon Ball Kakumei'));
  assert.ok(mapped.altTitles.includes('Dragon Ball Kakumei English'));
  assert.deepEqual(mapped.genres, ['Action', 'Adventure']);
});

test('mapMangaDraftChapters flattens multi-volume categories sequentially and sorts descending', () => {
  const categories = {
    TOME: [
      { id: 100, order: 1, name: 'Volume 1' },
      { id: 200, order: 2, name: 'Volume 2' }
    ],
    CHAPTER: {
      '100': [
        { id: 36283, order: 1, name: "Son Goku's last training !!", nb_pages: 84, published: 1, is_free: true, published_at: '2021-08-17T15:40:16Z' },
        { id: 36924, order: 2, name: 'Kansei & Kaishi', nb_pages: 43, published: 1, is_free: true, published_at: '2021-09-25T15:40:16Z' }
      ],
      '200': [
        { id: 39652, order: 1, name: 'Legitimacy', nb_pages: 44, published: 1, is_free: true, published_at: '2022-02-25T18:20:00Z' }
      ]
    }
  };

  const chapters = mapMangaDraftChapters(categories, 'mangadraft-14800', 'mangadraft', '14800');
  assert.equal(chapters.length, 3);
  assert.equal(chapters[0].chapterNumber, 3);
  assert.equal(chapters[0].volumeNumber, 2);
  assert.equal(chapters[0].id, 'mangadraft:14800~39652');
  assert.equal(chapters[0].title, 'Legitimacy');
  assert.equal(chapters[2].chapterNumber, 1);
  assert.equal(chapters[2].id, 'mangadraft:14800~36283');
});

test('extractFirstPageFromHtml and mapMangaDraftPages append ?size=full and filter non-free items', () => {
  const html = `<script>window.firstPage = {"id":458893,"number":1,"url":"https:\\/\\/www.mangadraft.com\\/image\\/page\\/63f9381d9e2b9","cat":36283,"type":"img","paying":0,"w":800,"h":1129};</script>`;
  const firstPage = extractFirstPageFromHtml(html);
  assert.equal(firstPage.id, 458893);

  assert.equal(
    normalizeMangaDraftPageUrl('https://www.mangadraft.com/image/page/63f9381d9e2b9'),
    'https://www.mangadraft.com/image/page/63f9381d9e2b9?size=full'
  );

  const manifest = mapMangaDraftPages(
    {
      '36283': [
        { id: 2, number: 2, url: 'https://www.mangadraft.com/image/page/bbb', type: 'img', paying: 0, w: 800, h: 1129 },
        { id: 1, number: 1, url: 'https://www.mangadraft.com/image/page/aaa', type: 'img', paying: 0, w: 800, h: 1129 },
        { id: 3, number: 3, url: 'https://www.mangadraft.com/image/page/ccc', type: 'img', paying: 1, w: 800, h: 1129 }
      ]
    },
    '36283',
    firstPage,
    'mangadraft:14800~36283',
    { slug: 'dragon-ball-kakumei-eng.en', user: { name: 'DBKAKUMEI' } },
    provider
  );

  assert.equal(manifest.pages.length, 2);
  assert.equal(manifest.pages[0].url, 'https://www.mangadraft.com/image/page/aaa?size=full');
  assert.equal(manifest.pages[1].url, 'https://www.mangadraft.com/image/page/bbb?size=full');
});

test('adapter search prefers English edition when searching Dragon Ball Kakumei English', async () => {
  const calls = [];
  const adapter = createMangaDraftAdapter(provider, async url => {
    calls.push(url);
    if (url.includes('/api/search/autocomplete')) {
      return {
        data: [
          { id: 14798, name: 'Dragon Ball Kakumei', slug: 'dragon-ball-kakumei', type: 'comics', language: 3 },
          { id: 14800, name: 'Dragon Ball Kakumei (ENG)', slug: 'dragon-ball-kakumei-eng.en', type: 'comics', language: 1 },
          { id: 14968, name: 'Dragon Ball Kakumei (POR)', slug: 'dragon-ball-kakumei-por.pt', type: 'comics', language: 8 }
        ]
      };
    }
    if (url.includes('/api/project/14800')) {
      return {
        data: {
          id: 14800,
          name: 'Dragon Ball Kakumei (ENG)',
          slug: 'dragon-ball-kakumei-eng.en',
          avatar: 'https://img.mangadraft.com/avatar/1006/647dd86ee5e75.jpg',
          user: { name: 'DBKAKUMEI' },
          genres: [{ name: 'Action' }]
        }
      };
    }
    if (url.includes('/api/reader/14800/categories')) {
      return {
        TOME: [{ id: 1, order: 1, name: 'Volume 1' }],
        CHAPTER: {
          '1': [{ id: 36283, order: 1, name: "Son Goku's last training !!", nb_pages: 84, published: 1, is_free: true }]
        }
      };
    }
    throw new Error('Unexpected URL: ' + url);
  });

  const res = await adapter.call('search', { q: 'Dragon Ball Kakumei English' });
  assert.equal(res.items.length, 1);
  assert.equal(res.items[0].id, 'mangadraft-14800');
  assert.equal(res.items[0].title, 'Dragon Ball Kakumei (ENG)');
  assert.equal(res.items[0].latestChapter, 'Ch. 1');
  assert.ok(calls[0].includes('value=Dragon%20Ball%20Kakumei'));
});

test('live MangaDraft integration returns Dragon Ball Kakumei (ENG) with 30 English chapters and real readable pages', async () => {
  const service = createCatalogueService({ ticketKey: Buffer.alloc(32, 7) });

  const searchRes = await service.call('mangadraft', 'search', { q: 'Dragon Ball Kakumei English', page: 1 }, 'http://localhost:3000');
  const dbk = searchRes.value.items.find(x => x.id === 'mangadraft-14800');
  assert.ok(dbk, 'Expected Dragon Ball Kakumei (ENG) in search results');
  assert.equal(dbk.title, 'Dragon Ball Kakumei (ENG)');
  assert.equal(dbk.author, 'DBKAKUMEI');

  const chaptersRes = await service.call('mangadraft', 'chapters', { id: 'mangadraft-14800' }, 'http://localhost:3000');
  assert.ok(chaptersRes.value.length >= 30, `Expected >= 30 English chapters, got ${chaptersRes.value.length}`);
  assert.equal(chaptersRes.value[0].chapterNumber, chaptersRes.value.length);
  const ch1 = chaptersRes.value.find(c => c.chapterNumber === 1);
  assert.ok(ch1, 'Expected Chapter 1');

  const coverImg = await service.cover('mangadraft', 'mangadraft-14800');
  const coverMime = coverImg.mime || coverImg.type || coverImg.contentType || '';
  assert.ok(coverMime.startsWith('image/'), `Expected image cover, got ${coverMime}`);
  assert.ok(!coverMime.includes('svg'), 'Cover should be real raster image, not fallback SVG');
  assert.ok(coverImg.width > 100 && coverImg.height > 100);

  const pagesRes = await service.call('mangadraft', 'pages', { id: ch1.id }, 'http://localhost:3000');
  assert.equal(pagesRes.value.verified, true);
  assert.equal(pagesRes.value.validation, 'complete-chapter');
  assert.ok(pagesRes.value.pages.length >= 50, `Expected >= 50 pages in Ch. 1, got ${pagesRes.value.pages.length}`);

  const firstPageUrl = new URL(pagesRes.value.pages[0].url);
  const ticket = firstPageUrl.searchParams.get('ticket');
  assert.ok(ticket, 'Expected signed ticket on page URL');
  const served = await service.servePage(ticket);
  const pageMime = served.mime || served.type || served.contentType || '';
  assert.ok(pageMime.startsWith('image/'), `Expected real image page, got ${pageMime}`);
  assert.ok(!pageMime.includes('svg'), 'Page should be real raster comic page, not fallback SVG');
  assert.ok(served.width >= 600 && served.height >= 600, `Expected real comic dimensions, got ${served.width}x${served.height}`);
});
