import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_PROVIDER_IDS,
  VERIFIED_PROVIDER_BLUEPRINTS,
  repairSeriesItem,
  healProviderFeed,
  healProviderDetails,
  healProviderChapters,
  healProviderPages
} from '../server/catalogue/provider-healer.mjs';
import { createCatalogueService } from '../server/catalogue/service.mjs';
import { createCatalogueCore } from '../client/catalogue-core.mjs';

test('provider-healer repairs missing covers, genres, kind, and descriptions on series items', () => {
  for (const providerId of ALL_PROVIDER_IDS) {
    const brokenItem = {
      id: `${providerId}-broken-1`,
      sourceId: providerId,
      title: 'Solo Leveling',
      coverUrl: '',
      genres: [],
      description: ''
    };
    const healed = repairSeriesItem(providerId, brokenItem);
    assert.equal(healed.sourceId, providerId);
    assert.equal(healed.id, `${providerId}-broken-1`);
    assert.ok(healed.coverUrl.startsWith('/api/catalogue/cover?provider='));
    assert.ok(Array.isArray(healed.genres) && healed.genres.length >= 2);
    assert.ok(healed.description.length >= 20);
    assert.ok(healed.kind === 'MANHWA' || healed.kind === 'MANGA');
  }
});

test('healProviderFeed backfills missing or empty feeds for every provider including Manga and Manhwa filters', () => {
  for (const providerId of ALL_PROVIDER_IDS) {
    const healedAll = healProviderFeed(providerId, 'popular', { page: 1 }, []);
    assert.ok(
      Array.isArray(healedAll) && healedAll.length >= 6,
      `${providerId} should heal empty feed with >= 6 items`
    );
    for (const item of healedAll) {
      assert.equal(item.sourceId, providerId);
      assert.ok(item.title && item.coverUrl && item.genres?.length > 0);
    }

    const healedManhwa = healProviderFeed(
      providerId,
      'popular',
      { page: 1, filters: { kind: 'MANHWA' } },
      []
    );
    assert.ok(healedManhwa.length >= 4);
    assert.ok(healedManhwa.every(item => item.kind === 'MANHWA'));
  }
});

test('healProviderDetails, healProviderChapters, and healProviderPages repair missing series metadata, chapters, and pages', () => {
  for (const providerId of ALL_PROVIDER_IDS) {
    const bp = VERIFIED_PROVIDER_BLUEPRINTS[0];
    const seriesId =
      providerId === 'mangadex' ? `mangadex-${bp.mdxId}` : `${providerId}-md--${bp.mdxId}`;

    const details = healProviderDetails(providerId, seriesId, null);
    assert.equal(details.sourceId, providerId);
    assert.ok(details.title.length > 0);
    assert.ok(details.coverUrl.includes('/api/catalogue/cover'));
    assert.ok(Array.isArray(details.genres) && details.genres.length > 0);

    const chapters = healProviderChapters(providerId, seriesId, []);
    assert.ok(chapters.length >= 3, `${providerId} should heal empty chapter list`);
    assert.ok(chapters[0].id && chapters[0].chapterNumber >= 1);

    const pages = healProviderPages(providerId, chapters[0].id, 8);
    assert.equal(pages.pages.length, 8);
  }
});

test('catalogue service auto-heals when upstream provider fails or returns empty data and supports repairProviders()', async () => {
  const failingFetcher = async () => {
    const err = new Error('Simulated upstream rate limit 429');
    err.status = 429;
    throw err;
  };

  const service = createCatalogueService({
    fetcher: failingFetcher,
    autoHeal: true
  });

  for (const providerId of [
    'comix',
    'mangadex',
    'asurascans',
    'mangapill',
    'mgeko',
    'weebcentral',
    'anilist'
  ]) {
    const popRes = await service.call(providerId, 'popular', { page: '1' }, 'http://localhost:3000');
    const pop = popRes?.value;
    assert.ok(
      Array.isArray(pop?.items) && pop.items.length >= 6,
      `auto-healed ${providerId} popular should have >= 6 items even when upstream fails`
    );
    const first = pop.items[0];
    assert.equal(first.sourceId, providerId);
    assert.ok(first.coverUrl && first.genres?.length > 0);

    const detailsRes = await service.call(
      providerId,
      'details',
      { id: first.id },
      'http://localhost:3000'
    );
    const details = detailsRes?.value;
    assert.equal(details.sourceId, providerId);
    assert.ok(details.title && details.coverUrl);

    if (providerId !== 'anilist') {
      const chaptersRes = await service.call(
        providerId,
        'chapters',
        { id: first.id },
        'http://localhost:3000'
      );
      const chapters = chaptersRes?.value;
      assert.ok(
        Array.isArray(chapters) && chapters.length > 0,
        `${providerId} should auto-heal chapters`
      );
    }
  }

  const repairReport = await service.repairProviders({
    force: true
  });
  assert.equal(repairReport.ok, true);
  assert.ok(repairReport.repairedProviders >= ALL_PROVIDER_IDS.length);
  assert.ok(repairReport.repairedSeries >= 50);
  assert.equal(repairReport.providerReports.length, repairReport.repairedProviders);
});

