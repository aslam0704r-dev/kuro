import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeTitleKey,
  titleMatchScore,
  pickBestSeriesMatch,
  hasChapterGaps,
  shouldSupplementChapters,
  isPlausibleChapterSupplement,
  mergeChapterLists,
  buildSearchQueries
} from '../server/catalogue/chapter-resolver.mjs';
import {
  extractWeebCentralChapterNumber,
  extractWeebCentralSeason,
  assignWeebCentralChapterNumbers,
  parseWeebCentralChapters,
  parseWeebCentralPages
} from '../server/catalogue/adapters/weebcentral.mjs';
import {
  parseMangaPillHome,
  parseMangaPillSearch,
  parseMangaPillChapters,
  parseMangaPillPages
} from '../server/catalogue/adapters/mangapill.mjs';
import {
  parseMangaKatanaList,
  parseMangaKatanaChapters,
  parseMangaKatanaPages
} from '../server/catalogue/adapters/mangakatana.mjs';
import { repairSeriesItem } from '../server/catalogue/provider-healer.mjs';
import { parseMadaraChapters, encodePathId } from '../server/catalogue/adapters/madara.mjs';
import { createGuyaAdapter } from '../server/catalogue/adapters/guya.mjs';
import { createDynastyAdapter } from '../server/catalogue/adapters/dynasty.mjs';

test('titleMatchScore matches exact titles, alt titles, and edition tags while rejecting spin-offs and unrelated series', () => {
  assert.equal(
    titleMatchScore("Omniscient Reader's Viewpoint", ['Omniscient Reader', "Omniscient Reader's Viewpoint"]),
    1
  );
  assert.equal(
    titleMatchScore('Solo Leveling (Official)', ['Solo Leveling']),
    1
  );
  assert.ok(
    titleMatchScore("Omniscient Reader's Viewpoint", ['Omniscient Reader']) >= 0.86
  );
  assert.ok(
    titleMatchScore('Solo Leveling: Ragnarok', ['Solo Leveling']) < 0.86,
    'should reject sequel spin-off Ragnarok for base Solo Leveling'
  );
  assert.ok(
    titleMatchScore('Tower of God', ['Tower of God: Urek Mazino']) < 0.86,
    'should reject base Tower of God when searching for Tower of God: Urek Mazino'
  );
  assert.ok(
    titleMatchScore('Tower of God: Urek Mazino', ['Tower of God']) < 0.86,
    'should reject spin-off Tower of God: Urek Mazino when searching for Tower of God'
  );
  assert.ok(
    titleMatchScore('The King', ['The King of Bugs']) < 0.86,
    'should reject short prefix title mismatch'
  );
  assert.ok(
    titleMatchScore('The Villainess Lives Twice', ['The Villainess Reverses the Hourglass']) < 0.86,
    'should reject different villainess titles sharing common words'
  );
  assert.ok(
    titleMatchScore('Completely Different Manga', ['Villains Are Destined to Die']) < 0.3
  );
});

test('pickBestSeriesMatch selects exact alt-title match and returns null for unrelated or spin-off candidates', () => {
  const candidates = [
    { id: 'weebcentral-1', title: 'Some Random Villain Story' },
    { id: 'weebcentral-2', title: 'Death Is the Only Ending for the Villainess' }
  ];
  const matched = pickBestSeriesMatch(candidates, [
    'Villains Are Destined to Die',
    'Death Is The Only Ending For The Villainess'
  ]);
  assert.equal(matched?.item?.id, 'weebcentral-2');

  const spinoffRejection = pickBestSeriesMatch(
    [{ id: 'weebcentral-tog', title: 'Tower of God' }],
    ['Tower of God: Urek Mazino']
  );
  assert.equal(spinoffRejection, null);

  const noMatch = pickBestSeriesMatch(
    [{ id: 'weebcentral-3', title: 'Cooking With Slimes' }],
    ['Villains Are Destined to Die']
  );
  assert.equal(noMatch, null);
});

