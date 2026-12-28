import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { createMemoryCoordinator } from '../server/catalogue/cache.mjs';
import { createCatalogueService, HOURLY_UPDATE_INTERVAL_MS } from '../server/catalogue/service.mjs';
import { createCatalogueRoutes } from '../server/catalogue/routes.mjs';
import { createCatalogueCore, HOURLY_SYNC_INTERVAL_MS } from '../client/catalogue-core.mjs';

test('1-hour interval constants are 3600000 ms on both server and client', () => {
  assert.equal(HOURLY_UPDATE_INTERVAL_MS, 3600000);
  assert.equal(HOURLY_SYNC_INTERVAL_MS, 3600000);
});

test('server hourlySync refreshes Manga, Manhwa, and chapters every 1 hour and exposes sync-status and sync routes', async () => {
  let now = 1_700_000_000_000;
  let chapterRound = 1;
  const coordinator = createMemoryCoordinator(() => now);
  const fetcher = async url => {
    const u = String(url);
    if (u.includes('comix.to/api/') && u.includes('/chapters')) {
      return {
        status: 200,
        headers: { 'content-type': 'application/json' },
        body: Buffer.from(
          JSON.stringify({
            result: {
              items: Array.from({ length: chapterRound + 1 }, (_, i) => ({
                id: 900 + i,
                chapter_id: 900 + i,
                number: i + 1,
                name: `Episode ${i + 1}`,
                created_at: Math.floor(now / 1000)
              }))
            }
          })
        )
      };
    }
    if (u.includes('comix.to/api/') && u.includes('/manga')) {
      const isJa = u.includes('types%5B0%5D=manga') || u.includes('types%5B%5D=manga') || u.includes('types[0]=manga');
      return {
        status: 200,
        headers: { 'content-type': 'application/json' },
        body: Buffer.from(
          JSON.stringify({
            result: {
              items: [
                {
                  hid: isJa ? 'ja1' : 'ko1',
                  hash_id: isJa ? 'ja1' : 'ko1',
                  slug: isJa ? 'sakamoto-days' : 'solo-leveling',
                  title: isJa ? 'Sakamoto Days' : 'Solo Leveling',
                  synopsis: 'Action adventure series',
                  type: isJa ? 'manga' : 'manhwa',
                  original_language: isJa ? 'ja' : 'ko',
                  status: 'releasing',
                  latest_chapter: chapterRound + 1,
                  rated_avg: 9.1,
                  poster: { large: 'https://comix.to/poster.jpg' }
                }
              ]
            }
          })
        )
      };
    }
    if (u.includes('api.mangadex.org/manga/') && u.includes('/feed')) {
      const parentId = u.split('/manga/')[1].split('/feed')[0];
      return {
        status: 200,
        headers: { 'content-type': 'application/json' },
        body: Buffer.from(
          JSON.stringify({
            result: 'ok',
            data: [
              {
                id: '11111111-2222-3333-4444-555555555555',
                type: 'chapter',
                attributes: {
                  title: `Chapter ${chapterRound}`,
                  chapter: String(chapterRound),
                  translatedLanguage: 'en',
                  pages: 12,
                  contentRating: 'safe',
                  readableAt: new Date(now).toISOString()
                },
                relationships: [{ id: parentId, type: 'manga' }]
              }
            ]
          })
        )
      };
    }
    if (u.includes('api.mangadex.org/manga')) {
      return {
        status: 200,
        headers: { 'content-type': 'application/json' },
        body: Buffer.from(
          JSON.stringify({
            result: 'ok',
            data: [
              {
                id: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
                type: 'manga',
                attributes: {
                  title: { en: 'Kagurabachi' },
                  description: { en: 'Sword action' },
                  originalLanguage: 'ja',
                  status: 'ongoing',
                  contentRating: 'safe',
                  tags: []
                },
                relationships: [
                  {
                    id: 'cccccccc-dddd-eeee-ffff-000000000000',
                    type: 'cover_art',
                    attributes: { fileName: 'cover.jpg' }
                  }
                ]
              }
            ]
          })
        )
      };
    }
    return {
      status: 200,
      headers: { 'content-type': 'text/html' },
      body: Buffer.from('<html><body></body></html>')
    };
  };

  const service = createCatalogueService({
    coordinator,
    ticketKey: randomBytes(32),
    clock: () => now,
    fetcher
  });

  const initialStatus = await service.syncStatus();
  assert.equal(initialStatus.intervalMs, 3600000);
  assert.equal(initialStatus.schedule, '0 * * * *');

  const firstSync = await service.hourlySync();
  assert.equal(firstSync.intervalMs, 3600000);
  assert.equal(firstSync.lastSyncedAt, now);
  assert.equal(firstSync.nextSyncAt, now + 3600000);
  assert.equal(firstSync.syncCount, 1);
  assert.ok(firstSync.providersUpdated >= 1);
  assert.ok(firstSync.mangaUpdated >= 1);
  assert.ok(firstSync.manhwaUpdated >= 1);
  assert.ok(firstSync.chaptersUpdated >= 1);

  // Calling hourlySync 30 minutes later without force should skip
  now += 1800000;
  chapterRound = 2;
  const skippedSync = await service.hourlySync({ force: false });
  assert.equal(skippedSync.skipped, true);
  assert.equal(skippedSync.syncCount, 1);

  // Calling hourlySync after full 1 hour (3600000 ms) has elapsed runs a fresh update
  now += 1800000;
  const secondSync = await service.hourlySync({
    force: false,
    series: [{ provider: 'comix', id: 'comix-ko1~solo-leveling' }]
  });
  assert.ok(!secondSync.skipped);
  assert.equal(secondSync.syncCount, 2);
  assert.equal(secondSync.lastSyncedAt, now);
  assert.equal(secondSync.nextSyncAt, now + 3600000);
  assert.ok(secondSync.chaptersUpdated >= 3);

  // Verify HTTP routes GET /api/catalogue/sync-status and POST /api/catalogue/sync
  const routes = createCatalogueRoutes(service, {
    origin: () => 'http://localhost:3000',
    cronSecret: 'test-secret'
  });

  const makeRes = () => {
    const out = { status: 0, headers: {}, body: '' };
    return {
      out,
      setHeader(k, v) {
        out.headers[k] = v;
      },
      writeHead(status, headers = {}) {
        out.status = status;
        Object.assign(out.headers, headers);
      },
      end(chunk = '') {
        out.body = String(chunk);
      }
    };
  };

  const statusRes = makeRes();
  const handledStatus = await routes(
    { method: 'GET', headers: {}, socket: { remoteAddress: '127.0.0.1' } },
    statusRes,
    new URL('http://localhost:3000/api/catalogue/sync-status')
  );
  assert.equal(handledStatus, true);
  assert.equal(statusRes.out.status, 200);
  const parsedStatus = JSON.parse(statusRes.out.body);
  assert.equal(parsedStatus.intervalMs, 3600000);
  assert.equal(parsedStatus.syncCount, 2);

  chapterRound = 3;
  const syncRes = makeRes();
  const handledSync = await routes(
    {
      method: 'POST',
      headers: {
        origin: 'http://localhost:3000',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        force: true,
        series: [{ provider: 'comix', id: 'comix-ko1~solo-leveling' }]
      }),
      socket: { remoteAddress: '127.0.0.1' }
    },
    syncRes,
    new URL('http://localhost:3000/api/catalogue/sync')
  );
  assert.equal(handledSync, true);
  assert.equal(syncRes.out.status, 200);
  const parsedSync = JSON.parse(syncRes.out.body);
  assert.equal(parsedSync.result.syncCount, 3);
  assert.equal(parsedSync.result.intervalMs, 3600000);
});