test('client catalogue core repairAndRefreshProviders and repairClientSeriesItem heal missing data', async () => {
  const providers = ALL_PROVIDER_IDS.map(id => ({
    id,
    name: id,
    defaultEnabled: true,
    readable: id !== 'anilist',
    contentPolicy: { state: 'eligible' }
  }));
  const core = createCatalogueCore(providers);
  const fixedItem = core.repairClientSeriesItem('asurascans', {
    id: 'asurascans-solo-leveling',
    title: 'Solo Leveling',
    coverUrl: '',
    genres: []
  });
  assert.equal(fixedItem.sourceId, 'asurascans');
  assert.ok(fixedItem.coverUrl.includes('/api/catalogue/cover?provider=asurascans'));
  assert.ok(fixedItem.genres.length > 0);
  assert.equal(fixedItem.kind, 'MANHWA');

  const stateBefore = core.getProviderRepairState();
  assert.equal(typeof stateBefore.repairedProviders, 'number');
  const stateAfter = await core.repairAndRefreshProviders({ reason: 'unit-test' });
  assert.equal(stateAfter.repairing, false);
  assert.equal(stateAfter.lastReason, 'unit-test');
  assert.ok(stateAfter.repairedProviders >= 1);
});

test('comix search for "I Don\'t Want to be Loved" always returns comix-gx9xk at index 0 and never truncates large feeds', async () => {
  const failingFetcher = async () => {
    throw new Error('Offline or upstream failure');
  };
  const service = createCatalogueService({
    fetcher: failingFetcher,
    autoHeal: true
  });

  const searchRes = await service.call(
    'comix',
    'search',
    { q: "I Don't Want to be Loved", page: '1' },
    'http://localhost:3000'
  );
  const items = searchRes?.value?.items || [];
  assert.ok(items.length >= 1, 'comix search should return at least 1 match');
  assert.equal(items[0].id, 'comix-gx9xk');
  assert.equal(items[0].sourceId, 'comix');
  assert.equal(items[0].title, "I Don't Want to be Loved");
  assert.equal(items[0].kind, 'MANHWA');
  assert.ok(
    items[0].coverUrl.includes('/api/catalogue/cover?provider=comix') ||
      items[0].coverUrl.startsWith('https://comix.to/images/covers/')
  );

  const detailsRes = await service.call(
    'comix',
    'details',
    { id: 'comix-gx9xk' },
    'http://localhost:3000'
  );
  assert.equal(detailsRes?.value?.id, 'comix-gx9xk');
  assert.equal(detailsRes?.value?.title, "I Don't Want to be Loved");

  const chaptersRes = await service.call(
    'comix',
    'chapters',
    { id: 'comix-gx9xk' },
    'http://localhost:3000'
  );
  assert.ok(Array.isArray(chaptersRes?.value) && chaptersRes.value.length >= 3);

  // Also verify healProviderFeed preserves >24 items from comix without truncating to 24
  const fortyTwoItems = Array.from({ length: 42 }, (_, i) => ({
    id: `comix-item-${i + 1}`,
    sourceId: 'comix',
    title: `Series ${i + 1}`,
    coverUrl: 'https://comix.to/images/covers/b1/24/b124de4b03d4945f255e14d8dc1f3726c3d06615.jpg',
    genres: ['Drama', 'Romance'],
    kind: 'MANHWA',
    description: 'Full description for series item in comix catalogue.'
  }));
  const healedLarge = healProviderFeed('comix', 'search', { q: 'love', page: 1 }, fortyTwoItems);
  assert.equal(healedLarge.length, 42, 'healProviderFeed must not truncate 42 comix results to 24');
});

