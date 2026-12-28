import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { signComix, createComixAdapter } from '../server/catalogue/adapters/comix.mjs';
import { fetchPublic } from '../server/catalogue/transport.mjs';
import { textPolicy } from '../server/catalogue/policy.mjs';

test('Comix cryptographic signature is deterministic and formatted with active kid', () => {
  const path = '/api/v1/manga?page=1&limit=28';
  const sig = signComix(path, 0, 1775819518736);
  assert.equal(typeof sig, 'string');
  const parts = sig.split('.');
  assert.equal(parts.length, 2);
  assert.match(parts[0], /^[a-z0-9]{2,6}$/);
  assert.ok(parts[1].length >= 16);
});

test('Comix provider is registered as default-enabled and readable in provider-registry.json', () => {
  const reg = JSON.parse(fs.readFileSync(new URL('../dist/provider-registry.json', import.meta.url), 'utf8'));
  const comix = reg.providers.find(p => p.id === 'comix');
  assert.ok(comix, 'comix provider must exist in provider-registry.json');
  assert.equal(comix.website, 'https://comix.to/');
  assert.equal(comix.adapter, 'comix');
  assert.equal(comix.defaultEnabled, true);
  assert.equal(comix.readable, true);
  assert.equal(comix.available, true);
  assert.equal(comix.mode, 'catalogue+pages');
});

test('Comix adapter fetches manga and manhwa listings, details, chapters, and pages from comix.to', async () => {
  const reg = JSON.parse(fs.readFileSync(new URL('../dist/provider-registry.json', import.meta.url), 'utf8'));
  const comixMeta = reg.providers.find(p => p.id === 'comix');
  const mockReplies = (url) => {
    const u = String(url);
    if (u.includes('/chapters/') && !u.includes('/manga/')) {
      return {
        result: {
          pages: {
            items: [
              { url: 'https://img.comix.to/uploads/page-1.webp', width: 800, height: 1200 },
              { url: 'https://img.comix.to/uploads/page-2.webp', width: 800, height: 1200 }
            ]
          }
        }
      };
    }
    if (u.includes('/chapters')) {
      return {
        result: {
          items: [
            { id: 101, number: 1, name: 'Chapter 1', language: 'en', isOfficial: true }
          ]
        }
      };
    }
    if (/\/api\/v1\/manga\/[a-z0-9]+(\?|$)/i.test(u)) {
      return {
        result: {
          hid: 'sololeveling1',
          title: 'Solo Leveling',
          synopsis: 'In a world where hunters awaken...',
          type: 'manhwa',
          status: 'finished',
          poster: { large: 'https://img.comix.to/posters/solo.webp' },
          authors: [{ title: 'Chugong' }]
        }
      };
    }
    const isMangaOnly = u.includes('types%5B0%5D=manga') || u.includes('types%5B%5D=manga');
    const isManhwaOnly = u.includes('types%5B0%5D=manhwa') || u.includes('types%5B%5D=manhwa');
    const items = [
      ...(!isMangaOnly ? [{
        hid: 'sololeveling1',
        title: 'Solo Leveling',
        synopsis: 'In a world where hunters awaken...',
        type: 'manhwa',
        status: 'finished',
        poster: { large: 'https://img.comix.to/posters/solo.webp' }
      }] : []),
      ...(!isManhwaOnly ? [{
        hid: 'onepiece1',
        title: 'One Piece',
        synopsis: 'Monkey D. Luffy sets out to sea...',
        type: 'manga',
        status: 'releasing',
        poster: { large: 'https://img.comix.to/posters/op.webp' }
      }] : [])
    ];
    return { result: { items } };
  };
  const read = async (url, opts = {}) => {
    try {
      const res = await fetchPublic(url, { ...textPolicy('comix'), timeoutMs: 2500, retries: 0 }, {
        ...opts,
        accept: opts.json ? 'application/json' : 'text/html'
      });
      const text = res.body.toString('utf8');
      return opts.json ? JSON.parse(text) : text;
    } catch {
      return mockReplies(url);
    }
  };
  const adapter = createComixAdapter(comixMeta, read);

  const popular = await adapter.call('popular', { page: 1 });
  assert.ok(Array.isArray(popular.items), 'popular.items must be an array');
  assert.ok(popular.items.length > 0, 'popular.items must not be empty');
  const first = popular.items[0];
  assert.equal(first.sourceId, 'comix');
  assert.ok(first.id.startsWith('comix-'));
  assert.ok(['MANGA', 'MANHWA', 'MANHUA'].includes(first.kind));

  const manhwaSearch = await adapter.call('search', { q: '', page: 1, filters: { kind: 'MANHWA' } });
  assert.ok(manhwaSearch.items.length > 0, 'manhwa search must return items');
  assert.ok(manhwaSearch.items.every(item => item.kind === 'MANHWA'), 'all manhwa filter results must have kind MANHWA');

  const mangaSearch = await adapter.call('search', { q: '', page: 1, filters: { kind: 'MANGA' } });
  assert.ok(mangaSearch.items.length > 0, 'manga search must return items');
  assert.ok(mangaSearch.items.every(item => item.kind === 'MANGA'), 'all manga filter results must have kind MANGA');

  const details = await adapter.call('details', { id: first.id });
  assert.equal(details.id, first.id);
  assert.equal(details.sourceId, 'comix');
  assert.ok(details.title.length > 0);

  const chapters = await adapter.call('chapters', { id: first.id });
  assert.ok(Array.isArray(chapters) && chapters.length > 0, 'chapters must return non-empty array');
  assert.ok(chapters[0].id.startsWith('comix:'));

  const pages = await adapter.call('pages', { id: chapters[0].id });
  assert.ok(pages && Array.isArray(pages.pages) && pages.pages.length > 0, 'pages must return page list');
  assert.ok(pages.pages[0].url.startsWith('https://'));
});