test('hasChapterGaps and shouldSupplementChapters detect missing early chapters, internal jumps, and sparse coverage', () => {
  const fullRun = Array.from({ length: 30 }, (_, i) => ({ chapterNumber: i + 1 }));
  assert.equal(hasChapterGaps(fullRun), false);
  assert.equal(hasChapterGaps([{ chapterNumber: 12 }, { chapterNumber: 13 }, { chapterNumber: 14 }]), true);
  assert.equal(
    hasChapterGaps([
      { chapterNumber: 1 },
      { chapterNumber: 2 },
      { chapterNumber: 3 },
      { chapterNumber: 8 },
      { chapterNumber: 9 }
    ]),
    true
  );
  assert.equal(
    hasChapterGaps([
      { chapterNumber: 1 },
      { chapterNumber: 4 },
      { chapterNumber: 7 },
      { chapterNumber: 10 },
      { chapterNumber: 13 },
      { chapterNumber: 16 }
    ]),
    true
  );

  assert.equal(shouldSupplementChapters([], {}), true);
  assert.equal(
    shouldSupplementChapters([{ chapterNumber: 64 }], { latestChapter: 'Ch. 214' }),
    true
  );
  assert.equal(
    shouldSupplementChapters(
      [{ chapterNumber: 255 }, { chapterNumber: 256 }, { chapterNumber: 259 }, { chapterNumber: 262 }],
      { latestChapter: 'Ch. 317' }
    ),
    true
  );
  assert.equal(
    shouldSupplementChapters(
      [
        { chapterNumber: 1 },
        { chapterNumber: 2 },
        { chapterNumber: 3 },
        { chapterNumber: 25 },
        { chapterNumber: 26 }
      ],
      {}
    ),
    true
  );
  assert.equal(shouldSupplementChapters(fullRun, { latestChapter: 'Ch. 30' }), false);
  assert.equal(shouldSupplementChapters(fullRun, { latestChapter: 'Ch. 30' }, { forceFresh: true }), true);
});

test('isPlausibleChapterSupplement blocks wrong-series chapter count spikes while permitting legitimate supplements', () => {
  const hugeWrongSeries = Array.from({ length: 653 }, (_, i) => ({ chapterNumber: i + 1 }));
  assert.equal(
    isPlausibleChapterSupplement(hugeWrongSeries, { expectedLatest: 28 }),
    false,
    '653-chapter supplement must be rejected for a 28-chapter series'
  );

  const validSupplement = Array.from({ length: 23 }, (_, i) => ({ chapterNumber: i + 1 }));
  assert.equal(
    isPlausibleChapterSupplement(validSupplement, { expectedLatest: 23 }),
    true
  );
});

