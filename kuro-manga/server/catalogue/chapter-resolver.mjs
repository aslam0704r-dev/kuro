const STOP_WORDS = new Set(['the', 'a', 'an', 'of', 'in', 'to', 'for', 'and', 'or', 'on', 'at', 'by', 'is', 'my', 'no', 'wa', 'ga']);

const SEQUEL_SPINOFF_TOKEN_RE = /^(ragnarok|urek|mazino|sequel|spin|spinoff|gaiden|ii|iii|iv|part|anthology|doujin|fan|colored|extra|side|special|oneshot|zero|origin|origins|returns|reborn|remake|season|vol|volume|novel|novels|chronicles|prologue|epilogue|stories|story|after|next|2|3|4)$/i;

const EDITION_TAG_RE = /\s*(?:\((?:official|colored|full\s*color|eng|english|digital|webtoon|manhwa|manga|uncensored|remastered)[^)]*\)|\[(?:official|colored|eng|english|webtoon)[^\]]*\])\s*$/gi;

export function normalizeTitleKey(value) {
  return String(value || '')
    .replace(EDITION_TAG_RE, '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`´]s\b/gi, '')
    .replace(/['’`´]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseExpectedChapterNumber(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const match = String(value || '').match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 0;
}

function significantTokens(normalized) {
  const all = normalized.split(' ').filter(Boolean);
  const sig = all.filter(w => w.length > 1 && !STOP_WORDS.has(w));
  return sig.length ? sig : all;
}

function hasSubtitleSeparator(raw) {
  return /[:：~—]|\s-\s/.test(String(raw || '').replace(EDITION_TAG_RE, ''));
}

export function titleMatchScore(candidateTitle, referenceTitles) {
  const candNorm = normalizeTitleKey(candidateTitle);
  if (!candNorm) return 0;
  const candTokens = new Set(significantTokens(candNorm));
  if (!candTokens.size) return 0;
  const candHasSub = hasSubtitleSeparator(candidateTitle);

  let best = 0;
  for (const ref of referenceTitles || []) {
    const refNorm = normalizeTitleKey(ref);
    if (!refNorm) continue;
    if (candNorm === refNorm) return 1.0;

    const refTokens = new Set(significantTokens(refNorm));
    if (!refTokens.size) continue;
    const refHasSub = hasSubtitleSeparator(ref);

    // Guard against sequel/spin-off mismatches (e.g. "Solo Leveling: Ragnarok", "Tower of God: Urek Mazino")
    const diffTokens = [
      ...[...candTokens].filter(w => !refTokens.has(w)),
      ...[...refTokens].filter(w => !candTokens.has(w))
    ];
    if (diffTokens.some(w => SEQUEL_SPINOFF_TOKEN_RE.test(w))) {
      continue;
    }

    // For short 1-2 word titles, reject extra unmatched words if one side has a subtitle separator
    // (prevents "Tower of God" matching "Tower of God: Urek Mazino" or "The King" matching "The King of Bugs")
    if (Math.min(candTokens.size, refTokens.size) <= 2 && candHasSub !== refHasSub) {
      continue;
    }

    // Tight prefix/containment match ONLY for minor 1-word suffix variations like
    // "Omniscient Reader" vs "Omniscient Reader's Viewpoint" (never multi-word spin-off subtitles)
    const shorter = candNorm.length <= refNorm.length ? candNorm : refNorm;
    const longer = candNorm.length <= refNorm.length ? refNorm : candNorm;
    const shortWords = significantTokens(shorter);
    const longWords = significantTokens(longer);
    if (
      shorter.length >= 10 &&
      shortWords.length >= 2 &&
      longWords.length <= shortWords.length + 1 &&
      candHasSub === refHasSub &&
      (longer.startsWith(shorter + ' ') || longer.endsWith(' ' + shorter))
    ) {
      const ratio = shortWords.length / Math.max(1, longWords.length);
      if (ratio >= 0.66) {
        best = Math.max(best, 0.87 + 0.08 * ratio);
        continue;
      }
    }

    let overlap = 0;
    for (const w of candTokens) {
      if (refTokens.has(w)) overlap++;
    }
    if (!overlap) continue;

    // For 1-2 significant-token titles, require exact token set equality
    if (Math.min(candTokens.size, refTokens.size) <= 2) {
      if (overlap === candTokens.size && overlap === refTokens.size) {
        best = Math.max(best, 0.96);
      }
      continue;
    }

    // For longer titles, require high token Jaccard overlap so distinct stories sharing
    // generic words ("The Villainess...", "Return of the...") never collide
    const jaccard = overlap / (candTokens.size + refTokens.size - overlap);
    const containment = overlap / Math.min(candTokens.size, refTokens.size);
    const score = jaccard * 0.78 + containment * 0.22;
    if (overlap >= 3 && jaccard >= 0.75) {
      best = Math.max(best, score);
    }
  }
  return best;
}

export function pickBestSeriesMatch(candidates, referenceTitles, minScore = 0.86) {
  if (!Array.isArray(candidates) || !candidates.length) return null;
  let bestItem = null;
  let bestScore = 0;
  for (const item of candidates) {
    if (!item?.id || !item?.title) continue;
    const titlesToCheck = [item.title, ...(Array.isArray(item.altTitles) ? item.altTitles : [])];
    let itemScore = 0;
    for (const t of titlesToCheck) {
      itemScore = Math.max(itemScore, titleMatchScore(t, referenceTitles));
    }
    if (itemScore > bestScore) {
      bestScore = itemScore;
      bestItem = item;
    }
  }
  return bestScore >= minScore ? { item: bestItem, score: bestScore } : null;
}

const ENGLISH_HINT_RE = /\b(the|of|in|to|for|and|with|from|this|that|is|are|am|was|be|my|your|our|not|can|will|story|life|world|king|queen|duke|emperor|villain|villainess|dragon|original|hero|saint|saintess|god|tower|leveling|reader|family|master)\b/i;
const ROMANIZED_HINT_RE = /\b(wa|ga|wo|no|ni|de|shite|desu|masu|kun|san|sama|chan|reijou|koushaku|ouji|maou|isekai|tensei|akuyaku|eonni|ibeon|saeng|naega|hwangje|wonjag|amuna|naneun|geugeol)\b/i;

export function buildSearchQueries(title, altTitles = []) {
  const raw = [title, ...(Array.isArray(altTitles) ? altTitles : [])]
    .map(t => String(t || '').replace(EDITION_TAG_RE, '').trim())
    .filter(t => t.length >= 2 && t.length <= 140);

  // Prefer primary title + true English altTitles over romanized/non-Latin scripts
  const primary = [];
  const englishAlt = [];
  const romanizedAlt = [];
  const other = [];
  const seen = new Set();
  for (let i = 0; i < raw.length; i++) {
    const q = raw[i];
    const key = normalizeTitleKey(q);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const asciiLetters = (q.match(/[A-Za-z]/g) || []).length;
    if (i === 0 && asciiLetters >= Math.max(3, q.length * 0.45)) {
      primary.push(q);
    } else if (asciiLetters >= Math.max(3, q.length * 0.45)) {
      if (ENGLISH_HINT_RE.test(q) && !ROMANIZED_HINT_RE.test(q)) {
        englishAlt.push(q);
      } else {
        romanizedAlt.push(q);
      }
    } else {
      other.push(q);
    }
  }
  return [...primary, ...englishAlt, ...romanizedAlt, ...other].slice(0, 5);
}

export function hasChapterGaps(chapters) {
  const list = Array.isArray(chapters) ? chapters : [];
  if (list.length < 2) return false;
  const ints = [
    ...new Set(
      list
        .map(ch => Math.floor(Number(ch?.chapterNumber)))
        .filter(n => Number.isFinite(n) && n >= 0)
    )
  ].sort((a, b) => a - b);
  if (ints.length < 2) return false;

  const minCh = ints[0];
  const maxCh = ints[ints.length - 1];

  // Missing early chapters (e.g. starts at Ch. 6+ on a run of 10+ chapters)
  if (minCh >= 5 && maxCh >= 10) return true;

  // Sparse coverage relative to highest chapter number
  if (maxCh >= 15 && ints.length < maxCh * 0.78) return true;

  // Any internal gap of 4 or more integer chapters
  for (let i = 1; i < ints.length; i++) {
    if (ints[i] - ints[i - 1] >= 4) return true;
  }
  return false;
}

export function shouldSupplementChapters(chapters, seriesMeta = {}, { forceFresh = false } = {}) {
  const list = Array.isArray(chapters) ? chapters : [];
  if (list.length === 0) return true;
  if (forceFresh) return true;

  const nums = list
    .map(ch => Number(ch?.chapterNumber))
    .filter(n => Number.isFinite(n) && n >= 0)
    .sort((a, b) => a - b);
  if (!nums.length) return true;

  const maxLoaded = nums[nums.length - 1];
  const expectedLatest = parseExpectedChapterNumber(seriesMeta?.latestChapter);

  // 1. Known latest chapter from series metadata is ahead of loaded chapters
  if (expectedLatest >= 2 && maxLoaded < expectedLatest - 0.5) return true;

  // 2. Known latest chapter is high, but loaded count is missing a big chunk (e.g. only 1-20 out of 214)
  if (expectedLatest >= 10 && nums.length < expectedLatest * 0.78) return true;

  // 3. Missing early chapters or internal gaps
  if (hasChapterGaps(list)) return true;

  return false;
}

export function isPlausibleChapterSupplement(supplementChapters, { expectedLatest = 0, primaryChapters = [] } = {}) {
  const supList = Array.isArray(supplementChapters) ? supplementChapters : [];
  if (!supList.length) return false;
  const supNums = supList
    .map(c => Number(c?.chapterNumber))
    .filter(n => Number.isFinite(n) && n >= 0);
  if (!supNums.length) return false;
  const supMax = Math.max(...supNums);

  // Guard 1: If series metadata declares expectedLatest (e.g., Ch. 28 on a spin-off or new series),
  // reject any candidate whose max chapter wildly exceeds it (e.g., 653 chapters from a parent series)
  if (Number.isFinite(expectedLatest) && expectedLatest >= 5) {
    const upperBound = Math.max(expectedLatest * 1.45, expectedLatest + 25);
    if (supMax > upperBound) return false;
  }

  // Guard 2: If primary already loaded a solid run that matches expectedLatest (or expectedLatest is unknown),
  // reject any candidate whose max chapter wildly overshoots primary
  const primaryNums = (Array.isArray(primaryChapters) ? primaryChapters : [])
    .map(c => Number(c?.chapterNumber))
    .filter(n => Number.isFinite(n) && n >= 0);
  if (primaryNums.length >= 5) {
    const primaryMax = Math.max(...primaryNums);
    const metaExceedsPrimary = Number.isFinite(expectedLatest) && expectedLatest > primaryMax + 5;
    if (!metaExceedsPrimary && primaryMax >= 10 && supMax > Math.max(primaryMax * 1.8, primaryMax + 40)) {
      return false;
    }
  }

  return true;
}

export function namespaceSupplementedChapter(chapter, supplementProvider, targetSourceId, targetMangaId) {
  const rawId = String(chapter?.id || '');
  const prefix = supplementProvider + ':';
  const suffix = rawId.startsWith(prefix) ? rawId.slice(prefix.length) : rawId;
  let namespacedId = rawId;
  if (supplementProvider === 'weebcentral') {
    namespacedId = `${targetSourceId}:wc--${suffix}`;
  } else if (supplementProvider === 'asurascans') {
    namespacedId = `${targetSourceId}:as--${suffix}`;
  } else if (supplementProvider === 'mangapill') {
    namespacedId = `${targetSourceId}:mp--${suffix}`;
  } else if (supplementProvider === 'mangakatana') {
    namespacedId = `${targetSourceId}:mk--${suffix}`;
  } else if (supplementProvider === 'mangaread') {
    namespacedId = `${targetSourceId}:mr--${suffix}`;
  } else if (supplementProvider === 'flamecomics') {
    namespacedId = `${targetSourceId}:fc--${suffix}`;
  } else if (supplementProvider === 'thunderscans') {
    namespacedId = `${targetSourceId}:ts--${suffix}`;
  } else if (supplementProvider === 's2manga') {
    namespacedId = `${targetSourceId}:s2--${suffix}`;
  } else if (supplementProvider === 'zinmanga') {
    namespacedId = `${targetSourceId}:zm--${suffix}`;
  } else if (supplementProvider === 'mangadex') {
    namespacedId = targetSourceId === 'mangadex' ? `mangadex:${suffix}` : `${targetSourceId}:md--${suffix}`;
  }
  const num = Number(chapter?.chapterNumber);
  return {
    ...chapter,
    id: namespacedId,
    mangaId: targetMangaId,
    sourceId: targetSourceId,
    chapterNumber: Number.isFinite(num) ? num : 0,
    title: typeof chapter?.title === 'string' && chapter.title ? chapter.title : `Chapter ${Number.isFinite(num) ? num : 0}`
  };
}

export function mergeChapterLists(primaryChapters, supplementGroups, { sourceId, mangaId, expectedLatest = 0 } = {}) {
  const byNumber = new Map();
  const keyFor = ch => {
    const n = Number(ch?.chapterNumber);
    return Number.isFinite(n) ? Math.round(n * 1000) : null;
  };

  // Seed with primary provider chapters first
  for (const ch of Array.isArray(primaryChapters) ? primaryChapters : []) {
    const k = keyFor(ch);
    if (k === null) continue;
    if (!byNumber.has(k)) {
      byNumber.set(k, {
        ...ch,
        mangaId: ch.mangaId || mangaId,
        sourceId: ch.sourceId || sourceId,
        title: typeof ch.title === 'string' ? ch.title : `Chapter ${ch.chapterNumber}`
      });
    }
  }

  // Filter out implausible supplement groups (prevents wrong-title contamination) and non-English chapters
  const validGroups = (Array.isArray(supplementGroups) ? supplementGroups : [])
    .map(g => {
      const englishOnly = (Array.isArray(g?.chapters) ? g.chapters : []).filter(
        c => !c?.language || String(c.language).toLowerCase().startsWith('en')
      );
      return { ...g, chapters: englishOnly };
    })
    .filter(
      g =>
        g.chapters.length > 0 &&
        isPlausibleChapterSupplement(g.chapters, { expectedLatest, primaryChapters })
    );

  // Rank supplement groups by coverage (most chapters first, then highest max chapter number)
  const ranked = validGroups.sort((a, b) => {
    if (b.chapters.length !== a.chapters.length) return b.chapters.length - a.chapters.length;
    const maxA = Math.max(...a.chapters.map(c => Number(c?.chapterNumber) || 0));
    const maxB = Math.max(...b.chapters.map(c => Number(c?.chapterNumber) || 0));
    return maxB - maxA;
  });

  const hasBasePrimary = byNumber.size >= 5;
  let baseMax = byNumber.size
    ? Math.max(...[...byNumber.values()].map(c => Number(c.chapterNumber) || 0))
    : -1;

  for (let gi = 0; gi < ranked.length; gi++) {
    const group = ranked[gi];
    // Once we already have a solid base (either native primary or the #1 ranked supplement group),
    // secondary groups only fill missing integer chapters or newer chapters (> baseMax)
    // so differing .1/.5 bonus numbering schemes across sites never duplicate mid-series extras.
    const isSecondary = hasBasePrimary || gi > 0;
    for (const ch of group.chapters) {
      const k = keyFor(ch);
      if (k === null || byNumber.has(k)) continue;
      const num = Number(ch.chapterNumber);
      if (isSecondary && baseMax >= 5 && !Number.isInteger(num) && num <= baseMax) {
        continue;
      }
      byNumber.set(
        k,
        namespaceSupplementedChapter(ch, group.provider, sourceId, mangaId)
      );
      if (num > baseMax) baseMax = num;
    }
  }

  return [...byNumber.values()].sort((a, b) => Number(b.chapterNumber) - Number(a.chapterNumber));
}

async function withTimeout(promise, ms) {
  if (ms <= 0) throw new Error('timeout');
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), ms);
      })
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function searchAndFetchProviderChapters(adapter, providerId, queries, referenceTitles, deadlineAt) {
  if (!adapter) return [];
  for (const q of queries.slice(0, 4)) {
    const remaining = deadlineAt - Date.now();
    if (remaining < 1200) break;
    try {
      const res = await withTimeout(adapter.call('search', { q, page: 1 }), Math.min(4500, remaining));
      const items = Array.isArray(res?.items) ? res.items : [];
      const best = pickBestSeriesMatch(items, referenceTitles, 0.86);
      if (best?.item?.id) {
        const chRem = deadlineAt - Date.now();
        if (chRem < 1000) break;
        const chapters = await withTimeout(adapter.call('chapters', { id: best.item.id }), Math.min(6000, chRem));
        if (Array.isArray(chapters) && chapters.length > 0) {
          return chapters;
        }
      }
    } catch {}
  }
  return [];
}