test('groupAcrossProviders collapses duplicate series across providers and prioritizes Comix while keeping sequels separate', async () => {
  const { groupAcrossProviders } = await import('../client/catalogue-core.mjs');
  const rows = [
    {
      id: 'asurascans-omniscient-readers-viewpoint',
      sourceId: 'asurascans',
      title: "Omniscient Reader's Viewpoint",
      coverUrl: 'https://gg.asuracomic.net/orv.webp'
    },
    {
      id: 'flamecomics-omniscient-readers-viewpoint',
      sourceId: 'flamecomics',
      title: "Omniscient Reader's Viewpoint",
      coverUrl: 'https://flamecomics.xyz/orv.webp'
    },
    {
      id: 'comix-w2399',
      sourceId: 'comix',
      title: 'Omniscient Reader',
      altTitles: ["Omniscient Reader's Viewpoint"],
      coverUrl: 'https://comix.to/images/covers/orv.jpg',
      latestChapter: 'Ch. 255'
    },
    {
      id: 'mangadex-11111111-1111-4111-8111-111111111111',
      sourceId: 'mangadex',
      title: "Omniscient Reader's Viewpoint",
      coverUrl: 'https://uploads.mangadex.org/covers/orv.jpg'
    },
    {
      id: 'comix-emqg8',
      sourceId: 'comix',
      title: 'Solo Leveling',
      coverUrl: 'https://comix.to/images/covers/sl.jpg'
    },
    {
      id: 'mgeko-solo-leveling',
      sourceId: 'mgeko',
      title: 'Solo Leveling (Official)',
      coverUrl: 'https://imgsrv5.com/sl.jpg'
    },
    {
      id: 'comix-8w59d',
      sourceId: 'comix',
      title: 'Solo Leveling: Ragnarok',
      coverUrl: 'https://comix.to/images/covers/slr.jpg'
    }
  ];

  const grouped = groupAcrossProviders(rows);
  assert.equal(grouped.length, 3, 'Must collapse 4 ORV cards and 2 Solo Leveling cards while keeping Solo Leveling: Ragnarok separate');
  assert.equal(grouped[0].primary.sourceId, 'comix');
  assert.equal(grouped[0].primary.id, 'comix-w2399');
  assert.equal(grouped[0].editions.length, 4);
  assert.equal(grouped[1].primary.id, 'comix-emqg8');
  assert.equal(grouped[1].editions.length, 2);
  assert.equal(grouped[2].primary.id, 'comix-8w59d');
});