test('mergeChapterLists preserves primary chapters, filters non-English/implausible supplements, and namespaces all providers', () => {
  const primary = [
    { id: 'comix:md--aaa', mangaId: 'comix-x0ynk', sourceId: 'comix', chapterNumber: 64, title: 'Chapter 64', language: 'en' }
  ];
  const wcSup = [
    { id: 'weebcentral:01AAAAAAAAAAAAAAAAAAAAAAAA', chapterNumber: 1, title: 'Episode 1', language: 'en' },
    { id: 'weebcentral:01BBBBBBBBBBBBBBBBBBBBBBBB', chapterNumber: 64, title: 'Episode 64', language: 'en' },
    { id: 'weebcentral:01CCCCCCCCCCCCCCCCCCCCCCCC', chapterNumber: 214, title: 'Episode 214', language: 'en' }
  ];
  const mpSup = [
    { id: 'mangapill:10-10002000~test', chapterNumber: 2, title: 'Chapter 2', language: 'en' },
    { id: 'mangapill:10-10002001~es', chapterNumber: 9, title: 'Capitulo 9', language: 'es' }
  ];
  const mkSup = [
    { id: 'mangakatana:test.123~c3', chapterNumber: 3, title: 'Chapter 3', language: 'en' }
  ];
  const mrSup = [
    { id: 'mangaread:L21hbmdhL3Rlc3QvY2hhcHRlci00Lw', chapterNumber: 4, title: 'Chapter 4', language: 'en' }
  ];
  const fcSup = [
    { id: 'flamecomics:123~token5', chapterNumber: 5, title: 'Chapter 5', language: 'en' }
  ];
  const tsSup = [
    { id: 'thunderscans:L2NvbWljcy90ZXN0LWNoYXB0ZXItNi8', chapterNumber: 6, title: 'Chapter 6', language: 'en' }
  ];
  const wrongSeriesSup = Array.from({ length: 500 }, (_, i) => ({
    id: `asurascans:wrong~c${i + 1}`,
    chapterNumber: i + 1,
    title: `Wrong Ch ${i + 1}`,
    language: 'en'
  }));

  const merged = mergeChapterLists(
    primary,
    [
      { provider: 'weebcentral', chapters: wcSup },
      { provider: 'mangapill', chapters: mpSup },
      { provider: 'mangakatana', chapters: mkSup },
      { provider: 'mangaread', chapters: mrSup },
      { provider: 'flamecomics', chapters: fcSup },
      { provider: 'thunderscans', chapters: tsSup },
      { provider: 'asurascans', chapters: wrongSeriesSup }
    ],
    {
      sourceId: 'comix',
      mangaId: 'comix-x0ynk',
      expectedLatest: 214
    }
  );
  assert.equal(merged.length, 8);
  assert.deepEqual(
    merged.map(c => c.chapterNumber),
    [214, 64, 6, 5, 4, 3, 2, 1]
  );
  assert.equal(merged[0].id, 'comix:wc--01CCCCCCCCCCCCCCCCCCCCCCCC');
  assert.equal(merged[1].id, 'comix:md--aaa');
  assert.equal(merged[2].id, 'comix:ts--L2NvbWljcy90ZXN0LWNoYXB0ZXItNi8');
  assert.equal(merged[3].id, 'comix:fc--123~token5');
  assert.equal(merged[4].id, 'comix:mr--L21hbmdhL3Rlc3QvY2hhcHRlci00Lw');
  assert.equal(merged[5].id, 'comix:mk--test.123~c3');
  assert.equal(merged[6].id, 'comix:mp--10-10002000~test');
  assert.equal(merged[7].id, 'comix:wc--01AAAAAAAAAAAAAAAAAAAAAAAA');
});

test('buildSearchQueries prioritizes Latin/English titles and never strips spin-off subtitles into parent series names', () => {
  const queries = buildSearchQueries('Villains Are Destined to Die', [
    '악역의 엔딩은 죽음뿐',
    'Death Is The Only Ending For The Villainess'
  ]);
  assert.equal(queries[0], 'Villains Are Destined to Die');
  assert.equal(queries[1], 'Death Is The Only Ending For The Villainess');
  assert.ok(normalizeTitleKey("I'll Be the Matriarch").includes('ill be the matriarch'));

  const spinoffQueries = buildSearchQueries('Tower of God: Urek Mazino', []);
  assert.ok(
    !spinoffQueries.some(q => q.toLowerCase() === 'tower of god'),
    'must not emit base series title "Tower of God" for a spin-off'
  );

  const ranked = buildSearchQueries("You Think It's Easy Rewriting A Story?", [
    '원작은 아무나 비트나',
    'Wonjageun Amuna Biteuna',
    'Anyone Can Beat the Original'
  ]);
  assert.ok(
    ranked.indexOf('Anyone Can Beat the Original') < ranked.indexOf('Wonjageun Amuna Biteuna'),
    'English altTitle must rank ahead of romanized Korean altTitle'
  );
});

