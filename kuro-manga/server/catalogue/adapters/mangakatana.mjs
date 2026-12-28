import { load } from 'cheerio';
import { unknownManga, strip, statusOf, httpsURL, pageNumber, timestamp, applyPageFilters } from './common.mjs';
import { sourceError } from '../transport.mjs';
import { isAdultContent } from '../../../client/content-policy.mjs';

const SERIES_SLUG_RE = /\/manga\/([a-z0-9._-]+)(?:\/)?$/i;
const CHAPTER_URL_RE = /\/manga\/([a-z0-9._-]+)\/(c[0-9a-z._-]+)(?:\/)?$/i;

export function extractMangaKatanaChapterNumber(label, seg = '') {
  const clean = strip(label || '');
  const segMatch = String(seg || '').match(/^c(\d+(?:\.\d+)?)/i);
  if (segMatch) {
    const n = Number(segMatch[1]);
    if (Number.isFinite(n)) return n;
  }
  const explicit = clean.match(/(?:chapter|ch\.?|episode|ep\.?)\s*#?\s*(\d+(?:\.\d+)?)/i);
  if (explicit) {
    const n = Number(explicit[1]);
    if (Number.isFinite(n)) return n;
  }
  if (/\bprologue\b|\bpilot\b/i.test(clean)) return 0;
  const anyNum = clean.match(/(\d+(?:\.\d+)?)/);
  return anyNum && Number.isFinite(Number(anyNum[1])) ? Number(anyNum[1]) : NaN;
}

function inferKind(genres = [], title = '') {
  const hay = `${title} ${genres.join(' ')}`.toLowerCase();
  if (/\b(manhwa|webtoon|long strip)\b/.test(hay)) return 'MANHWA';
  if (/\b(manhua|cultivation)\b/.test(hay)) return 'MANHUA';
  return 'MANGA';
}

export function parseMangaKatanaDetails(html, id, provider) {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://mangakatana.com/';
  const title = strip($('h1.heading').first().text()) || strip($('title').first().text());
  if (!title) throw sourceError('MangaKatana series details unavailable');

  const coverRaw =
    $('.cover img').first().attr('src') ||
    $('.cover img').first().attr('data-src') ||
    $('meta[property="og:image"]').attr('content') ||
    '';
  const coverUrl = httpsURL(coverRaw, origin);
  const description =
    strip($('.summary p').text()) ||
    strip($('meta[name="description"]').attr('content') || '').replace(/^Summary:\s*/i, '');
  const genres = [
    ...new Set(
      $('.genres a')
        .map((_, a) => strip($(a).text()))
        .get()
        .filter(Boolean)
    )
  ].slice(0, 30);
  const author = $('.authors a')
    .map((_, a) => strip($(a).text()))
    .get()
    .filter(Boolean)
    .join(', ');
  const altTitles = strip($('.alt_name').text())
    .split(/\s*[;,]\s*/)
    .map(strip)
    .filter(t => t && t !== title)
    .slice(0, 20);
  const status = statusOf($('.d_status, .value.status').first().text());

  const firstChLink = $('.chapters table tr .chapter a').first();
  const firstChHref = String(firstChLink.attr('href') || '');
  const firstSeg = CHAPTER_URL_RE.exec(firstChHref)?.[2] || '';
  const latestNum = extractMangaKatanaChapterNumber(firstChLink.text(), firstSeg);

  return {
    ...unknownManga(provider, id, title),
    description,
    coverUrl,
    status,
    kind: inferKind(genres, title),
    genres,
    altTitles,
    ...(author ? { author } : {}),
    ...(Number.isFinite(latestNum) && latestNum > 0 ? { latestChapter: `Ch. ${latestNum}` } : {})
  };
}

export function parseMangaKatanaList(html, provider) {
  const $ = load(String(html || ''));
  const origin = provider?.website || 'https://mangakatana.com/';
  const items = [];
  const seen = new Set();

  // MangaKatana redirects exact single-result searches directly to the series page
  if (!$('#book_list .item').length && $('h1.heading').length) {
    const canonical = String($('link[rel="canonical"]').attr('href') || $('meta[property="og:url"]').attr('content') || '');
    const slugMatch = SERIES_SLUG_RE.exec(canonical);
    if (slugMatch) {
      const id = `${provider.id}-${slugMatch[1]}`;
      return { items: [parseMangaKatanaDetails(html, id, provider)], hasNext: false };
    }
  }

  $('#book_list .item').each((_, el) => {
    const $card = $(el);
    const $titleLink = $card.find('h3.title a').first();
    const href = String($titleLink.attr('href') || '');
    const m = SERIES_SLUG_RE.exec(href);
    if (!m) return;
    const slug = m[1];
    if (seen.has(slug)) return;
    seen.add(slug);

    const title = strip($titleLink.text());
    if (!title) return;

    const $img = $card.find('.wrap_img img, img').first();
    const coverUrl = httpsURL($img.attr('src') || $img.attr('data-src') || '', origin);
    const genres = [
      ...new Set(
        $card
          .find('.genres a')
          .map((__, a) => strip($(a).text()))
          .get()
          .filter(Boolean)
      )
    ].slice(0, 20);
    const status = statusOf($card.find('.status').first().text());
    const description = strip($card.find('.summary').first().text());
    const $chLink = $card.find('.chapter a').first();
    const chSeg = CHAPTER_URL_RE.exec(String($chLink.attr('href') || ''))?.[2] || '';
    const latestNum = extractMangaKatanaChapterNumber($chLink.text(), chSeg);

    items.push({
      ...unknownManga(provider, `${provider.id}-${slug}`, title),
      coverUrl,
      description,
      status,
      kind: inferKind(genres, title),
      genres,
      ...(Number.isFinite(latestNum) && latestNum > 0 ? { latestChapter: `Ch. ${latestNum}` } : {})
    });
  });

  const hasNext = $('a.next.page-numbers, ul.uk-pagination a.next').length > 0;
  return { items, hasNext };
}

export function parseMangaKatanaChapters(html, mangaId, provider) {
  const $ = load(String(html || ''));
  const expectedSlug = String(mangaId || '').replace(new RegExp(`^${provider.id}-`, 'i'), '').toLowerCase();
  const seenSegs = new Set();
  const byNumber = new Map();

  $('.chapters table tr').each((_, tr) => {
    const $tr = $(tr);
    const $a = $tr.find('.chapter a').first();
    const href = String($a.attr('href') || '');
    const m = CHAPTER_URL_RE.exec(href);
    if (!m) return;
    const [, slug, seg] = m;
    if (expectedSlug && slug.toLowerCase() !== expectedSlug) return;
    const segKey = seg.toLowerCase();
    if (seenSegs.has(segKey)) return;
    seenSegs.add(segKey);

    const label = strip($a.text()) || `Chapter ${seg}`;
    const num = extractMangaKatanaChapterNumber(label, seg);
    if (!Number.isFinite(num)) return;
    const key = Math.round(num * 1000);
    if (byNumber.has(key)) return;
    const dateText = strip($tr.find('.update_time').first().text());
    byNumber.set(key, {
      id: `${provider.id}:${slug}~${seg}`,
      mangaId,
      sourceId: provider.id,
      chapterNumber: num,
      title: label,
      language: provider.language || 'en',
      publishDate: timestamp(dateText)
    });
  });

  return [...byNumber.values()].sort((a, b) => b.chapterNumber - a.chapterNumber);
}

export function parseMangaKatanaPages(html, chapterId, provider) {
  const origin = provider?.website || 'https://mangakatana.com/';
  const text = String(html || '');
  let bestUrls = [];
  let bestVar = '';

  const arrayMatches = text.matchAll(/var\s+(thzq|ytaw|htnq)\s*=\s*\[([\s\S]*?)\]/g);
  for (const match of arrayMatches) {
    const varName = match[1];
    const body = match[2];
    const candidate = [];
    const seen = new Set();
    for (const m of body.matchAll(/['"](https?:\/\/[^'"]+)['"]/g)) {
      const url = httpsURL(m[1], origin);
      if (url && !seen.has(url)) {
        seen.add(url);
        candidate.push(url);
      }
    }
    if (
      candidate.length > bestUrls.length ||
      (candidate.length === bestUrls.length && varName === 'thzq' && bestVar !== 'thzq')
    ) {
      bestUrls = candidate;
      bestVar = varName;
    }
  }

  const urls = bestUrls;
  const seen = new Set(urls);

  if (!urls.length) {
    const $ = load(text);
    $('#imgs img, .wrap_img img').each((_, el) => {
      const raw = $(el).attr('data-src') || $(el).attr('src') || '';
      const url = httpsURL(raw, origin);
      if (url && !seen.has(url) && !/\/static\/|loading\.gif/i.test(url)) {
        seen.add(url);
        urls.push(url);
      }
    });
  }

  if (!urls.length) {
    throw sourceError('No public chapter pages available from MangaKatana.');
  }
  return {
    chapterId,
    pages: urls.map((url, index) => ({ index, url })),
    credits: [{ name: provider.name || 'MangaKatana', url: origin }]
  };
}

export function createMangaKatanaAdapter(p, read) {
  const origin = p.website || 'https://mangakatana.com/';

  const readHtmlWithRetry = async url => {
    const html = await read(url);
    if (typeof html === 'string' && html.trim().length > 120) return html;
    await new Promise(resolve => setTimeout(resolve, 450));
    return await read(url);
  };

  const extractSlug = id => {
    const prefix = p.id + '-';
    const raw = typeof id === 'string' && id.startsWith(prefix) ? id.slice(prefix.length) : String(id || '');
    if (!/^[a-z0-9._-]{1,180}$/i.test(raw)) throw sourceError('Invalid MangaKatana series identity', 400);
    return raw;
  };

  const extractChapterParts = id => {
    const prefix = p.id + ':';
    const raw = typeof id === 'string' && id.startsWith(prefix) ? id.slice(prefix.length) : String(id || '');
    const m = /^([a-z0-9._-]{1,180})~(c[0-9a-z._-]+)$/i.exec(raw);
    if (!m) throw sourceError('Invalid MangaKatana chapter identity', 400);
    return { slug: m[1], seg: m[2] };
  };

  return {
    async call(action, params = {}) {
      if (['search', 'popular', 'latest'].includes(action)) {
        const page = pageNumber(params.page);
        const qText = String(params.q || '').trim();
        const filters = params.filters || {};
        let url;
        if (qText) {
          url = new URL(page > 1 ? `/page/${page}` : '/', origin);
          url.searchParams.set('search', qText);
          url.searchParams.set('search_by', 'book_name');
        } else if (action === 'latest' || filters.sort === 'LATEST') {
          url = new URL(page > 1 ? `/latest/page/${page}` : '/latest', origin);
        } else {
          url = new URL(page > 1 ? `/manga/page/${page}` : '/manga', origin);
          url.searchParams.set('filter', '1');
          url.searchParams.set('order', 'numc');
        }
        const html = await readHtmlWithRetry(url.href);
        const parsed = parseMangaKatanaList(html, p);
        const items = qText
          ? parsed.items
          : parsed.items.filter(item => !isAdultContent(item));
        return applyPageFilters(
          { items, ...(parsed.hasNext ? { nextPage: page + 1 } : {}) },
          filters
        );
      }

      if (action === 'details') {
        const slug = extractSlug(params.id);
        const html = await readHtmlWithRetry(new URL(`/manga/${slug}`, origin).href);
        return parseMangaKatanaDetails(html, params.id, p);
      }

      if (action === 'chapters') {
        const slug = extractSlug(params.id);
        const html = await readHtmlWithRetry(new URL(`/manga/${slug}`, origin).href);
        return parseMangaKatanaChapters(html, params.id, p);
      }

      if (action === 'pages') {
        const { slug, seg } = extractChapterParts(params.id);
        const html = await readHtmlWithRetry(new URL(`/manga/${slug}/${seg}`, origin).href);
        return parseMangaKatanaPages(html, params.id, p);
      }

      throw sourceError('Unsupported MangaKatana operation', 400);
    }
  };
}
