import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFLINE_DB_NAME,
  formatBytes,
  createOfflineChapterStore,
  createCatalogueCore
} from '../client/catalogue-core.mjs';
import { metroProviders } from './helpers/metro-provider-harness.mjs';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: k => map.delete(k)
  };
}

test('createOfflineChapterStore caches downloaded chapters and page blobs in IndexedDB and serves them offline', async () => {
  const storage = createMemoryStorage();
  const store = createOfflineChapterStore({ storage });
  assert.equal(store.dbName, OFFLINE_DB_NAME);
  assert.equal(store.getStats().chapterCount, 0);
  assert.equal(store.isOfflineMode(), false);

  const sampleBlob1 = new Blob([new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8])], { type: 'image/webp' });
  const sampleBlob2 = new Blob([new Uint8Array([9, 10, 11, 12, 13, 14, 15, 16])], { type: 'image/webp' });

  const progressUpdates = [];
  const saved = await store.downloadChapter({
    manga: {
      id: 'comix-solo-leveling',
      sourceId: 'comix',
      title: 'Solo Leveling',
      kind: 'MANHWA',
      status: 'COMPLETED',
      genres: ['Action', 'Fantasy']
    },
    chapter: {
      id: 'comix-solo-leveling-ch-1',
      mangaId: 'comix-solo-leveling',
      sourceId: 'comix',
      title: 'Chapter 1: Igris',
      chapterNumber: 1
    },
    fetchManifest: async () => ({
      chapterId: 'comix-solo-leveling-ch-1',
      verified: true,
      validation: 'complete-chapter',
      pageCount: 2,
      validatedPages: 2,
      pages: [
        { index: 0, blob: sampleBlob1, width: 900, height: 1280 },
        { index: 1, blob: sampleBlob2, width: 900, height: 1280 }
      ]
    }),
    onProgress: p => progressUpdates.push(p)
  });

  assert.equal(saved.pageCount, 2);
  assert.equal(saved.sizeBytes, 16);
  assert.ok(progressUpdates.length >= 2);
  assert.equal(store.hasChapter('comix-solo-leveling-ch-1'), true);

  const stats = store.getStats();
  assert.equal(stats.chapterCount, 1);
  assert.equal(stats.seriesCount, 1);
  assert.equal(stats.totalBytes, 16);
  assert.equal(formatBytes(16), '16 B');

  // Enable Offline Mode and verify manifest and blob URL ownership
  store.setOfflineMode(true);
  assert.equal(store.isOfflineMode(), true);

  const manifest = await store.getChapterManifest('comix-solo-leveling-ch-1');
  assert.ok(manifest);
  assert.equal(manifest.verified, true);
  assert.equal(manifest.validation, 'complete-chapter');
  assert.equal(manifest.offlineCached, true);
  assert.equal(manifest.pageCount, 2);
  assert.equal(manifest.validatedPages, 2);
  assert.equal(manifest.pages.length, 2);
  for (const page of manifest.pages) {
    assert.equal(store.ownsUrl(page.url), true);
  }

  // Verify removing chapter cleans up IndexedDB and revokes URL ownership
  await store.removeChapter('comix-solo-leveling-ch-1');
  assert.equal(store.hasChapter('comix-solo-leveling-ch-1'), false);
  assert.equal(store.getStats().chapterCount, 0);
  for (const page of manifest.pages) {
    assert.equal(store.ownsUrl(page.url), false);
  }
});

test('CatalogueCore serves downloaded series, chapter lists, and chapter pages from IndexedDB when offline', async () => {
  const prevLocation = globalThis.location;
  const prevFetch = globalThis.fetch;
  globalThis.location = { origin: 'http://localhost:3000' };

  try {
    const runtime = metroProviders();
    const manager = runtime(789).sourceManager;
    manager.register({
      id: 'comix',
      name: 'Comix',
      capabilities: { readable: true }
    });

    const core = createCatalogueCore([
      { id: 'comix', name: 'Comix', adapter: 'comix', mode: 'reader', readable: true, defaultEnabled: true }
    ]);
    core.initialize(789, { sourceManager: manager }, runtime);

    const adapter = manager.require('comix');
    let networkOnline = true;
    adapter.getChapterPages = async id => {
      if (!networkOnline) throw new Error('Network disconnected');
      return {
        chapterId: id,
        verified: true,
        validation: 'complete-chapter',
        pageCount: 2,
        validatedPages: 2,
        pages: [
          { index: 0, url: 'http://localhost:3000/api/catalogue/page?ticket=p1', width: 800, height: 1200 },
          { index: 1, url: 'http://localhost:3000/api/catalogue/page?ticket=p2', width: 800, height: 1200 }
        ]
      };
    };

    // Re-initialize 789 wrapper over the mock getChapterPages
    core.initialize(789, { sourceManager: manager }, runtime);

    globalThis.fetch = async url => {
      if (!networkOnline) throw new Error('Failed to fetch: offline');
      if (String(url).includes('/api/catalogue/page')) {
        return {
          ok: true,
          blob: async () => new Blob([new Uint8Array([10, 20, 30, 40])], { type: 'image/webp' })
        };
      }
      return { ok: false, status: 503, json: async () => ({}) };
    };

    const manga = {
      id: 'comix-omniscient-reader',
      sourceId: 'comix',
      title: 'Omniscient Reader',
      description: 'Apocalyptic webnovel survival.',
      coverUrl: 'http://localhost:3000/api/catalogue/cover?provider=comix&id=comix-omniscient-reader',
      kind: 'MANHWA',
      status: 'ONGOING',
      genres: ['Action', 'Fantasy']
    };
    const chapter = {
      id: 'comix-omniscient-reader-ch-1',
      mangaId: 'comix-omniscient-reader',
      sourceId: 'comix',
      title: 'Chapter 1: Prologue',
      chapterNumber: 1,
      publishDate: Date.now()
    };

    // 1. Download while online
    const dlResult = await core.downloadChapterForOffline(manga, chapter);
    assert.equal(dlResult.pageCount, 2);
    assert.equal(core.offline.hasChapter(chapter.id), true);

    // 2. Disconnect network and enable Offline Mode
    networkOnline = false;
    core.offline.setOfflineMode(true);
    assert.equal(core.offline.isOfflineMode(), true);

    // 3. Reading downloaded chapter offline succeeds from IndexedDB with zero network calls
    const offlinePages = await manager.getChapterPages({ id: chapter.id, sourceId: 'comix' });
    assert.equal(offlinePages.verified, true);
    assert.equal(offlinePages.offlineCached, true);
    assert.equal(offlinePages.pages.length, 2);
    assert.equal(core.safety.resolveImage(offlinePages.pages[0].url).uri, offlinePages.pages[0].url);

    // 4. Fetching chapter list and manga details offline succeeds from IndexedDB
    const offlineChapters = await manager.require('comix').getChapterList(manga.id);
    assert.equal(offlineChapters.length, 1);
    assert.equal(offlineChapters[0].id, chapter.id);

    const offlineDetails = await manager.getMangaDetails(manga);
    assert.equal(offlineDetails.title, 'Omniscient Reader');

    // 5. Requesting an uncached chapter while in Offline Mode rejects with clear offline error
    await assert.rejects(
      manager.require('comix').getChapterPages('comix-omniscient-reader-ch-999'),
      /Offline Mode is active/i
    );
  } finally {
    globalThis.fetch = prevFetch;
    if (prevLocation === undefined) delete globalThis.location;
    else globalThis.location = prevLocation;
  }
});