test('WeebCentral chapter and page HTML parsers extract episode numbers, dates, and real image URLs', () => {
  assert.equal(extractWeebCentralChapterNumber('Episode 214'), 214);
  assert.equal(extractWeebCentralChapterNumber('S2 Episode 45.5'), 45.5);
  assert.equal(extractWeebCentralChapterNumber('Prologue'), 0);
  assert.equal(extractWeebCentralSeason('S3 Episode 235'), 3);
  assert.equal(extractWeebCentralSeason('Episode 214'), null);

  const chHtml = `
    <div>
      <a href="/chapters/01KX90NWKJ8D9NCG02WTYXSX4D"><span class="grow"><span>Episode 214</span></span><time datetime="2026-07-11T16:37:56.978Z"></time></a>
      <a href="/chapters/01JD8MRQ81M1Q7EXP8VVXPBCB2"><span class="grow"><span>Episode 1</span></span><time datetime="2021-01-01T00:00:00.000Z"></time></a>
    </div>
  `;
  const chs = parseWeebCentralChapters(chHtml, 'weebcentral-01J76XYDMZ059WG12B0QQWRYXS', {
    id: 'weebcentral',
    language: 'en'
  });
  assert.equal(chs.length, 2);
  assert.equal(chs[0].chapterNumber, 214);
  assert.equal(chs[0].id, 'weebcentral:01KX90NWKJ8D9NCG02WTYXSX4D');
  assert.equal(chs[1].chapterNumber, 1);

  const pgHtml = `
    <section>
      <img src="/static/images/logo.svg" />
      <img src="https://scans.lastation.us/manga/Test/0214-001.png" />
      <img src="https://scans.lastation.us/manga/Test/0214-002.png" />
    </section>
  `;
  const manifest = parseWeebCentralPages(pgHtml, 'weebcentral:01KX90NWKJ8D9NCG02WTYXSX4D', {
    id: 'weebcentral',
    name: 'WeebCentral',
    website: 'https://weebcentral.com/'
  });
  assert.equal(manifest.pages.length, 2);
  assert.equal(manifest.pages[0].url, 'https://scans.lastation.us/manga/Test/0214-001.png');
});

test('WeebCentral multi-season chapter numbering assigns cumulative chapter numbers without dropping colliding season resets', () => {
  // Simulate Tower of God newest-first order: S3 Ep 0..235, S2 Ep 0..337, S1 Ep 0..78 => 653 chapters
  const rows = [];
  let seq = 1;
  const pushSeasonNewestFirst = (season, maxEp) => {
    for (let ep = maxEp; ep >= 0; ep -= 1) {
      rows.push({
        chapterId: `01TOG${String(seq++).padStart(21, '0')}`,
        label: `S${season} Episode ${ep}`,
        season,
        num: ep,
        publishedAt: null
      });
    }
  };
  pushSeasonNewestFirst(3, 235);
  pushSeasonNewestFirst(2, 337);
  pushSeasonNewestFirst(1, 78);

  const numbered = assignWeebCentralChapterNumbers(rows);
  assert.equal(numbered.length, 653);
  const nums = numbered.map(r => r.chapterNumber);
  assert.equal(new Set(nums).size, 653, 'every multi-season episode must receive a unique cumulative chapterNumber');
  assert.equal(numbered[0].label, 'S1 Episode 0');
  assert.equal(numbered[0].chapterNumber, 0);
  assert.equal(numbered[numbered.length - 1].label, 'S3 Episode 235');
  assert.equal(numbered[numbered.length - 1].chapterNumber, 652);
});