function isStrongCompleteMatch(chapters, expectedLatest) {
  if (!Array.isArray(chapters) || !chapters.length) return false;
  const nums = chapters.map(c => Number(c?.chapterNumber)).filter(n => Number.isFinite(n) && n >= 0);
  if (!nums.length) return false;
  const maxCh = Math.max(...nums);
  if (Number.isFinite(expectedLatest) && expectedLatest >= 5) {
    return maxCh >= expectedLatest - 0.5 && nums.length >= expectedLatest * 0.85 && !hasChapterGaps(chapters);
  }
  return nums.length >= 20 && !hasChapterGaps(chapters);
}

export async function resolveCrossSourceChapters({
  sourceId,
  mangaId,
  title,
  altTitles = [],
  expectedLatest = 0,
  primaryChapters = [],
  adapters,
  fetchMangaDexChapters = null,
  timeoutMs = 10500
}) {
  const referenceTitles = [title, ...(Array.isArray(altTitles) ? altTitles : [])]
    .map(t => String(t || '').trim())
    .filter(Boolean);
  const queries = buildSearchQueries(title, altTitles);
  if (!queries.length) {
    return mergeChapterLists(primaryChapters, [], { sourceId, mangaId, expectedLatest });
  }

  const deadlineAt = Date.now() + Math.max(4000, timeoutMs);
  const groups = [];
  const tasks = [];
  const providerOrder = [
    'weebcentral',
    'mangakatana',
    'mangapill',
    'mangaread',
    's2manga',
    'zinmanga',
    'asurascans',
    'flamecomics',
    'thunderscans'
  ];

  let resolveEarly;
  let earlyTimer = null;
  let overallTimer = null;
  let settledCount = 0;
  let totalTasks = 0;

  const donePromise = new Promise(resolve => {
    resolveEarly = resolve;
  });

  const onGroupResult = group => {
    if (Array.isArray(group?.chapters) && group.chapters.length > 0) {
      groups.push(group);
      if (
        !earlyTimer &&
        isPlausibleChapterSupplement(group.chapters, { expectedLatest, primaryChapters }) &&
        isStrongCompleteMatch(group.chapters, expectedLatest)
      ) {
        // We already have a complete, gap-free match — wait briefly for faster siblings then return immediately
        earlyTimer = setTimeout(() => resolveEarly(), 900);
      }
    }
    settledCount += 1;
    if (settledCount >= totalTasks) resolveEarly();
  };

  for (const providerId of providerOrder) {
    if (sourceId !== providerId && adapters?.has?.(providerId)) {
      totalTasks += 1;
      tasks.push(
        searchAndFetchProviderChapters(
          adapters.get(providerId),
          providerId,
          queries,
          referenceTitles,
          deadlineAt
        )
          .then(chapters => onGroupResult({ provider: providerId, chapters }))
          .catch(() => onGroupResult({ provider: providerId, chapters: [] }))
      );
    }
  }
  if (sourceId !== 'mangadex' && typeof fetchMangaDexChapters === 'function') {
    totalTasks += 1;
    tasks.push(
      withTimeout(fetchMangaDexChapters(queries, referenceTitles), Math.min(6000, Math.max(2000, deadlineAt - Date.now())))
        .then(chapters => onGroupResult({ provider: 'mangadex', chapters: Array.isArray(chapters) ? chapters : [] }))
        .catch(() => onGroupResult({ provider: 'mangadex', chapters: [] }))
    );
  }

  if (totalTasks > 0) {
    overallTimer = setTimeout(() => resolveEarly(), Math.max(4000, timeoutMs));
    await donePromise;
    if (earlyTimer) clearTimeout(earlyTimer);
    if (overallTimer) clearTimeout(overallTimer);
  }

  return mergeChapterLists(primaryChapters, groups, { sourceId, mangaId, expectedLatest });
}