test('client syncAllProvidersAndChapters updates provider feeds and library chapters on a 1-hour schedule', async () => {
  let now = 1_700_000_000_000;
  let chapterRound = 1;

  globalThis.location = new URL('https://kuro.example');
  const providers = [
    {
      id: 'comix',
      name: 'Comix',
      adapter: 'comix',
      language: 'en',
      readable: true,
      available: true,
      defaultEnabled: true,
      PositiveContentFilter: true
    }
  ];

  const core = createCatalogueCore(providers);

  // Set up sourceManager and settingsStore
  const adapters = new Map();
  const comixAdapter = {
    id: 'comix',
    name: 'Comix',
    capabilities: { search: true, popular: true, latest: true },
    async getLatestUpdates() {
      return [
        {
          id: 'comix-ja1~sakamoto-days',
          sourceId: 'comix',
          title: 'Sakamoto Days',
          kind: 'MANGA',
          coverUrl: 'https://kuro.example/cover1.jpg',
          status: 'ONGOING',
          genres: ['Action']
        },
        {
          id: 'comix-ko1~solo-leveling',
          sourceId: 'comix',
          title: 'Solo Leveling',
          kind: 'MANHWA',
          coverUrl: 'https://kuro.example/cover2.jpg',
          status: 'COMPLETED',
          genres: ['Action', 'Fantasy']
        }
      ];
    },
    async getMangaDetails(id) {
      return {
        id,
        sourceId: 'comix',
        title: 'Solo Leveling',
        kind: 'MANHWA',
        coverUrl: 'https://kuro.example/cover2.jpg',
        status: 'COMPLETED',
        genres: ['Action']
      };
    },
    async getChapterList(id) {
      return Array.from({ length: chapterRound + 1 }, (_, i) => ({
        id: `comix:ch-${i + 1}`,
        mangaId: id,
        sourceId: 'comix',
        title: `Chapter ${i + 1}`,
        chapterNumber: i + 1
      }));
    }
  };
  adapters.set('comix', comixAdapter);

  const sourceManager = {
    register(a) {
      adapters.set(a.id, a);
    },
    get(id) {
      return adapters.get(id);
    },
    require(id) {
      return adapters.get(id);
    },
    all() {
      return [...adapters.values()];
    },
    enabled(ids) {
      return ids.map(id => adapters.get(id)).filter(Boolean);
    }
  };

  let settingsState = {
    sourcePreferences: { comix: { enabled: true } },
    resetToDefaults() {}
  };
  const useSettingsStore = {
    getState: () => settingsState,
    setState(patch) {
      settingsState = { ...settingsState, ...(typeof patch === 'function' ? patch(settingsState) : patch) };
    },
    subscribe() {
      return () => {};
    }
  };

  const savedChaptersByManga = new Map();
  const libraryState = {
    entries: {
      'comix-ko1~solo-leveling': {
        manga: {
          id: 'comix-ko1~solo-leveling',
          sourceId: 'comix',
          title: 'Solo Leveling',
          kind: 'MANHWA'
        },
        chapters: [{ id: 'comix:ch-1', chapterNumber: 1 }]
      }
    },
    setChapters(mangaId, chapters) {
      savedChaptersByManga.set(mangaId, chapters);
      if (libraryState.entries[mangaId]) {
        libraryState.entries[mangaId].chapters = chapters;
      }
    }
  };
  const useLibraryStore = Object.assign(() => libraryState, {
    getState: () => libraryState,
    setState(patch) {
      Object.assign(libraryState, typeof patch === 'function' ? patch(libraryState) : patch);
    },
    subscribe() {
      return () => {};
    }
  });
  const fakeReact = {
    useSyncExternalStore: (_, getSnap) => getSnap()
  };

  core.initialize(789, { sourceManager }, () => ({}));
  core.initialize(784, { useSettingsStore }, () => ({ sourceManager }));
  core.initialize(1249, { useLibraryStore }, id => (id === 15 ? fakeReact : {}));

  const first = await core.syncAllProvidersAndChapters({ force: false, clock: () => now });
  assert.equal(first.skipped, false);
  assert.equal(first.intervalMs, 3600000);
  assert.equal(first.lastSyncedAt, now);
  assert.equal(first.nextSyncAt, now + 3600000);
  assert.ok(first.providersUpdated >= 1);
  assert.ok(first.mangaUpdated >= 1);
  assert.ok(first.manhwaUpdated >= 1);
  assert.equal(savedChaptersByManga.get('comix-ko1~solo-leveling')?.length, 2);

  // Within 1 hour (e.g. +20 minutes), non-forced sync is skipped
  now += 20 * 60 * 1000;
  chapterRound = 2;
  const skipped = await core.syncAllProvidersAndChapters({ force: false, clock: () => now });
  assert.equal(skipped.skipped, true);
  assert.equal(savedChaptersByManga.get('comix-ko1~solo-leveling')?.length, 2);

  // After 1 hour (3600000 ms total), non-forced sync executes and updates chapters
  now += 40 * 60 * 1000;
  const second = await core.syncAllProvidersAndChapters({ force: false, clock: () => now });
  assert.equal(second.skipped, false);
  assert.equal(second.syncCount, 2);
  assert.equal(second.lastSyncedAt, now);
  assert.equal(second.nextSyncAt, now + 3600000);
  assert.equal(savedChaptersByManga.get('comix-ko1~solo-leveling')?.length, 3);
});
