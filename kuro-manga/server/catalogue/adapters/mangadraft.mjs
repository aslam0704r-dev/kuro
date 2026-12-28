import { unknownManga, strip, httpsURL, pageNumber, applyPageFilters } from './common.mjs';
import { sourceError } from '../transport.mjs';
import { isAdultContent } from '../../../client/content-policy.mjs';

const MANGADRAFT_ORIGIN = 'https://www.mangadraft.com';
const FEATURED_ENGLISH_PROJECT_IDS = [14800]; // Dragon Ball Kakumei (ENG)

export function normalizeMangaDraftQuery(rawQuery) {
  const original = String(rawQuery || '').trim();
  const wantsEnglish = /\b(?:english|eng|en)\b/i.test(original);
  const stripped = original
    .replace(/\((?:english|eng|en)\)/gi, ' ')
    .replace(/\[(?:english|eng|en)\]/gi, ' ')
    .replace(/\b(?:in\s+)?(?:english|eng|en)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return {
    original,
    query: stripped.length >= 2 ? stripped : original,
    wantsEnglish
  };
}

export function extractMangaDraftProjectId(value, providerId = 'mangadraft') {
  const prefix = providerId + '-';
  const raw =
    typeof value === 'string' && value.startsWith(prefix)
      ? value.slice(prefix.length)
      : String(value || '');
  const projectId = raw.split('~')[0].split('-')[0].trim();
  if (!/^\d{1,12}$/.test(projectId)) {
    throw sourceError('Invalid MangaDraft title identity', 400);
  }
  return projectId;
}

export function parseMangaDraftChapterId(value, providerId = 'mangadraft') {
  const match = new RegExp('^' + providerId + ':(\\d{1,12})~(\\d{1,12})$').exec(
    String(value || '').trim()
  );
  if (!match) {
    throw sourceError('Invalid MangaDraft chapter identity', 400);
  }
  return { projectId: match[1], categoryId: match[2] };
}

export function extractFirstPageFromHtml(html) {
  const src = String(html || '');
  const match = src.match(/window\.firstPage\s*=\s*(\{[\s\S]*?\});/);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch {
    return null;
  }
}

export function mapMangaDraftStatus(statusLabel, statusId) {
  const s = String(statusLabel || '').toLowerCase();
  if (/completed|finished|termin[eé]|ended/i.test(s) || statusId === 1) return 'COMPLETED';
  if (/hiatus|pause/i.test(s) || statusId === 2) return 'HIATUS';
  if (/cancel|abandon/i.test(s) || statusId === 3) return 'CANCELLED';
  if (/progress|cours|ongoing|publishing/i.test(s) || statusId === 0) return 'ONGOING';
  return 'ONGOING';
}

function buildAltTitles(name, slug) {
  const cleanName = strip(name || '');
  const alts = new Set();
  if (/\(\s*(?:eng|en|english)\s*\)/i.test(cleanName)) {
    const base = cleanName.replace(/\s*\(\s*(?:eng|en|english)\s*\)\s*/gi, ' ').replace(/\s+/g, ' ').trim();
    if (base && base.toLowerCase() !== cleanName.toLowerCase()) {
      alts.add(base);
      alts.add(`${base} English`);
      alts.add(`${base} ENG`);
    }
  }
  const cleanSlug = String(slug || '').replace(/\.en$/i, '').replace(/[-_]+/g, ' ').trim();
  if (cleanSlug && cleanSlug.toLowerCase() !== cleanName.toLowerCase()) {
    alts.add(cleanSlug);
  }
  return [...alts];
}

function extractGenres(row) {
  if (Array.isArray(row?.genres_arr) && row.genres_arr.length) {
    return row.genres_arr.map(g => strip(String(g || ''))).filter(Boolean).slice(0, 20);
  }
  if (Array.isArray(row?.genres)) {
    return row.genres
      .map(g => strip(typeof g === 'string' ? g : g?.name || g?.title || ''))
      .filter(Boolean)
      .slice(0, 20);
  }
  if (typeof row?.genres === 'string' && row.genres.trim()) {
    return row.genres
      .split(',')
      .map(g => strip(g))
      .filter(Boolean)
      .slice(0, 20);
  }
  return [];
}

export function mapMangaDraftSeries(row, p, { explicitId, chapterCount } = {}) {
  const numId = Number(row?.id);
  if (!Number.isInteger(numId) || numId <= 0) return null;
  const title = strip(row?.name || row?.title || '');
  if (!title) return null;
  const id = explicitId || `${p.id}-${numId}`;
  const coverRaw = row.avatar_lg || row.avatar || row.avatar_sm || '';
  const coverUrl = httpsURL(coverRaw, p.website || MANGADRAFT_ORIGIN);
  const author = strip(row.user?.name || row.user?.pseudo || row.author || '');
  const genres = extractGenres(row);
  const year = row.created_at ? new Date(row.created_at).getUTCFullYear() : NaN;
  const isAdult = Boolean(row.adult || row.mature || row.is_adult);
  const projectTypeSlug = String(
    typeof row.project_type === 'string' ? row.project_type : row.project_type?.slug || ''
  ).toLowerCase();
  const kind = projectTypeSlug === 'webtoon' ? 'MANHWA' : 'MANGA';
  const altTitles = buildAltTitles(title, row.slug);
  const latestChapter =
    Number.isFinite(chapterCount) && chapterCount > 0 ? `Ch. ${chapterCount}` : undefined;

  return {
    ...unknownManga(p, id, title),
    description: strip(row.description || ''),
    coverUrl,
    altTitles,
    genres,
    status: mapMangaDraftStatus(row.project_status, row.project_status_id),
    kind,
    ...(isAdult ? { isAdult: true, contentRating: 'adult' } : { contentRating: 'safe' }),
    ...(author ? { author } : {}),
    ...(latestChapter ? { latestChapter } : {}),
    ...(Number.isFinite(year) && year > 1990 ? { year } : {}),
    identityKeys: [`mangadraft:${numId}`]
  };
}

function parseTimestamp(value) {
  if (!value) return 0;
  const ts = Date.parse(String(value));
  return Number.isFinite(ts) && ts > 0 ? ts : 0;
}

export function mapMangaDraftChapters(categoriesData, mangaId, providerId, projectId) {
  if (!categoriesData || typeof categoriesData !== 'object') return [];
  const rawChapters = [];
  const seenCatIds = new Set();

  const pushChapter = (ch, volumeNumber) => {
    if (!ch || typeof ch !== 'object') return;
    const catId = Number(ch.id);
    if (!Number.isInteger(catId) || catId <= 0 || seenCatIds.has(catId)) return;
    if (ch.published === 0 || ch.is_private === 1) return;
    if (ch.is_free === false || (Number(ch.price) > 0 && ch.is_free !== true)) return;
    if (Number(ch.nb_pages ?? 1) <= 0) return;
    seenCatIds.add(catId);
    rawChapters.push({ ...ch, _volumeNumber: volumeNumber });
  };

  const tomes = Array.isArray(categoriesData.TOME)
    ? [...categoriesData.TOME].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    : [];

  const chapterMap = categoriesData.CHAPTER;
  if (tomes.length > 0 && chapterMap && typeof chapterMap === 'object' && !Array.isArray(chapterMap)) {
    for (const tome of tomes) {
      const volNum = Number(tome.order) || undefined;
      const list = Array.isArray(chapterMap[String(tome.id)]) ? chapterMap[String(tome.id)] : [];
      const sorted = [...list].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
      for (const ch of sorted) pushChapter(ch, volNum);
    }
    // Include any chapters under keys not listed in TOME
    for (const [key, list] of Object.entries(chapterMap)) {
      if (!Array.isArray(list)) continue;
      const sorted = [...list].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
      for (const ch of sorted) pushChapter(ch, undefined);
    }
  } else if (Array.isArray(chapterMap)) {
    const sorted = [...chapterMap].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
    for (const ch of sorted) pushChapter(ch, undefined);
  } else if (chapterMap && typeof chapterMap === 'object') {
    for (const list of Object.values(chapterMap)) {
      if (!Array.isArray(list)) continue;
      const sorted = [...list].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
      for (const ch of sorted) pushChapter(ch, undefined);
    }
  }

  if (Array.isArray(categoriesData.SPECIAL)) {
    const sortedSpecial = [...categoriesData.SPECIAL].sort(
      (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)
    );
    for (const sp of sortedSpecial) pushChapter(sp, undefined);
  }

  if (rawChapters.length === 0 && tomes.length > 0) {
    for (const tome of tomes) pushChapter(tome, Number(tome.order) || undefined);
  }

  if (rawChapters.length === 0 && Array.isArray(categoriesData.ROOT)) {
    for (const rootCat of categoriesData.ROOT) pushChapter(rootCat, undefined);
  }

  return rawChapters
    .map((ch, idx) => {
      const chapterNumber = idx + 1;
      const cleanName = strip(ch.name || '');
      const title = cleanName || `Chapter ${chapterNumber}`;
      const publishDate =
        parseTimestamp(ch.published_at) ||
        parseTimestamp(ch.published_date) ||
        parseTimestamp(ch.created_at) ||
        0;
      return {
        id: `${providerId}:${projectId}~${ch.id}`,
        mangaId,
        sourceId: providerId,
        chapterNumber,
        ...(Number.isFinite(ch._volumeNumber) && ch._volumeNumber > 0
          ? { volumeNumber: ch._volumeNumber }
          : {}),
        title,
        language: 'en',
        publishDate,
        ...(Number.isFinite(Number(ch.nb_pages)) && Number(ch.nb_pages) > 0
          ? { pages: Number(ch.nb_pages) }
          : {})
      };
    })
    .sort((a, b) => b.chapterNumber - a.chapterNumber);
}

export function normalizeMangaDraftPageUrl(rawUrl, origin = MANGADRAFT_ORIGIN) {
  const href = httpsURL(rawUrl, origin);
  if (!href) return '';
  try {
    const parsed = new URL(href);
    if (parsed.pathname.startsWith('/image/page/') && !parsed.searchParams.has('size')) {
      parsed.searchParams.set('size', 'full');
    }
    return parsed.href;
  } catch {
    return href;
  }
}

export function mapMangaDraftPages(listPagesData, categoryId, firstPage, chapterId, project, p) {
  const origin = p?.website || MANGADRAFT_ORIGIN;
  let rawPages = [];
  if (listPagesData && typeof listPagesData === 'object') {
    if (Array.isArray(listPagesData[String(categoryId)])) {
      rawPages = listPagesData[String(categoryId)];
    } else if (Array.isArray(listPagesData)) {
      rawPages = listPagesData.filter(pg => !pg.cat || String(pg.cat) === String(categoryId));
    }
  }
  if (!rawPages.length && firstPage && firstPage.url) {
    rawPages = [firstPage];
  }

  const ordered = [...rawPages]
    .filter(pg => pg && typeof pg === 'object' && pg.url && pg.type !== 'ad' && Number(pg.paying || 0) === 0)
    .sort((a, b) => (Number(a.number) || 0) - (Number(b.number) || 0));

  const pages = [];
  for (const pg of ordered) {
    const url = normalizeMangaDraftPageUrl(pg.url, origin);
    if (!url) continue;
    pages.push({
      index: pages.length,
      url,
      ...(Number.isFinite(Number(pg.w)) && Number(pg.w) > 0 ? { width: Number(pg.w) } : {}),
      ...(Number.isFinite(Number(pg.h)) && Number(pg.h) > 0 ? { height: Number(pg.h) } : {})
    });
  }

  if (!pages.length || pages.length > 600) {
    throw sourceError('No public MangaDraft reading pages available', 404);
  }

  const credits = [{ name: p?.name || 'Manga Draft', url: origin }];
  if (project?.user?.name) {
    credits.push({
      name: strip(project.user.name),
      url: project.slug ? `${MANGADRAFT_ORIGIN}/manga/${project.slug}` : origin
    });
  }

  return {
    chapterId,
    pages,
    credits
  };
}

export function createMangaDraftAdapter(p, read) {
  const origin = (p.website || MANGADRAFT_ORIGIN).replace(/\/$/, '');
  const slugByProjectId = new Map();

  const rememberProject = row => {
    const numId = Number(row?.id);
    if (Number.isInteger(numId) && numId > 0 && typeof row?.slug === 'string' && row.slug.trim()) {
      slugByProjectId.set(String(numId), row.slug.trim());
    }
  };

  async function fetchProject(projectId) {
    const reply = await read(
      `${origin}/api/project/${projectId}?with=genres,user&locale=en`,
      { json: true }
    );
    const data = reply?.data || reply;
    if (!data || !data.id) throw sourceError('MangaDraft title unavailable', 404);
    rememberProject(data);
    return data;
  }

  async function fetchCategories(projectId) {
    const reply = await read(`${origin}/api/reader/${projectId}/categories?locale=en`, {
      json: true
    });
    return reply && typeof reply === 'object' ? reply : {};
  }

  async function countChapters(projectId) {
    try {
      const cats = await fetchCategories(projectId);
      const list = mapMangaDraftChapters(cats, `${p.id}-${projectId}`, p.id, projectId);
      return list.length;
    } catch {
      return 0;
    }
  }

  return {
    async call(action, params = {}) {
      if (action === 'search') {
        const filters = params.filters || {};
        const { query: cleanQuery } = normalizeMangaDraftQuery(params.q);
        if (!cleanQuery || cleanQuery.length < 2) {
          return applyPageFilters({ items: [] }, filters);
        }
        const reply = await read(
          `${origin}/api/search/autocomplete?value=${encodeURIComponent(cleanQuery)}&locale=en`,
          { json: true }
        );
        const rawList = Array.isArray(reply?.data) ? reply.data : [];
        const comicsOnly = rawList.filter(
          row => row && row.id && (!row.type || row.type === 'comics' || row.type === 'manga')
        );
        // Prefer English (language === 1) editions whenever available so readers get English chapters
        const englishOnly = comicsOnly.filter(row => Number(row.language) === 1);
        const selected = englishOnly.length > 0 ? englishOnly : comicsOnly;

        // Enrich top matches with full project metadata + chapter count in parallel
        const enriched = await Promise.all(
          selected.slice(0, 6).map(async (row, idx) => {
            rememberProject(row);
            if (idx < 3) {
              try {
                const [proj, chCount] = await Promise.all([
                  fetchProject(String(row.id)),
                  countChapters(String(row.id))
                ]);
                return mapMangaDraftSeries(proj, p, { chapterCount: chCount });
              } catch {}
            }
            return mapMangaDraftSeries(row, p);
          })
        );

        const items = enriched.filter(Boolean);
        return applyPageFilters({ items }, filters);
      }

      if (action === 'popular' || action === 'latest') {
        const page = pageNumber(params.page);
        const filters = params.filters || {};
        const orderParam = action === 'latest' ? 'updated' : 'popularity';
        const catalogUrl = `${origin}/api/catalog/projects?catalog=comics&languages[]=1&order=${orderParam}&page=${page}&locale=en`;
        const [catalogReply, featuredList] = await Promise.all([
          read(catalogUrl, { json: true }).catch(() => ({ data: [] })),
          page === 1
            ? Promise.all(
                FEATURED_ENGLISH_PROJECT_IDS.map(async pid => {
                  try {
                    const [proj, chCount] = await Promise.all([
                      fetchProject(String(pid)),
                      countChapters(String(pid))
                    ]);
                    return mapMangaDraftSeries(proj, p, { chapterCount: chCount });
                  } catch {
                    return null;
                  }
                })
              )
            : Promise.resolve([])
        ]);

        const rows = Array.isArray(catalogReply?.data) ? catalogReply.data : [];
        const items = [];
        const seen = new Set();

        for (const feat of featuredList) {
          if (feat && !isAdultContent(feat) && !seen.has(feat.id)) {
            seen.add(feat.id);
            items.push(feat);
          }
        }
        for (const row of rows) {
          rememberProject(row);
          const mapped = mapMangaDraftSeries(row, p);
          if (mapped && !isAdultContent(mapped) && !seen.has(mapped.id)) {
            seen.add(mapped.id);
            items.push(mapped);
          }
        }
        const hasNext = rows.length >= 20;
        return applyPageFilters({ items, ...(hasNext ? { nextPage: page + 1 } : {}) }, filters);
      }

      if (action === 'details') {
        const projectId = extractMangaDraftProjectId(params.id, p.id);
        const [proj, chCount] = await Promise.all([
          fetchProject(projectId),
          countChapters(projectId)
        ]);
        const mapped = mapMangaDraftSeries(proj, p, {
          explicitId: params.id,
          chapterCount: chCount
        });
        if (!mapped) throw sourceError('MangaDraft title details unavailable', 404);
        return mapped;
      }

      if (action === 'chapters') {
        const projectId = extractMangaDraftProjectId(params.id, p.id);
        const cats = await fetchCategories(projectId);
        const chapters = mapMangaDraftChapters(cats, params.id, p.id, projectId);
        if (!chapters.length) {
          throw sourceError('No public English chapters available on MangaDraft', 404);
        }
        return chapters;
      }

      if (action === 'pages') {
        const { projectId, categoryId } = parseMangaDraftChapterId(params.id, p.id);
        let slug = slugByProjectId.get(projectId);
        let project = null;
        if (!slug) {
          project = await fetchProject(projectId);
          slug = project.slug;
        }
        if (!slug) {
          throw sourceError('MangaDraft reader path unavailable', 404);
        }
        const readerHtml = await read(`${origin}/reader/${encodeURIComponent(slug)}/c.${categoryId}`);
        const firstPage = extractFirstPageFromHtml(readerHtml);
        if (!firstPage?.id) {
          throw sourceError('MangaDraft chapter pages unavailable', 404);
        }
        const listPages = await read(
          `${origin}/api/reader/listPages?first_page=${encodeURIComponent(String(firstPage.id))}&grouped_by_category=true&locale=en`,
          { json: true }
        );
        return mapMangaDraftPages(listPages, categoryId, firstPage, params.id, project, p);
      }

      throw sourceError('Unsupported MangaDraft operation', 400);
    }
  };
}