test('MangaPill parsers extract home updates, filter novels in search, parse chapters, and parse reader pages', () => {
  const provider = { id: 'mangapill', name: 'MangaPill', website: 'https://mangapill.com', language: 'en' };
  const homeHtml = `
    <div class="grid">
      <div>
        <a href="/chapters/3269-10225000/sakamoto-days-chapter-225">
          <img data-src="https://cdn.readdetectiveconan.com/file/mangap/3269/cover.jpeg" />
        </a>
        <div class="px-1">
          <a href="/chapters/3269-10225000/sakamoto-days-chapter-225">#225</a>
          <a href="/manga/3269/sakamoto-days"><div>Sakamoto Days</div></a>
        </div>
      </div>
    </div>
  `;
  const homeRes = parseMangaPillHome(homeHtml, provider, 'latest');
  assert.equal(homeRes.items.length, 1);
  assert.equal(homeRes.items[0].id, 'mangapill-3269~sakamoto-days');
  assert.equal(homeRes.items[0].title, 'Sakamoto Days');
  assert.equal(homeRes.items[0].latestChapter, 'Ch. 225');

  const searchHtml = `
    <div class="grid">
      <div>
        <a href="/manga/111/solo-leveling"><img data-src="https://cdn.readdetectiveconan.com/a.jpg" /></a>
        <div><a href="/manga/111/solo-leveling"><div class="mt-3 font-black">Solo Leveling</div></a>
        <div class="flex"><div class="text-xs">manhwa</div><div class="text-xs">2018</div></div></div>
      </div>
      <div>
        <a href="/manga/222/solo-leveling-novel"><img data-src="https://cdn.readdetectiveconan.com/b.jpg" /></a>
        <div><a href="/manga/222/solo-leveling-novel"><div class="mt-3 font-black">Solo Leveling (Novel)</div></a>
        <div class="flex"><div class="text-xs">novel</div><div class="text-xs">2016</div></div></div>
      </div>
    </div>
  `;
  const searchRes = parseMangaPillSearch(searchHtml, provider);
  assert.equal(searchRes.items.length, 1);
  assert.equal(searchRes.items[0].id, 'mangapill-111~solo-leveling');

  const chHtml = `
    <div id="chapters">
      <a href="/chapters/111-10200000/solo-leveling-chapter-200">Chapter 200</a>
      <a href="/chapters/111-10001000/solo-leveling-chapter-1">Chapter 1</a>
    </div>
  `;
  const chapters = parseMangaPillChapters(chHtml, 'mangapill-111~solo-leveling', provider);
  assert.equal(chapters.length, 2);
  assert.equal(chapters[0].chapterNumber, 200);
  assert.equal(chapters[0].id, 'mangapill:111-10200000~solo-leveling-chapter-200');

  const pagesHtml = `
    <chapter-page>
      <img class="js-page" data-src="https://cdn.readdetectiveconan.com/file/mangap/111/10200000/1.jpg" />
      <img class="js-page" data-src="https://cdn.readdetectiveconan.com/file/mangap/111/10200000/2.jpg" />
    </chapter-page>
  `;
  const manifest = parseMangaPillPages(pagesHtml, 'mangapill:111-10200000~solo-leveling-chapter-200', provider);
  assert.equal(manifest.pages.length, 2);
  assert.equal(manifest.pages[0].url, 'https://cdn.readdetectiveconan.com/file/mangap/111/10200000/1.jpg');
});

