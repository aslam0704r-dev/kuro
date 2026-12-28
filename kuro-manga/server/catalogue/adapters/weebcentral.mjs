import { load } from 'cheerio';
import { unknownManga, strip, statusOf, httpsURL, pageNumber, applyPageFilters } from './common.mjs';
import { sourceError } from '../transport.mjs';
import { isAdultContent } from '../../../client/content-policy.mjs';

const ULID_RE = /^[0-9A-Z]{26}$/;
const SERIES_URL_RE = /\/series\/([0-9A-Z]{26})(?:\/([^/?#]+))?/i;
const CHAPTER_URL_RE = /\/chapters\/([0-9A-Z]{26})/i;

export function extractWeebCentralSeason(label) {
  const clean = strip(label || '');
  const m = clean.match(/^(?:season|s|part|vol(?:ume)?\.?)\s*(\d+)\b/i);
  if (!m) return null;
  // Only treat Volume as season if followed by chapter/episode, or explicit Season/S/Part
  if (/^vol/i.test(m[0]) && !/(?:chapter|episode|ch\.?|ep\.?)/i.test(clean)) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function extractWeebCentralChapterNumber(label) {
  const clean = strip(label || '');
  if (!clean) return NaN;
  // Strip leading Season marker like "S2 Episode 45" or "Season 2 Chapter 12"
  const withoutSeason = clean.replace(/^(?:season|s|part)\s*\d+\s*[-:·•]?\s*/i, '');
  const explicit = withoutSeason.match(
    /(?:chapter|episode|ch\.?|ep\.?|stage|story|act|part|case|log|round|vol\.?\s*\d+\s*(?:ch|ep)\.?)\s*#?\s*(\d+(?:\.\d+)?)/i
  );
  if (explicit) {
    const n = Number(explicit[1]);
    if (Number.isFinite(n)) return n;
  }
  if (/\bprologue\b|\bpilot\b|\bone[-\s]?shot\b/i.test(clean)) return 0;
  const trailing = withoutSeason.match(/(\d+(?:\.\d+)?)/);
  if (trailing) {
    const n = Number(trailing[1]);
    if (Number.isFinite(n)) return n;
  }
  return NaN;
}

/**
 * Assigns unique, monotonic chapterNumbers for WeebCentral rows (ordered newest -> oldest).
 * Detects multi-season resets (e.g. Tower of God: S1 Ep 0..78, S2 Ep 0..337, S3 Ep 0..235)
 * and computes cumulative sequential numbers oldest -> newest so ZERO chapters are dropped.
 */
export function assignWeebCentralChapterNumbers(rows) {
  if (!Array.isArray(rows) || !rows.length) return [];

  const seasonsSeen = new Set();
  const numCounts = new Map();
  let duplicateCount = 0;

  for (const row of rows) {
    if (row.season !== null && row.season !== undefined) seasonsSeen.add(row.season);
    if (Number.isFinite(row.num)) {
      const k = Math.round(row.num * 1000);
      const prev = numCounts.get(k) || 0;
      if (prev >= 1) duplicateCount++;
      numCounts.set(k, prev + 1);
    }
  }

  const hasSeasonReset =
    (seasonsSeen.size >= 2 && duplicateCount >= 1) || duplicateCount >= 3;

  if (!hasSeasonReset) {
    const total = rows.length;
    const byKey = new Map();
    rows.forEach((row, idx) => {
      const chapterNumber = Number.isFinite(row.num) ? row.num : Math.max(0, total - idx);
      const key = Math.round(chapterNumber * 1000);
      if (byKey.has(key)) return;
      byKey.set(key, { ...row, chapterNumber });
    });
    return [...byKey.values()];
  }

  // Multi-season series: walk oldest -> newest and assign cumulative chapter numbers
  const chronological = [...rows].reverse();
  const assigned = [];
  let offset = 0;
  let prevSeason = chronological[0]?.season ?? null;
  let prevRawNum = null;
  let maxAssigned = -1;
  const usedKeys = new Set();

  for (let i = 0; i < chronological.length; i++) {
    const row = chronological[i];
    const rawNum = Number.isFinite(row.num) ? row.num : null;
    const curSeason = row.season ?? null;

    const seasonChanged =
      curSeason !== null && prevSeason !== null && curSeason !== prevSeason;
    const numberReset =
      rawNum !== null &&
      prevRawNum !== null &&
      rawNum < prevRawNum - 1 &&
      (seasonChanged || prevRawNum - rawNum >= 5 || rawNum <= 2);

    if ((seasonChanged && rawNum !== null && rawNum <= (prevRawNum ?? 0)) || numberReset) {
      // Shift offset so this season continues cleanly right after maxAssigned
      const nextStart = Math.floor(maxAssigned) + 1;
      offset = Math.max(0, nextStart - (rawNum ?? 0));
    }

    let chapterNumber;
    if (rawNum !== null) {
      chapterNumber = Math.round((offset + rawNum) * 1000) / 1000;
    } else {
      chapterNumber = Math.floor(maxAssigned) + 1;
    }

    // Guarantee uniqueness even if two bonus/special episodes share a raw number inside a season
    let key = Math.round(chapterNumber * 1000);
    if (usedKeys.has(key)) {
      let bump = chapterNumber + 0.1;
      while (usedKeys.has(Math.round(bump * 1000))) {
        bump = Math.round((bump + 0.1) * 1000) / 1000;
      }
      chapterNumber = bump;
      key = Math.round(chapterNumber * 1000);
    }

    usedKeys.add(key);
    maxAssigned = Math.max(maxAssigned, chapterNumber);
    if (curSeason !== null) prevSeason = curSeason;
    if (rawNum !== null) prevRawNum = rawNum;
    assigned.push({ ...row, chapterNumber });
  }

  return assigned;
}

export function parseWeebCentralSearch(html, provider) {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://weebcentral.com/';
  const items = [];
  const seen = new Set();

  $('article').each((_, el) => {
    const $art = $(el);
    const link = $art.find('a[href*="/series/"]').first().attr('href');
    const m = SERIES_URL_RE.exec(String(link || ''));
    if (!m) return;
    const ulid = m[1].toUpperCase();
    if (!ULID_RE.test(ulid) || seen.has(ulid)) return;
    seen.add(ulid);

    const img = $art.find('img').first();
    const imgAlt = strip(img.attr('alt') || '').replace(/\s+cover$/i, '').trim();
    const titleEl = $art.find('a.link-hover, .text-ellipsis, section:last-of-type a').first();
    const title = strip(titleEl.text()) || imgAlt || strip((m[2] || '').replace(/-/g, ' '));
    if (!title) return;

    const srcSet = $art.find('picture source[srcset]').first().attr('srcset') || '';
    const coverRaw = srcSet.split(/\s+/)[0] || img.attr('src') || `https://temp.compsci88.com/cover/normal/${ulid}.webp`;
    const coverUrl = httpsURL(coverRaw, origin);

    const tipText = strip($art.find('[data-tip]').first().attr('data-tip') || '').toUpperCase();
    const bodyText = strip($art.text());
    const kind =
      tipText === 'MANHWA' || /\bManhwa\b/i.test(bodyText)
        ? 'MANHWA'
        : tipText === 'MANHUA' || /\bManhua\b/i.test(bodyText)
          ? 'MANHUA'
          : 'MANGA';

    const statusMatch = bodyText.match(/\b(Ongoing|Complete|Completed|Hiatus|Canceled|Cancelled)\b/i);
    const yearMatch = bodyText.match(/\b(19[5-9]\d|20[0-3]\d)\b/);
    const genres = [];
    $art.find('span').each((__, sp) => {
      const t = strip($(sp).text()).replace(/,\s*$/, '');
      if (
        t &&
        t.length >= 3 &&
        t.length <= 28 &&
        /^[A-Za-z][A-Za-z\s-]+$/.test(t) &&
        !/^(Official|Ongoing|Complete|Completed|Hiatus|Manga|Manhwa|Manhua|Year|Type|Status|Author|Tags?)$/i.test(t)
      ) {
        genres.push(t);
      }
    });

    items.push({
      ...unknownManga(provider, `${provider.id}-${ulid}`, title),
      coverUrl,
      kind,
      status: statusOf(statusMatch?.[1] || 'UNKNOWN'),
      genres: [...new Set(genres)].slice(0, 20),
      ...(yearMatch ? { year: Number(yearMatch[1]) } : {})
    });
  });

  const hasNext = /View More Results|hx-get="[^"]*offset=/i.test(String(html || '')) || items.length >= 24;
  return { items, hasNext };
}

export function parseWeebCentralDetails(html, id, provider) {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://weebcentral.com/';
  const ulid = String(id || '').replace(/^weebcentral-/i, '').toUpperCase();
  const title = strip($('h1').first().text()) || strip($('title').first().text().replace(/\s*\|\s*Weeb Central.*$/i, ''));
  if (!title) throw sourceError('WeebCentral series details unavailable');

  const coverRaw =
    $('picture source[srcset]').first().attr('srcset')?.split(/\s+/)[0] ||
    $('picture img').first().attr('src') ||
    (ULID_RE.test(ulid) ? `https://temp.compsci88.com/cover/normal/${ulid}.webp` : '');
  const coverUrl = httpsURL(coverRaw, origin);

  let description = '';
  let status = 'UNKNOWN';
  let kind = 'MANGA';
  let author = '';
  let year;
  const genres = [];
  const altTitles = [];

  $('li').each((_, li) => {
    const strong = strip($(li).find('strong').first().text()).toLowerCase();
    if (!strong) return;
    if (strong.includes('description')) {
      description = strip($(li).find('p').text()) || strip($(li).text().replace(/^Description\s*/i, ''));
    } else if (strong.includes('associated name')) {
      $(li).find('li').each((__, altLi) => {
        const t = strip($(altLi).text());
        if (t && t !== title) altTitles.push(t);
      });
    } else if (strong.includes('author')) {
      author = $(li)
        .find('a')
        .map((__, a) => strip($(a).text()))
        .get()
        .filter(Boolean)
        .join(', ');
    } else if (strong.includes('tags') || strong.includes('genre')) {
      $(li)
        .find('a')
        .each((__, a) => {
          const g = strip($(a).text());
          if (g) genres.push(g);
        });
    } else if (strong.includes('type')) {
      const val = strip($(li).find('a').text() || $(li).text()).toUpperCase();
      if (val.includes('MANHWA')) kind = 'MANHWA';
      else if (val.includes('MANHUA')) kind = 'MANHUA';
      else if (val.includes('MANGA')) kind = 'MANGA';
    } else if (strong.includes('status')) {
      status = statusOf($(li).find('a').text() || $(li).text());
    } else if (strong.includes('released')) {
      const ym = strip($(li).text()).match(/\b(19[5-9]\d|20[0-3]\d)\b/);
      if (ym) year = Number(ym[1]);
    }
  });

  if (!description) {
    description = strip($('meta[name="description"]').attr('content') || '');
  }

  // Extract latest chapter from visible chapter list preview if present
  const firstChapterLabel = strip($('a[href*="/chapters/"] span.grow > span').first().text() || $('a[href*="/chapters/"] span').first().text());
  const firstChapterNum = extractWeebCentralChapterNumber(firstChapterLabel);
  const firstChapterSeason = extractWeebCentralSeason(firstChapterLabel);
  const latestChapter =
    firstChapterSeason === null && Number.isFinite(firstChapterNum) && firstChapterNum > 0
      ? `Ch. ${firstChapterNum}`
      : undefined;

  return {
    ...unknownManga(provider, id, title),
    description,
    coverUrl,
    status,
    kind,
    genres: [...new Set(genres)].slice(0, 30),
    altTitles: [...new Set(altTitles)].slice(0, 30),
    ...(latestChapter ? { latestChapter } : {}),
    ...(author ? { author } : {}),
    ...(year ? { year } : {})
  };
}

export function parseWeebCentralChapters(html, mangaId, provider) {
  const $ = load(String(html || ''));
  const seenIds = new Set();
  const rows = [];

  $('a[href*="/chapters/"]').each((_, el) => {
    const $a = $(el);
    const href = String($a.attr('href') || '');
    const m = CHAPTER_URL_RE.exec(href);
    if (!m) return;
    const cid = m[1].toUpperCase();
    if (!ULID_RE.test(cid) || seenIds.has(cid)) return;
    seenIds.add(cid);

    const labelSpan = $a.find('span.grow > span').first();
    const rawLabel = strip(labelSpan.text() || $a.find('span').first().text() || $a.text());
    const num = extractWeebCentralChapterNumber(rawLabel);
    const season = extractWeebCentralSeason(rawLabel);
    const timeAttr = $a.find('time').attr('datetime') || '';
    const parsedTime = Date.parse(timeAttr);
    const publishDate = Number.isFinite(parsedTime) && parsedTime > 0 ? parsedTime : 0;

    rows.push({ cid, rawLabel, num, season, publishDate });
  });

  const numbered = assignWeebCentralChapterNumbers(rows);
  return numbered
    .map(row => ({
      id: `${provider.id}:${row.cid}`,
      mangaId,
      sourceId: provider.id,
      chapterNumber: row.chapterNumber,
      title: row.rawLabel || `Chapter ${row.chapterNumber}`,
      language: provider.language || 'en',
      publishDate: row.publishDate
    }))
    .sort((a, b) => b.chapterNumber - a.chapterNumber);
}

export function parseWeebCentralPages(html, chapterId, provider) {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://weebcentral.com/';
  const urls = [];
  const seen = new Set();

  $('img').each((_, el) => {
    const raw = $(el).attr('src') || $(el).attr('data-src') || '';
    if (!raw || /\/static\/|broken_image|placeholder|loading\.gif|\.svg(?:$|\?)/i.test(raw)) return;
    const url = httpsURL(raw, origin);
    if (!url || seen.has(url)) return;
    seen.add(url);
    urls.push(url);
  });

  if (!urls.length) {
    throw sourceError('No public chapter pages available from WeebCentral.');
  }
  return {
    chapterId,
    pages: urls.map((url, index) => ({ index, url })),
    credits: [{ name: provider.name || 'WeebCentral', url: origin }]
  };
}

export function createWeebCentralAdapter(p, read) {
  const origin = p.website || 'https://weebcentral.com/';
  const extractSeriesUlid = id => {
    const prefix = p.id + '-';
    const raw = typeof id === 'string' && id.startsWith(prefix) ? id.slice(prefix.length) : String(id || '');
    const ulid = raw.split('-')[0].split('~')[0].trim().toUpperCase();
    if (!ULID_RE.test(ulid)) throw sourceError('Invalid WeebCentral series identity', 400);
    return ulid;
  };
  const extractChapterUlid = id => {
    const m = new RegExp('^' + p.id + ':([0-9A-Z]{26})$', 'i').exec(String(id || ''));
    if (!m) throw sourceError('Invalid WeebCentral chapter identity', 400);
    return m[1].toUpperCase();
  };

  return {
    async call(action, params = {}) {
      if (['search', 'popular', 'latest'].includes(action)) {
        const page = pageNumber(params.page);
        const qText = String(params.q || '').trim();
        const filters = params.filters || {};
        const limit = 32;
        const offset = (page - 1) * limit;
        const runSearch = async textValue => {
          const url = new URL('/search/data', origin);
          url.searchParams.set('limit', String(limit));
          url.searchParams.set('offset', String(offset));
          url.searchParams.set('display_mode', 'Full Display');
          url.searchParams.set('official', 'Any');
          url.searchParams.set('anime', 'Any');
          url.searchParams.set('adult', textValue ? 'Any' : 'False');
          url.searchParams.set('order', 'Descending');
          if (textValue) {
            url.searchParams.set('text', textValue);
            url.searchParams.set(
              'sort',
              filters.sort === 'LATEST'
                ? 'Latest Updates'
                : filters.sort === 'POPULAR'
                  ? 'Popularity'
                  : 'Best Match'
            );
          } else {
            url.searchParams.set(
              'sort',
              action === 'latest' || filters.sort === 'LATEST' ? 'Latest Updates' : 'Popularity'
            );
          }
          if (filters.kind && ['MANGA', 'MANHWA', 'MANHUA'].includes(filters.kind)) {
            url.searchParams.append(
              'included_type',
              filters.kind[0] + filters.kind.slice(1).toLowerCase()
            );
          }
          const html = await read(url.href);
          return parseWeebCentralSearch(html, p);
        };

        let parsed = await runSearch(qText);
        if (qText && !parsed.items.length) {
          // WeebCentral search fails on apostrophes/contractions/punctuation (e.g. "I'm the Queen in This Life")
          const noContraction = qText
            .replace(/\b\w+['’`´]\w+\b/g, ' ')
            .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
            .replace(/\s+/g, ' ')
            .trim();
          const strippedPunct = qText
            .replace(/['’`´]+/g, '')
            .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
            .replace(/\s+/g, ' ')
            .trim();
          const fallbacks = [...new Set([noContraction, strippedPunct])]
            .filter(fb => fb && fb.length >= 4 && fb.toLowerCase() !== qText.toLowerCase());
          for (const fb of fallbacks) {
            const retry = await runSearch(fb);
            if (retry.items.length) {
              parsed = retry;
              break;
            }
          }
        }
        const items = qText
          ? parsed.items
          : parsed.items.filter(item => !isAdultContent(item));
        return applyPageFilters(
          { items, ...(parsed.hasNext ? { nextPage: page + 1 } : {}) },
          filters
        );
      }

      if (action === 'details') {
        const ulid = extractSeriesUlid(params.id);
        const html = await read(new URL(`/series/${ulid}`, origin).href);
        return parseWeebCentralDetails(html, params.id, p);
      }

      if (action === 'chapters') {
        const ulid = extractSeriesUlid(params.id);
        const html = await read(new URL(`/series/${ulid}/full-chapter-list`, origin).href);
        return parseWeebCentralChapters(html, params.id, p);
      }

      if (action === 'pages') {
        const cid = extractChapterUlid(params.id);
        const url = new URL(
          `/chapters/${cid}/images?is_prev=False&current_page=1&reading_style=long_strip`,
          origin
        ).href;
        const html = await read(url);
        return parseWeebCentralPages(html, params.id, p);
      }

      throw sourceError('Unsupported WeebCentral operation', 400);
    }
  };
}