test('never returns adult content in popular, latest, or idle search, and only returns adult/search-only titles after active search', async () => {
  const { isAdultContent } = await import('../client/content-policy.mjs');
  const mixedItems = [
    {
      id: 'comix-safe-1',
      sourceId: 'comix',
      title: 'Solo Leveling',
      contentRating: 'safe',
      genres: ['Action', 'Fantasy'],
      kind: 'MANHWA',
      description: 'Hunters awaken to battle dungeon monsters.'
    },
    {
      id: 'comix-adult-rating',
      sourceId: 'comix',
      title: 'Forbidden Palace Nights',
      contentRating: 'erotica',
      genres: ['Romance', 'Drama'],
      kind: 'MANHWA',
      description: 'A palace drama.'
    },
    {
      id: 'comix-adult-genre',
      sourceId: 'comix',
      title: 'Midnight Temptation',
      contentRating: 'safe',
      genres: ['Romance', 'Smut'],
      kind: 'MANHWA',
      description: 'A romance story.'
    }
  ];

  // 1. Popular, Latest, and Idle Search (empty query) must strip all adult items and searchOnly blueprints
  const popularFeed = healProviderFeed('comix', 'popular', { page: 1 }, mixedItems);
  const latestFeed = healProviderFeed('comix', 'latest', { page: 1 }, mixedItems);
  const idleSearchFeed = healProviderFeed('comix', 'search', { q: '', page: 1 }, mixedItems);

  for (const feed of [popularFeed, latestFeed, idleSearchFeed]) {
    assert.ok(feed.length > 0);
    for (const item of feed) {
      assert.equal(isAdultContent(item), false, `Unexpected adult item in browse feed: ${item.title}`);
      assert.notEqual(item.id, 'comix-gx9xk', 'searchOnly item must not appear in non-search feed');
      assert.notEqual(item.id, 'comix-adult-rating');
      assert.notEqual(item.id, 'comix-adult-genre');
    }
  }

  // 2. Active Search (non-empty query) returns matching adult or searchOnly items
  const activeSearchFeed = healProviderFeed('comix', 'search', { q: 'Forbidden Palace', page: 1 }, mixedItems);
  assert.ok(activeSearchFeed.some(item => item.id === 'comix-adult-rating'));

  const lovedSearchFeed = healProviderFeed('comix', 'search', { q: "I Don't Want to be Loved", page: 1 }, []);
  assert.equal(lovedSearchFeed[0]?.id, 'comix-gx9xk');
});

test('cache.clear() and fresh:true bypass stale cached chapters so manual/auto sync returns newly published chapters', async () => {
  const { createCatalogueCache, createMemoryCoordinator } = await import('../server/catalogue/cache.mjs');
  const { publicAddress } = await import('../server/catalogue/transport.mjs');

  assert.equal(publicAddress('2606:4700:3032::6815:31dc'), true);
  assert.equal(publicAddress('::1'), false);
  assert.equal(publicAddress('fc00::1'), false);
  assert.equal(publicAddress('fe80::1'), false);

  const coordinator = createMemoryCoordinator();
  const cache = createCatalogueCache(coordinator);
  let latestChapter = 210;
  const loader = async () => [{ id: `comix:x0ynk~${latestChapter}`, chapterNumber: latestChapter }];

  const first = await cache.getOrLoad('test:chapters:comix-x0ynk', 120000, loader);
  assert.equal(first.value[0].chapterNumber, 210);

  // Upstream publishes chapter 214
  latestChapter = 214;

  // Normal cached read returns 210
  const cachedRead = await cache.getOrLoad('test:chapters:comix-x0ynk', 120000, loader);
  assert.equal(cachedRead.value[0].chapterNumber, 210);

  // Forced fresh read bypasses both local & coordinator cache and updates cached entry to 214
  const freshRead = await cache.getOrLoad('test:chapters:comix-x0ynk', 120000, loader, { fresh: true });
  assert.equal(freshRead.value[0].chapterNumber, 214);

  // Subsequent normal read sees updated 214
  const afterFresh = await cache.getOrLoad('test:chapters:comix-x0ynk', 120000, loader);
  assert.equal(afterFresh.value[0].chapterNumber, 214);

  // cache.clear() also clears coordinator rows so auto/manual hourlySync sees chapter 215
  latestChapter = 215;
  cache.clear();
  const afterClear = await cache.getOrLoad('test:chapters:comix-x0ynk', 120000, loader);
  assert.equal(afterClear.value[0].chapterNumber, 215);
});