test('MangaKatana parsers handle list and direct-redirect search, filter sidebar slugs, and decode thzq pages', () => {
  const provider = { id: 'mangakatana', name: 'MangaKatana', website: 'https://mangakatana.com', language: 'en' };
  const listHtml = `
    <div id="book_list">
      <div class="item">
        <div class="wrap_img"><a href="https://mangakatana.com/manga/solo-leveling.20229"><img src="https://i1.mangakatana.com/t/sl.jpg" /></a></div>
        <h3 class="title"><a href="https://mangakatana.com/manga/solo-leveling.20229">Solo Leveling</a></h3>
        <div class="chapter"><a href="https://mangakatana.com/manga/solo-leveling.20229/c200">Chapter 200</a></div>
      </div>
    </div>
  `;
  const listRes = parseMangaKatanaList(listHtml, provider);
  assert.equal(listRes.items.length, 1);
  assert.equal(listRes.items[0].id, 'mangakatana-solo-leveling.20229');
  assert.equal(listRes.items[0].latestChapter, 'Ch. 200');

  const redirectHtml = `
    <html>
      <head><link rel="canonical" href="https://mangakatana.com/manga/solo-leveling.20229" /></head>
      <body>
        <div id="single_book">
          <div class="cover"><img src="https://i1.mangakatana.com/t/sl.jpg" /></div>
          <h1 class="heading">Solo Leveling</h1>
          <div class="chapters">
            <table>
              <tr><td class="chapter"><a href="https://mangakatana.com/manga/solo-leveling.20229/c200">Chapter 200</a></td></tr>
              <tr><td class="chapter"><a href="https://mangakatana.com/manga/solo-leveling.20229/c1">Chapter 1</a></td></tr>
            </table>
          </div>
        </div>
        <aside>
          <a href="https://mangakatana.com/manga/solo-leveling-ragnarok.27500/c45">Chapter 45</a>
        </aside>
      </body>
    </html>
  `;
  const directRes = parseMangaKatanaList(redirectHtml, provider);
  assert.equal(directRes.items.length, 1);
  assert.equal(directRes.items[0].id, 'mangakatana-solo-leveling.20229');
  assert.equal(directRes.items[0].latestChapter, 'Ch. 200');

  const mkChapters = parseMangaKatanaChapters(redirectHtml, 'mangakatana-solo-leveling.20229', provider);
  assert.equal(mkChapters.length, 2, 'must exclude unrelated sidebar links like solo-leveling-ragnarok');
  assert.equal(mkChapters[0].id, 'mangakatana:solo-leveling.20229~c200');
  assert.equal(mkChapters[1].chapterNumber, 1);

  const mkPageHtml = `
    <script>
      var ytaw = ['https://i3.mangakatana.com/token/p1.jpg',];
      var thzq = ['https://i3.mangakatana.com/token/p1.jpg', 'https://i3.mangakatana.com/token/p2.jpg', 'https://i3.mangakatana.com/token/p3.jpg'];
    </script>
  `;
  const mkManifest = parseMangaKatanaPages(mkPageHtml, 'mangakatana:solo-leveling.20229~c200', provider);
  assert.equal(mkManifest.pages.length, 3);
  assert.equal(mkManifest.pages[0].url, 'https://i3.mangakatana.com/token/p1.jpg');
});

test('repairSeriesItem preserves authentic metadata without fabricating fake Ch. 1 or creator labels', () => {
  const repaired = repairSeriesItem('comix', {
    id: 'comix-abc',
    title: 'Sample Series',
    sourceId: 'comix'
  });

  assert.equal(repaired.latestChapter, undefined);
  assert.equal(repaired.author, undefined);
  assert.equal(repaired.sourceId, 'comix');
});

test('parseMadaraChapters strips sidebar leaks, deduplicates chapter numbers, and handles multi-season resets', () => {
  const provider = {
    id: 'thunderscans',
    website: 'https://en-thunderscans.com/',
    seriesPath: '/comics/',
    chapterPattern: '^/[a-z0-9-]+-chapter-[0-9.-]+/?$',
    language: 'en'
  };
  const mangaId = encodePathId(provider, 'https://en-thunderscans.com/comics/mechanic-slayer/', '-');
  const html = `<!doctype html><html><body>
    <div id="chapterlist">
      <ul>
        <li><a href="https://en-thunderscans.com/mechanic-slayer-s2-chapter-2/">Season 2 Chapter 2</a></li>
        <li><a href="https://en-thunderscans.com/mechanic-slayer-s2-chapter-1/">Season 2 Chapter 1</a></li>
        <li><a href="https://en-thunderscans.com/mechanic-slayer-s1-chapter-2/">Season 1 Chapter 2</a></li>
        <li><a href="https://en-thunderscans.com/mechanic-slayer-s1-chapter-1/">Season 1 Chapter 1</a></li>
      </ul>
    </div>
    <aside class="sidebar">
      <div class="cl"><a href="https://en-thunderscans.com/completely-different-manga-chapter-99/">Chapter 99</a></div>
    </aside>
  </body></html>`;
  const chs = parseMadaraChapters(html, provider, mangaId);
  assert.equal(chs.length, 4, 'must exclude sidebar unrelated manga chapter 99');
  assert.deepEqual(
    chs.map(c => c.chapterNumber),
    [4, 3, 2, 1],
    'multi-season resets must be assigned cumulative unique numbers'
  );
});

