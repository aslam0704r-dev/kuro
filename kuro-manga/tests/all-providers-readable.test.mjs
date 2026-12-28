import test from 'node:test';
import assert from 'node:assert/strict';
import { createCatalogueService } from '../server/catalogue/service.mjs';
import { createMemoryCoordinator } from '../server/catalogue/cache.mjs';

const READABLE_PROVIDERS = [
  'comix',
  'mangadex',
  'asurascans',
  'flamecomics',
  'mangapill',
  'mgeko',
  'weebcentral',
  'mangakatana',
  'mangaread',
  'thunderscans',
  'guya',
  'dynasty'
];

test('All 12 connected readable providers supply readable MANGA and MANHWA with verified chapters and pages', async () => {
  const coordinator = createMemoryCoordinator();
  const catalogue = createCatalogueService({
    coordinator,
    ticketKey: Buffer.alloc(32, 4),
    usage: 'noncommercial',
    pageDeadlineMs: 25000
  });
  const origin = 'http://localhost:3000';

  for (const id of READABLE_PROVIDERS) {
    const [pop, lat, searchManga, searchManhwa] = await Promise.all([
      catalogue.call(id, 'popular', { page: 1 }, origin),
      catalogue.call(id, 'latest', { page: 1 }, origin),
      catalogue.call(id, 'search', { page: 1, q: '', filters: { kind: 'MANGA' } }, origin),
      catalogue.call(id, 'search', { page: 1, q: '', filters: { kind: 'MANHWA' } }, origin)
    ]);

    const popItems = pop.value?.items || [];
    const latItems = lat.value?.items || [];
    const mangaItems = (searchManga.value?.items || []).filter(x => x.kind === 'MANGA');
    const manhwaItems = (searchManhwa.value?.items || []).filter(x => x.kind === 'MANHWA');

    assert.ok(popItems.some(x => x.kind === 'MANGA'), `${id} popular must include MANGA items`);
    assert.ok(popItems.some(x => x.kind === 'MANHWA'), `${id} popular must include MANHWA items`);
    assert.ok(latItems.some(x => x.kind === 'MANGA'), `${id} latest must include MANGA items`);
    assert.ok(latItems.some(x => x.kind === 'MANHWA'), `${id} latest must include MANHWA items`);
    assert.ok(mangaItems.length > 0, `${id} search(MANGA) must return MANGA items`);
    assert.ok(manhwaItems.length > 0, `${id} search(MANHWA) must return MANHWA items`);

    for (const [kindLabel, list] of [['MANGA', mangaItems], ['MANHWA', manhwaItems]]) {
      const target = list[0];
      assert.ok(target && target.id, `${id} ${kindLabel} target must have an id`);

      const detailsRes = await catalogue.call(id, 'details', { id: target.id }, origin);
      assert.ok(detailsRes.value?.title, `${id} ${kindLabel} details must have a title`);

      const chaptersRes = await catalogue.call(id, 'chapters', { id: target.id }, origin);
      const chapters = Array.isArray(chaptersRes.value) ? chaptersRes.value : [];
      assert.ok(chapters.length > 0, `${id} ${kindLabel} (${target.id}) must return non-empty chapters`);

      let pagesManifest = null;
      for (const ch of chapters.slice(0, 3)) {
        try {
          const pagesRes = await catalogue.call(id, 'pages', { id: ch.id }, origin);
          if (pagesRes.value?.verified && Array.isArray(pagesRes.value?.pages) && pagesRes.value.pages.length > 0) {
            pagesManifest = pagesRes.value;
            break;
          }
        } catch {}
      }

      assert.ok(
        pagesManifest && pagesManifest.verified && pagesManifest.pages.length > 0,
        `${id} ${kindLabel} (${target.id}) must return verified readable pages`
      );
      assert.equal(pagesManifest.validation, 'complete-chapter');

      const firstPageUrl = new URL(pagesManifest.pages[0].url);
      const ticket = firstPageUrl.searchParams.get('ticket');
      assert.ok(ticket, `${id} ${kindLabel} page URL must include a signed ticket`);
    }
  }
});
