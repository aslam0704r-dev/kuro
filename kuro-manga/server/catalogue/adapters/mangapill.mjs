import { load } from 'cheerio';
import { unknownManga, strip, statusOf, httpsURL, pageNumber, applyPageFilters } from './common.mjs';
import { sourceError } from '../transport.mjs';
import { isAdultContent } from '../../../client/content-policy.mjs';

const MANGA_HREF_RE = /^\/manga\/(\d+)\/([a-z0-9-]+)(?:\/)?$/i;
const CHAPTER_HREF_RE = /^\/chapters\/([0-9-]+)\/([a-z0-9-]+)(?:\/)?$/i;

export function extractMangaPillChapterNumber(label) {
  const clean = strip(label || '');
  if (!clean) return NaN;
  const withoutSeason = clean.replace(/^(?:season|s)\s*\d+\s*[-:·•]?\s*/i, '');
  const explicit = withoutSeason.match(
    /(?:chapter|episode|ch\.?|ep\.?|#)\s*#?\s*(\d+(?:\.\d+)?)/i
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

function inferKindFromType(typeText, title = '') {
  const t = String(typeText || '').toLowerCase();
  if (t.includes('manhwa') || t.includes('webtoon')) return 'MANHWA';
  if (t.includes('manhua')) return 'MANHUA';
  if (t.includes('manga') || t.includes('one-shot') || t.includes('doujinshi')) return 'MANGA';
  if (/\b(solo leveling|tower of god|lookism|eleceed|nano machine|villainess|omniscient)\b/i.test(title)) {
    return 'MANHWA';
  }
  return 'MANGA';
}

export function parseMangaPillHome(html, provider, mode = 'popular') {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://mangapill.com/';
  const byId = new Map();

  // First inspect cards with chapter badges (recent updates / trending chapters)
  const addCard = (href, title, coverRaw, latestChapter, typeHint = '') => {
    const m = MANGA_HREF_RE.exec(String(href || '').trim());
    if (!m) return;
    if (/\bnovel\b/i.test(typeHint)) return;
    const cleanTitle = strip(title || '').replace(/^#\d+(?:\.\d+)?\s*/, '').trim();
    if (!cleanTitle) return;
    const id = `${provider.id}-${m[1]}~${m[2]}`;
    const coverUrl = httpsURL(coverRaw || `https://cdn.readdetectiveconan.com/file/mangapill/i/${m[1]}.jpeg`, origin);
    const existing = byId.get(id);
    if (existing) {
      if (!existing.latestChapter && latestChapter) existing.latestChapter = latestChapter;
      if (!existing.coverUrl && coverUrl) existing.coverUrl = coverUrl;
      return;
    }
    byId.set(id, {
      ...unknownManga(provider, id, cleanTitle),
      coverUrl,
      kind: inferKindFromType(typeHint, cleanTitle),
      ...(latestChapter ? { latestChapter } : {})
    });
  };

  if (mode === 'latest') {
    $('a[href^="/chapters/"]').each((_, el) => {
      const $a = $(el);
      const $card = $a.closest('div').parent();
      const $mangaLink = $card.find('a[href^="/manga/"]').first();
      const href = $mangaLink.attr('href');
      if (!href) return;
      const chBadge = strip($a.text());
      const chNum = extractMangaPillChapterNumber(chBadge);
      const latestChapter = Number.isFinite(chNum) && chNum > 0 ? `Ch. ${chNum}` : undefined;
      const title =
        strip($mangaLink.find('.font-black, .font-bold, div').first().text()) ||
        strip($mangaLink.text()) ||
        strip($card.find('img').first().attr('alt') || '');
      const $img = $card.find('img').first();
      const coverRaw = $img.attr('data-src') || $img.attr('src') || '';
      addCard(href, title, coverRaw, latestChapter);
    });
  }

  $('a[href^="/manga/"]').each((_, el) => {
    const $a = $(el);
    const href = $a.attr('href');
    if (!MANGA_HREF_RE.test(String(href || ''))) return;
    const $card = $a.parent().hasClass('flex') ? $a.parent().parent() : $a.parent();
    const $img = $card.find('img').first();
    const coverRaw = $img.attr('data-src') || $img.attr('src') || '';
    const rawText = strip($card.text());
    const chMatch = rawText.match(/#(\d+(?:\.\d+)?)\b/);
    const latestChapter = chMatch ? `Ch. ${chMatch[1]}` : undefined;
    const title =
      strip($card.find('.font-black, .font-bold, .leading-tight').first().text()) ||
      strip($a.text()) ||
      strip($img.attr('alt') || '');
    const typeHint = strip($card.find('.text-xs').text());
    addCard(href, title, coverRaw, latestChapter, typeHint);
  });

  return { items: [...byId.values()].slice(0, 48), hasNext: false };
}

export function parseMangaPillSearch(html, provider) {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://mangapill.com/';
  const byId = new Map();

  $('a[href^="/manga/"]').each((_, el) => {
    const $a = $(el);
    const href = String($a.attr('href') || '').trim();
    const m = MANGA_HREF_RE.exec(href);
    if (!m) return;
    const $card = $a.parent().hasClass('flex') ? $a.parent().parent() : $a.parent();
    const badgeTexts = $card
      .find('div.text-xs, span.text-xs')
      .map((__, b) => strip($(b).text()).toLowerCase())
      .get();
    if (badgeTexts.includes('novel') || badgeTexts.includes('light novel')) return;

    const id = `${provider.id}-${m[1]}~${m[2]}`;
    const $titleDiv = $card.find('.font-black, .leading-tight').first();
    const title = strip($titleDiv.text()) || strip($a.text()) || strip($card.find('img').attr('alt') || '');
    if (!title) return;

    const $img = $card.find('img').first();
    const coverRaw = $img.attr('data-src') || $img.attr('src') || '';
    const coverUrl = httpsURL(coverRaw || `https://cdn.readdetectiveconan.com/file/mangapill/i/${m[1]}.jpeg`, origin);

    const typeText = badgeTexts.find(t => ['manga', 'manhwa', 'manhua', 'one-shot', 'doujinshi'].includes(t)) || '';
    const statusText = badgeTexts.find(t => ['publishing', 'finished', 'hiatus', 'discontinued', 'ongoing', 'completed'].includes(t)) || '';
    const yearText = badgeTexts.find(t => /^(19[5-9]\d|20[0-3]\d)$/.test(t));

    if (!byId.has(id)) {
      byId.set(id, {
        ...unknownManga(provider, id, title),
        coverUrl,
        kind: inferKindFromType(typeText, title),
        status: statusOf(statusText === 'publishing' ? 'ONGOING' : statusText === 'finished' ? 'COMPLETED' : statusText),
        ...(yearText ? { year: Number(yearText) } : {})
      });
    }
  });

  const hasNext = $('a[href*="page="]').filter((_, a) => /next/i.test($(a).text())).length > 0;
  return { items: [...byId.values()], hasNext };
}

export function parseMangaPillDetails(html, id, provider) {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://mangapill.com/';
  const title = strip($('h1').first().text()) || strip($('title').first().text().replace(/\s*-\s*Mangapill.*$/i, ''));
  if (!title) throw sourceError('MangaPill series details unavailable');

  const coverRaw =
    $('img[data-src*="mangapill"], img[src*="mangapill"]').first().attr('data-src') ||
    $('img[data-src*="mangapill"], img[src*="mangapill"]').first().attr('src') ||
    $('meta[property="og:image"]').attr('content') ||
    '';
  const coverUrl = httpsURL(coverRaw, origin);
  const description =
    strip($('p.text-sm').first().text()) ||
    strip($('meta[name="description"]').attr('content') || '');

  const genres = [
    ...new Set(
      $('a[href*="genre="]')
        .map((_, a) => strip($(a).text()))
        .get()
        .filter(Boolean)
    )
  ].slice(0, 30);

  let status = 'UNKNOWN';
  let kind = 'MANGA';
  let year;
  $('div').each((_, div) => {
    const label = strip($(div).children('div.text-secondary').first().text()).toLowerCase();
    if (!label) return;
    const val = strip($(div).children('div').last().text());
    if (label === 'status') {
      status = statusOf(val === 'publishing' ? 'ONGOING' : val === 'finished' ? 'COMPLETED' : val);
    } else if (label === 'type') {
      kind = inferKindFromType(val, title);
    } else if (label === 'year' && /^\d{4}$/.test(val)) {
      year = Number(val);
    }
  });

  const firstChText = strip($('a[href^="/chapters/"]').first().text());
  const latestNum = extractMangaPillChapterNumber(firstChText);

  return {
    ...unknownManga(provider, id, title),
    description,
    coverUrl,
    status,
    kind,
    genres,
    ...(Number.isFinite(latestNum) && latestNum > 0 ? { latestChapter: `Ch. ${latestNum}` } : {}),
    ...(year ? { year } : {})
  };
}

export function parseMangaPillChapters(html, mangaId, provider) {
  const $ = load(String(html || ''));
  const seenIds = new Set();
  const byNumber = new Map();
  const rows = [];

  $('a[href^="/chapters/"]').each((_, el) => {
    const $a = $(el);
    const href = String($a.attr('href') || '').trim();
    const m = CHAPTER_HREF_RE.exec(href);
    if (!m) return;
    const chKey = `${m[1]}~${m[2]}`;
    if (seenIds.has(chKey)) return;
    seenIds.add(chKey);

    const rawLabel = strip($a.text()) || `Chapter ${rows.length + 1}`;
    const num = extractMangaPillChapterNumber(rawLabel);
    rows.push({ chKey, rawLabel, num });
  });

  const total = rows.length;
  rows.forEach((row, idx) => {
    const chapterNumber = Number.isFinite(row.num) ? row.num : Math.max(0, total - idx);
    const key = Math.round(chapterNumber * 1000);
    if (byNumber.has(key)) return;
    byNumber.set(key, {
      id: `${provider.id}:${row.chKey}`,
      mangaId,
      sourceId: provider.id,
      chapterNumber,
      title: row.rawLabel || `Chapter ${chapterNumber}`,
      language: provider.language || 'en',
      publishDate: 0
    });
  });

  return [...byNumber.values()].sort((a, b) => b.chapterNumber - a.chapterNumber);
}

export function parseMangaPillPages(html, chapterId, provider) {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://mangapill.com/';
  const urls = [];
  const seen = new Set();

  $('chapter-page img, img.js-page, img[data-src*="mangap/"], img[src*="mangap/"]').each((_, el) => {
    const raw = $(el).attr('data-src') || $(el).attr('src') || '';
    if (!raw || /\/static\/|placeholder|favicon|\.svg(?:$|\?)/i.test(raw)) return;
    const url = httpsURL(raw, origin);
    if (!url || seen.has(url)) return;
    seen.add(url);
    urls.push(url);
  });

  if (!urls.length) {
    throw sourceError('No public chapter pages available from MangaPill.');
  }
  return {
    chapterId,
    pages: urls.map((url, index) => ({ index, url })),
    credits: [{ name: provider.name || 'MangaPill', url: origin }]
  };
}

export function createMangaPillAdapter(p, read) {
  const origin = p.website || 'https://mangapill.com/';

  const decodeSeriesPath = id => {
    const prefix = p.id + '-';
    const raw = typeof id === 'string' && id.startsWith(prefix) ? id.slice(prefix.length) : String(id || '');
    const match = /^(\d+)~([a-z0-9-]+)$/i.exec(raw);
    if (!match) throw sourceError('Invalid MangaPill series identity', 400);
    return `/manga/${match[1]}/${match[2]}`;
  };

  const decodeChapterPath = id => {
    const prefix = p.id + ':';
    const raw = typeof id === 'string' && id.startsWith(prefix) ? id.slice(prefix.length) : String(id || '');
    const match = /^([0-9-]+)~([a-z0-9-]+)$/i.exec(raw);
    if (!match) throw sourceError('Invalid MangaPill chapter identity', 400);
    return `/chapters/${match[1]}/${match[2]}`;
  };

  return {
    async call(action, params = {}) {
      if (['search', 'popular', 'latest'].includes(action)) {
        const page = pageNumber(params.page);
        const qText = String(params.q || '').trim();
        const filters = params.filters || {};
        if (qText) {
          const url = new URL('/search', origin);
          url.searchParams.set('q', qText);
          if (page > 1) url.searchParams.set('page', String(page));
          const html = await read(url.href);
          const parsed = parseMangaPillSearch(html, p);
          return applyPageFilters(
            { items: parsed.items, ...(parsed.hasNext ? { nextPage: page + 1 } : {}) },
            filters
          );
        }
        const html = await read(new URL('/', origin).href);
        const parsed = parseMangaPillHome(html, p, action === 'latest' ? 'latest' : 'popular');
        const items = parsed.items.filter(item => !isAdultContent(item));
        return applyPageFilters({ items }, filters);
      }

      if (action === 'details') {
        const path = decodeSeriesPath(params.id);
        const html = await read(new URL(path, origin).href);
        return parseMangaPillDetails(html, params.id, p);
      }

      if (action === 'chapters') {
        const path = decodeSeriesPath(params.id);
        const html = await read(new URL(path, origin).href);
        return parseMangaPillChapters(html, params.id, p);
      }

      if (action === 'pages') {
        const path = decodeChapterPath(params.id);
        const html = await read(new URL(path, origin).href);
        return parseMangaPillPages(html, params.id, p);
      }

      throw sourceError('Unsupported MangaPill operation', 400);
    }
  };
}