test('mergeChapterLists namespaces s2manga/zinmanga and prevents secondary providers from injecting stray mid-series decimals', () => {
  const s2Base = Array.from({ length: 10 }, (_, i) => ({
    id: `s2manga:ch${i + 1}`,
    chapterNumber: i + 1,
    title: `Chapter ${i + 1}`,
    language: 'en'
  }));
  const zmSecondary = [
    { id: 'zinmanga:ch5_5', chapterNumber: 5.5, title: 'Chapter 5.5', language: 'en' },
    { id: 'zinmanga:ch11', chapterNumber: 11, title: 'Chapter 11', language: 'en' }
  ];
  const merged = mergeChapterLists(
    [],
    [
      { provider: 's2manga', chapters: s2Base },
      { provider: 'zinmanga', chapters: zmSecondary }
    ],
    { sourceId: 'comix', mangaId: 'comix-test', expectedLatest: 11 }
  );
  assert.equal(merged.length, 11, 'secondary provider must add newer Ch. 11 but skip stray mid-series 5.5');
  assert.equal(merged[0].id, 'comix:zm--ch11');
  assert.equal(merged[1].id, 'comix:s2--ch10');
  assert.ok(!merged.some(c => c.chapterNumber === 5.5));
});

test('createGuyaAdapter deduplicates multi-group chapters by picking highest page count per chapter', async () => {
  const guya = createGuyaAdapter(
    { id: 'guya', name: 'Guya' },
    async () => ({
      slug: 'Oshi-no-Ko',
      title: 'Oshi no Ko',
      groups: { '1': 'GroupA', '2': 'GroupB' },
      chapters: {
        '11': {
          title: 'Curtain',
          release_date: { '1': 1000, '2': 2000 },
          groups: { '1': ['1.png', '2.png'], '2': ['1.png', '2.png', '3.png', '4.png'] }
        }
      }
    })
  );
  const chs = await guya.call('chapters', { id: 'guya-Oshi-no-Ko' });
  assert.equal(chs.length, 1);
  assert.equal(chs[0].id, 'guya:Oshi-no-Ko~11~2');
  assert.equal(chs[0].pages, 4);
});

test('createDynastyAdapter resolves parent series full chapter list for c~ entries with authentic numbers', async () => {
  const pages = {
    'https://dynasty-scans.com/chapters/yamada_ch53': `<!doctype html><html><body>
      <h2 id="chapter-title"><a href="/series/yamada_to_kase_san">Yamada to Kase-san</a> ch53</h2>
    </body></html>`,
    'https://dynasty-scans.com/series/yamada_to_kase_san': `<!doctype html><html><body>
      <a href="/chapters/yamada_ch1">Chapter 1: Hello</a>
      <a href="/chapters/yamada_ch2">Chapter 2: Next</a>
      <a href="/chapters/yamada_ch53">Chapter 53: Latest</a>
    </body></html>`
  };
  const dynasty = createDynastyAdapter({ id: 'dynasty', name: 'Dynasty' }, async url => pages[url]);
  const chs = await dynasty.call('chapters', { id: 'dynasty-c~yamada_ch53' });
  assert.equal(chs.length, 3);
  assert.deepEqual(chs.map(c => c.chapterNumber), [53, 2, 1]);
});


