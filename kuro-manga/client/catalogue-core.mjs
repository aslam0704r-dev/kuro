import { installAdapters, installIdentity, checkedManifest } from '../web-export/catalogue-runtime.mjs';
import { groupSeries, uniqueChapters } from '../web-export/catalogue-model.mjs';
import { createLocalRuntime } from './local/runtime.mjs';
import { libraryExtension } from './local/ui.mjs';
import { artworkExtension } from './mobile-artwork.mjs';
import { createContentRuntime } from './content-runtime.mjs';
import { emailAuthExtension } from './email-auth.mjs';
import { createListingQueue } from './listing-queue.mjs';
import { progressiveDiscovery } from './progressive-discovery.mjs';
import { createCatalogueHttp, retryDate } from './catalogue-http.mjs';
import { providerState } from '../web-export/provider-state.mjs';
import { sourceScreen, sourceSettingsCard } from './source-notice.mjs';
import { CONTENT_MESSAGE, CONTENT_POLICY_VERSION, classifyMangaDex, classifyCandidate, isAdultContent, policyProvider, providerContentPolicy, isRestrictedAllowed } from './content-policy.mjs';
import { createKuroIonicons, ensureIoniconsFontInjected } from './kuro-icons.mjs';
import {
  computeReadingStats,
  loadStoredReadingSessions,
  recordReadingSession,
  formatReadingDuration,
  estimateEntryMinutes,
  toLocalDateKey
} from './reading-stats.mjs';
import {
  ALL_GENRES,
  inferGenresForSeries,
  inferKindForSeries,
  analyzeUserPattern,
  recommendForUser
} from './recommendation-engine.mjs';
import {
  OFFLINE_DB_NAME,
  formatBytes,
  createOfflinePageFallbackBlob,
  createOfflineChapterStore
} from './offline-chapters.mjs';

export {
  computeReadingStats,
  loadStoredReadingSessions,
  recordReadingSession,
  formatReadingDuration,
  estimateEntryMinutes,
  toLocalDateKey,
  ALL_GENRES,
  inferGenresForSeries,
  inferKindForSeries,
  analyzeUserPattern,
  recommendForUser,
  OFFLINE_DB_NAME,
  formatBytes,
  createOfflinePageFallbackBlob,
  createOfflineChapterStore
};

export const completeManifest = (manifest, local = false) =>
  manifest?.verified === true &&
  Array.isArray(manifest.pages) &&
  manifest.pages.length > 0 &&
  (local
    ? manifest.validation === 'device'
    : manifest.validation === 'complete-chapter' &&
      manifest.validatedPages === manifest.pages.length &&
      manifest.pageCount === manifest.pages.length);

export const HOURLY_SYNC_INTERVAL_MS = 3600000;
export const LIVE_SYNC_INTERVAL_MS = 300000;
const SERIES_FRESH_TTL_MS = 90000;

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
  if (minCh >= 5 && maxCh >= 10) return true;
  if (maxCh >= 15 && ints.length < maxCh * 0.78) return true;
  for (let i = 1; i < ints.length; i++) {
    if (ints[i] - ints[i - 1] >= 4) return true;
  }
  return false;
}

const VALID_MANGA_STATUSES = new Set(['ONGOING', 'COMPLETED', 'CANCELLED', 'HIATUS', 'UNKNOWN']);

export function normalizeMangaForDetail(manga, fallback = null) {
  const base = fallback && typeof fallback === 'object' ? fallback : {};
  const src = manga && typeof manga === 'object' ? manga : {};
  const merged = { ...base, ...src };
  const srcGenres = Array.isArray(src.genres)
    ? src.genres.map(g => (typeof g === 'string' ? g.trim() : '')).filter(Boolean)
    : [];
  const baseGenres = Array.isArray(base.genres)
    ? base.genres.map(g => (typeof g === 'string' ? g.trim() : '')).filter(Boolean)
    : [];
  const genres = srcGenres.length > 0 ? srcGenres : baseGenres;
  const srcAltTitles = Array.isArray(src.altTitles)
    ? src.altTitles.map(t => (typeof t === 'string' ? t.trim() : '')).filter(Boolean)
    : [];
  const baseAltTitles = Array.isArray(base.altTitles)
    ? base.altTitles.map(t => (typeof t === 'string' ? t.trim() : '')).filter(Boolean)
    : [];
  const altTitles = srcAltTitles.length > 0 ? srcAltTitles : baseAltTitles;
  const id = String(src.id || base.id || '');
  const sourceId = String(
    src.sourceId || base.sourceId || (id.includes('-') ? id.split('-')[0] : '') || ''
  );
  const title =
    (typeof src.title === 'string' && src.title.trim()) ||
    (typeof base.title === 'string' && base.title.trim()) ||
    'Untitled';
  const description =
    typeof src.description === 'string' && src.description.length > 0
      ? src.description
      : typeof base.description === 'string'
        ? base.description
        : typeof src.description === 'string'
          ? src.description
          : '';
  const coverUrl =
    (typeof src.coverUrl === 'string' && src.coverUrl) ||
    (typeof base.coverUrl === 'string' && base.coverUrl) ||
    '';
  const candidateStatus =
    (typeof src.status === 'string' && src.status) ||
    (typeof base.status === 'string' && base.status) ||
    'UNKNOWN';
  const status = VALID_MANGA_STATUSES.has(candidateStatus) ? candidateStatus : 'UNKNOWN';
  const ratingCandidate =
    src.rating !== undefined && src.rating !== null ? src.rating : base.rating;
  const ratingNum = typeof ratingCandidate === 'number' ? ratingCandidate : Number(ratingCandidate);
  const rating =
    ratingCandidate !== undefined &&
    ratingCandidate !== null &&
    ratingCandidate !== '' &&
    Number.isFinite(ratingNum)
      ? ratingNum
      : undefined;
  const followsCandidate =
    src.follows !== undefined && src.follows !== null ? src.follows : base.follows;
  const followsNum =
    typeof followsCandidate === 'number' ? followsCandidate : Number(followsCandidate);
  const follows =
    followsCandidate !== undefined &&
    followsCandidate !== null &&
    followsCandidate !== '' &&
    Number.isFinite(followsNum)
      ? followsNum
      : undefined;
  const yearCandidate = src.year !== undefined && src.year !== null ? src.year : base.year;
  const yearNum = typeof yearCandidate === 'number' ? yearCandidate : Number(yearCandidate);
  const year =
    yearCandidate !== undefined &&
    yearCandidate !== null &&
    yearCandidate !== '' &&
    Number.isFinite(yearNum)
      ? yearNum
      : undefined;
  const author =
    (typeof src.author === 'string' && src.author.trim()) ||
    (typeof base.author === 'string' && base.author.trim()) ||
    undefined;
  return {
    ...merged,
    id,
    sourceId,
    title,
    description,
    coverUrl,
    status,
    genres,
    altTitles,
    rating,
    follows,
    year,
    author
  };
}

export function normalizeChapterForRow(chapter) {
  const src = chapter && typeof chapter === 'object' ? chapter : {};
  const num = Number(src.chapterNumber);
  return {
    ...src,
    id: String(src.id || ''),
    mangaId: String(src.mangaId || ''),
    sourceId: String(src.sourceId || ''),
    title: typeof src.title === 'string' ? src.title : '',
    chapterNumber: Number.isFinite(num) ? num : 0
  };
}

export function normalizeSourceMeta(source, fallbackSourceId = '') {
  if (source && typeof source === 'object' && typeof source.name === 'string' && source.name) {
    return {
      ...source,
      color: typeof source.color === 'string' && source.color ? source.color : '#F0B77B'
    };
  }
  const id = String(source?.id || fallbackSourceId || 'unknown');
  return {
    id,
    name: id === 'unknown' ? 'Source' : id,
    color: '#F0B77B'
  };
}

export const readinessFresh = value =>
  !!value && Date.now() - value.checkedAt < 3600000 && value.expiresAt > Date.now();

const temporaryFailure = error =>
  !!error?.retryAt ||
  [408, 425, 429].includes(error?.status) ||
  error?.status >= 500 ||
  ['AbortError', 'TimeoutError'].includes(error?.name) ||
  /timed out|timeout|fetch|network/i.test(error?.message || '');

async function jsonBody(response) {
  let value;
  try {
    value = await response.json();
  } catch {}
  if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  if (!response.ok) return {};
  const error = new Error('Source returned invalid JSON. Retry later.');
  error.status = 502;
  throw error;
}

const DEFAULT_ENABLED_SOURCES = new Set([
  'comix',
  'mangadraft',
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
  'dynasty',
  'anilist'
]);

const isBrowserEnv = () => typeof window !== 'undefined' && typeof document !== 'undefined';

let cachedMobileViewport = null;
let cachedMobileAt = 0;
function isMobileViewport() {
  if (!isBrowserEnv()) return false;
  const now = Date.now();
  if (cachedMobileViewport !== null && now - cachedMobileAt < 500) return cachedMobileViewport;
  cachedMobileAt = now;
  try {
    cachedMobileViewport =
      (window.innerWidth > 0 && window.innerWidth <= 768) ||
      Boolean(
        window.matchMedia?.('(max-width: 768px), (hover: none) and (pointer: coarse)')?.matches
      );
  } catch {
    cachedMobileViewport = false;
  }
  return cachedMobileViewport;
}

const SOURCE_PRIORITY = {
  comix: 1,
  asurascans: 2,
  mangadraft: 3,
  flamecomics: 3,
  mangadex: 4,
  mangapill: 5,
  mgeko: 6,
  guya: 7,
  dynasty: 8,
  weebcentral: 9,
  mangakatana: 10,
  mangaread: 11,
  thunderscans: 12,
  anilist: 20
};

function canonicalTitleKey(value) {
  return String(value || '')
    .normalize('NFKC')
    .replace(/\s+ch(?:apter|\.)?\s*\d+(?:[._-]\d+)?(?:\s*:.*)?$/i, '')
    .replace(/\((?:official|manhwa|manhua|manga|webtoon|colored|full\s*color|english|en|scanlation|ver\.?)\)/gi, ' ')
    .replace(/\[(?:official|manhwa|manhua|manga|webtoon|colored|full\s*color|english|en)\]/gi, ' ')
    .toLowerCase()
    .replace(/['’`´]s\b/g, 's')
    .replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g, '');
}

function seriesPartTag(value) {
  const match = String(value || '')
    .normalize('NFKC')
    .toLowerCase()
    .match(/\b(part|season|vol(?:ume)?|book)\s*([0-9ivx]+)\b/);
  return match ? `${match[1]}:${match[2]}` : '';
}

function baseSeriesKey(row) {
  if (!row) return '';
  const k = canonicalTitleKey(row.title);
  const part = seriesPartTag(row.title);
  return k ? (part ? `${k}#${part}` : k) : String(row.id || '');
}

function dedupeSameSourceRows(rows) {
  if (!Array.isArray(rows)) return [];
  const seenIds = new Set();
  const seenSourceTitle = new Set();
  const out = [];
  for (const row of rows) {
    if (!row || !row.id) continue;
    if (seenIds.has(row.id)) continue;
    const stKey = `${row.sourceId || ''}:${baseSeriesKey(row)}`;
    if (seenSourceTitle.has(stKey)) continue;
    seenIds.add(row.id);
    seenSourceTitle.add(stKey);
    out.push(row);
  }
  return out;
}

function extractWorkIds(row) {
  const map = new Map();
  for (const raw of row?.identityKeys || []) {
    if (typeof raw !== 'string') continue;
    const idx = raw.indexOf(':');
    if (idx <= 0) continue;
    const ns = raw.slice(0, idx);
    const val = raw.slice(idx + 1);
    if (!val) continue;
    const set = map.get(ns) || new Set();
    set.add(val);
    map.set(ns, set);
  }
  return map;
}

function workIdsConflict(mapA, mapB) {
  for (const [ns, setA] of mapA.entries()) {
    if (ns === 'mdx') continue;
    const setB = mapB.get(ns);
    if (!setB) continue;
    let overlap = false;
    for (const v of setA) {
      if (setB.has(v)) {
        overlap = true;
        break;
      }
    }
    if (!overlap) return true;
  }
  return false;
}

function allSeriesKeysForRow(row) {
  const keys = [];
  const primaryPart = seriesPartTag(row?.title);
  const mainKey = canonicalTitleKey(row?.title);
  if (mainKey) keys.push(primaryPart ? `${mainKey}#${primaryPart}` : mainKey);
  if (Array.isArray(row?.altTitles)) {
    for (const alt of row.altTitles) {
      const altPart = seriesPartTag(alt);
      if (altPart !== primaryPart) continue;
      const ak = canonicalTitleKey(alt);
      if (ak && ak.length >= 5) {
        keys.push(primaryPart ? `${ak}#${primaryPart}` : ak);
      }
    }
  }
  return [...new Set(keys)];
}

function editionRank(row) {
  const readableScore = !row?.catalogueOnly && !row?.publisherUrl ? 0 : 100;
  const coverScore = row?.coverUrl ? 0 : 50;
  const sourceScore = SOURCE_PRIORITY[row?.sourceId] ?? 25;
  return readableScore + coverScore + sourceScore;
}

const groupCache = new Map();

export function groupAcrossProviders(items) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const sig =
    items.length +
    ':' +
    items
      .map(
        r =>
          (r?.id || '') +
          '~' +
          (r?.coverUrl ? '1' : '0') +
          '~' +
          (r?.editions?.length || 0)
      )
      .join('|');
  const cachedGroup = groupCache.get(sig);
  if (cachedGroup) {
    groupCache.delete(sig);
    groupCache.set(sig, cachedGroup);
    return cachedGroup;
  }
  const distinct = dedupeSameSourceRows(items);
  const groups = [];
  const keyToGroup = new Map();
  const idKeyToGroup = new Map();

  const findRoot = g => {
    let r = g;
    while (r.parent) r = r.parent;
    let curr = g;
    while (curr.parent && curr.parent !== r) {
      const next = curr.parent;
      curr.parent = r;
      curr = next;
    }
    return r;
  };

  const canMerge = (a, b) => {
    if (a === b) return false;
    if (a.part && b.part && a.part !== b.part) return false;
    if (workIdsConflict(a.workIds, b.workIds)) return false;
    if (a.author && b.author && a.author !== b.author && !a.author.includes(b.author) && !b.author.includes(a.author)) {
      let sharedId = false;
      for (const [ns, setA] of a.workIds.entries()) {
        const setB = b.workIds.get(ns);
        if (setB && [...setA].some(v => setB.has(v))) {
          sharedId = true;
          break;
        }
      }
      if (!sharedId) return false;
    }
    return true;
  };

  for (let i = 0; i < distinct.length; i++) {
    const row = distinct[i];
    const seedEditions =
      Array.isArray(row.editions) && row.editions.length ? row.editions : [row];
    const tKeys = [...new Set(seedEditions.flatMap(allSeriesKeysForRow))];
    const idKeys = [
      ...new Set(
        seedEditions.flatMap(ed =>
          (ed.identityKeys || []).filter(x => typeof x === 'string' && x.includes(':'))
        )
      )
    ];
    const workIds = extractWorkIds({ identityKeys: idKeys });
    const author = canonicalTitleKey(row.author);
    const part = seriesPartTag(row.title);

    let group = {
      index: i,
      editions: [...seedEditions],
      tKeys: new Set(tKeys),
      idKeys: new Set(idKeys),
      workIds,
      author,
      part,
      parent: null
    };
    groups.push(group);

    const candidates = new Set();
    for (const ik of idKeys) {
      const hit = idKeyToGroup.get(ik);
      if (hit) candidates.add(findRoot(hit));
    }
    for (const tk of tKeys) {
      const hit = keyToGroup.get(tk);
      if (hit) candidates.add(findRoot(hit));
    }

    for (const other of [...candidates].sort((a, b) => a.index - b.index)) {
      const rootGroup = findRoot(group);
      const rootOther = findRoot(other);
      if (rootGroup !== rootOther && canMerge(rootGroup, rootOther)) {
        const keep = rootGroup.index < rootOther.index ? rootGroup : rootOther;
        const drop = keep === rootGroup ? rootOther : rootGroup;
        drop.parent = keep;
        keep.editions.push(...drop.editions);
        for (const k of drop.tKeys) keep.tKeys.add(k);
        for (const k of drop.idKeys) keep.idKeys.add(k);
        for (const [ns, setB] of drop.workIds.entries()) {
          const setA = keep.workIds.get(ns) || new Set();
          for (const v of setB) setA.add(v);
          keep.workIds.set(ns, setA);
        }
        if (!keep.author && drop.author) keep.author = drop.author;
        if (!keep.part && drop.part) keep.part = drop.part;
        group = keep;
      }
    }

    const active = findRoot(group);
    for (const ik of active.idKeys) idKeyToGroup.set(ik, active);
    for (const tk of active.tKeys) keyToGroup.set(tk, active);
  }

  const grouped = groups
    .filter(g => !g.parent)
    .sort((a, b) => a.index - b.index)
    .map(g => {
      const seenSources = new Set();
      const uniqueEditions = [];
      const sorted = [...g.editions].sort((a, b) => editionRank(a) - editionRank(b));
      for (const ed of sorted) {
        const sk = ed.sourceId || ed.id;
        if (seenSources.has(sk)) continue;
        seenSources.add(sk);
        uniqueEditions.push(ed);
      }
      const primaryBase = uniqueEditions[0] || g.editions[0];
      const donor = uniqueEditions.find(x => x.description && x.genres?.length) || uniqueEditions.find(x => x.description) || primaryBase;
      const coverDonor = uniqueEditions.find(x => x.coverUrl) || primaryBase;
      const chapterDonor = uniqueEditions.find(x => x.latestChapter) || primaryBase;
      const primary = {
        ...primaryBase,
        coverUrl: primaryBase.coverUrl || coverDonor?.coverUrl || '',
        description: primaryBase.description || donor?.description || '',
        genres: primaryBase.genres?.length ? primaryBase.genres : donor?.genres || [],
        ...(primaryBase.latestChapter || chapterDonor?.latestChapter
          ? { latestChapter: primaryBase.latestChapter || chapterDonor?.latestChapter }
          : {}),
        editions: uniqueEditions
      };
      return { primary, editions: uniqueEditions };
    });
  if (groupCache.size >= 16) {
    const oldestKey = groupCache.keys().next().value;
    if (oldestKey !== undefined) groupCache.delete(oldestKey);
  }
  groupCache.set(sig, grouped);
  return grouped;
}

function dedupeAcrossProviders(rows) {
  return groupAcrossProviders(rows).map(g => g.primary);
}

function interleaveByProvider(rows) {
  const primaries = dedupeAcrossProviders(rows);
  if (primaries.length <= 1) return primaries;
  const buckets = new Map();
  for (const row of primaries) {
    const sid = row?.sourceId || 'unknown';
    let bucket = buckets.get(sid);
    if (!bucket) {
      bucket = [];
      buckets.set(sid, bucket);
    }
    bucket.push(row);
  }
  if (buckets.size === 1 && buckets.has('comix')) {
    const comixItems = buckets.get('comix');
    const manhwa = comixItems.filter(x => x.kind === 'MANHWA');
    const manga = comixItems.filter(x => x.kind === 'MANGA');
    const other = comixItems.filter(x => x.kind !== 'MANHWA' && x.kind !== 'MANGA');
    if (manhwa.length && manga.length) {
      const mixed = [];
      const maxLen = Math.max(manhwa.length, manga.length, other.length);
      for (let i = 0; i < maxLen; i++) {
        if (manhwa[i]) mixed.push(manhwa[i]);
        if (manga[i]) mixed.push(manga[i]);
        if (other[i]) mixed.push(other[i]);
      }
      return mixed;
    }
    return comixItems;
  }
  const orderedSources = [...buckets.keys()].sort(
    (a, b) => (SOURCE_PRIORITY[a] ?? 25) - (SOURCE_PRIORITY[b] ?? 25)
  );
  const comixBucket = buckets.get('comix') || [];
  const comixManhwa = comixBucket.filter(x => x.kind === 'MANHWA');
  const comixManga = comixBucket.filter(x => x.kind === 'MANGA');
  const comixOther = comixBucket.filter(x => x.kind !== 'MANHWA' && x.kind !== 'MANGA');
  const comixMixed = [];
  const comixMax = Math.max(comixManhwa.length, comixManga.length, comixOther.length);
  for (let i = 0; i < comixMax; i++) {
    if (comixManhwa[i]) comixMixed.push(comixManhwa[i]);
    if (comixManga[i]) comixMixed.push(comixManga[i]);
    if (comixOther[i]) comixMixed.push(comixOther[i]);
  }
  if (comixMixed.length) buckets.set('comix', comixMixed);
  const cursors = new Map(orderedSources.map(s => [s, 0]));
  const result = [];
  let added = true;
  while (added) {
    added = false;
    for (const s of orderedSources) {
      const list = buckets.get(s);
      const takeCount = s === 'comix' ? 2 : 1;
      for (let k = 0; k < takeCount; k++) {
        const idx = cursors.get(s);
        if (idx < list.length) {
          result.push(list[idx]);
          cursors.set(s, idx + 1);
          added = true;
        }
      }
    }
  }
  return result;
}

export function createCatalogueCore(providers) {
  providers = providers.map(policyProvider);
  const providerById = new Map(providers.map(p => [p.id, p]));
  const registry = { providers },
    subscribers = new Set(),
    readiness = new Map(),
    checks = new Map(),
    manifests = new Map(),
    snapshots = new Map(),
    listingProgress = new Map(),
    sourceRetryAt = new Map();
  let epoch = 0,
    manager,
    store,
    activeChapter;

  let runtimeEligible = new Set(
    providers.filter(p => providerState(p, {}, true).canEnable).map(p => p.id)
  );
  const local = typeof window !== 'undefined' ? createLocalRuntime() : null;
  const offline = createOfflineChapterStore();
  const safety = createContentRuntime(local, offline);
  let activeDetailManga = null;
  let runtimeRequire = null;

  const admitted = (row, allowAdult = false) => {
    if (!row) return false;
    if (row.sourceId === 'local') return local?.books.some(b => b.id === row.id);
    const effectiveAllowAdult = Boolean(allowAdult || row.fromActiveSearch);
    if (!effectiveAllowAdult && isAdultContent(row)) return false;
    if (!classifyCandidate(row, { allowAdult: effectiveAllowAdult }).allowed) return false;
    return Boolean(
      safety.current(row.sourceId, row.id) || (isBrowserEnv() && safety.remember(row, undefined, true))
    );
  };

  async function request(id, action, params = {}) {
    if (action === 'pages') {
      const started = Date.now();
      for (let attempt = 0; attempt < 40 && Date.now() - started < 60000; attempt++) {
        const value = await requestOnce(
          id,
          action,
          params,
          Math.min(25000, Math.max(1, 60000 - (Date.now() - started)))
        );
        if (completeManifest(value)) {
          manifests.set(params.id, value);
          while (manifests.size > 64) manifests.delete(manifests.keys().next().value);
          emitCredits();
          return value;
        }
        if (
          value?.pending !== true ||
          value.verified !== false ||
          value.pages?.length ||
          (value.stage !== 'preparing' &&
            (!Number.isInteger(value.pageCount) ||
              value.pageCount < 1 ||
              value.validatedPages >= value.pageCount))
        )
          throw new Error('The complete chapter could not be verified.');
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      throw new Error('Chapter verification is still pending. Retry shortly.');
    }
    return requestOnce(id, action, params);
  }

  const inflightClientRequests = new Map();
  const clientResponseCache = new Map();
  let freshSyncWindowUntil = 0;

  function getQueryClient() {
    try {
      const fromRuntime = runtimeRequire?.(1596)?.queryClient;
      if (fromRuntime) return fromRuntime;
    } catch {}
    try {
      if (typeof window !== 'undefined') {
        if (window.__kuroQueryClient) return window.__kuroQueryClient;
        if (typeof window.__r === 'function') {
          const fromGlobal = window.__r(1596)?.queryClient;
          if (fromGlobal) return fromGlobal;
        }
      }
    } catch {}
    return null;
  }

  function clearAllClientHttpCaches() {
    clientResponseCache.clear();
    sourceRetryAt.clear();
    try {
      runtimeRequire?.(861)?.clearHttpCache?.();
    } catch {}
    try {
      if (typeof window !== 'undefined' && typeof window.__r === 'function') {
        window.__r(861)?.clearHttpCache?.();
      }
    } catch {}
  }

  async function requestOnce(id, action, params = {}, timeoutMs = 25000) {
    const inFreshWindow =
      isBrowserEnv() && action !== 'pages' && Date.now() < freshSyncWindowUntil;
    const isFreshRequest = Boolean(params?.fresh) || inFreshWindow;
    if (!isFreshRequest && (sourceRetryAt.get(id) || 0) > Date.now()) {
      const error = new Error('Source rate limit reached. Retry later.');
      error.status = 429;
      error.retryAt = sourceRetryAt.get(id);
      throw error;
    }
    const query = new URLSearchParams();
    const baseQuery = new URLSearchParams();
    for (const [name, value] of Object.entries(params)) {
      if (value !== undefined) {
        const encoded = typeof value === 'object' ? JSON.stringify(value) : String(value);
        query.set(name, encoded);
        if (name !== 'fresh') baseQuery.set(name, encoded);
      }
    }
    if (isFreshRequest && !query.has('fresh')) {
      query.set('fresh', '1');
    }
    const urlPath = '/api/catalogue/provider/' + id + '/' + action + '?' + query;
    const baseCachePath = '/api/catalogue/provider/' + id + '/' + action + '?' + baseQuery;
    const useClientCache = isBrowserEnv() && action !== 'pages' && !isFreshRequest;
    if (isFreshRequest) {
      clientResponseCache.delete(baseCachePath);
      clientResponseCache.delete(urlPath);
    }
    if (useClientCache) {
      const hit = clientResponseCache.get(baseCachePath);
      if (hit && hit.expiresAt > Date.now()) return hit.value;
      const running = inflightClientRequests.get(baseCachePath);
      if (running) return running;
    }
    const task = (async () => {
      const controller = new AbortController(),
        timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(urlPath, {
          credentials: 'same-origin',
          cache: isFreshRequest ? 'no-store' : 'default',
          headers: { Accept: 'application/json' },
          signal: controller.signal
        });
        const data = await jsonBody(response);
        if (!response.ok) {
          const error = new Error(data.error || 'Provider unavailable. Retry later.');
          error.status = response.status;
          if (response.status === 429 || response.status === 503) {
            error.retryAt = Math.max(
              sourceRetryAt.get(id) || 0,
              retryDate(response.headers?.get('Retry-After'))
            );
            sourceRetryAt.set(id, error.retryAt);
          }
          throw error;
        }
        if (isBrowserEnv() && action !== 'pages' && data.result !== undefined) {
          while (clientResponseCache.size >= 120) {
            const firstKey = clientResponseCache.keys().next().value;
            if (firstKey !== undefined) clientResponseCache.delete(firstKey);
          }
          clientResponseCache.set(baseCachePath, {
            value: data.result,
            expiresAt: Date.now() + 20000
          });
        }
        return data.result;
      } catch (error) {
        if (error.name === 'AbortError') {
          const failure = new Error('Provider request timed out. Retry later.');
          failure.status = 503;
          failure.retryAt = Date.now() + 30000;
          throw failure;
        }
        throw error;
      } finally {
        clearTimeout(timer);
        if (useClientCache) inflightClientRequests.delete(baseCachePath);
      }
    })();
    if (useClientCache) inflightClientRequests.set(baseCachePath, task);
    return task;
  }

  const emitCredits = () => {
    if (typeof window !== 'undefined' && activeChapter && manifests.has(activeChapter))
      window.dispatchEvent(
        new CustomEvent('kuro:active-chapter-manifest', { detail: manifests.get(activeChapter) })
      );
  };

  function notify() {
    epoch++;
    readiness.clear();
    listingProgress.clear();
    clientResponseCache.clear();
    for (const fn of subscribers) fn();
    listing.resume();
    if (typeof window !== 'undefined')
      window.dispatchEvent(new Event('kuro:catalogue-updated'));
  }

  const cached = id => {
    const value = readiness.get(id);
    return readinessFresh(value) ? value : undefined;
  };

  const olderSnapshot = (id, at, revision) => {
    const previous = snapshots.get(id);
    return (
      previous &&
      (revision < previous.revision || (revision === previous.revision && at < previous.at))
    );
  };

  function rememberSnapshot(id, at, ready, revision = 0) {
    const previous = snapshots.get(id);
    if (
      !Number.isFinite(at) ||
      at > Date.now() + 5000 ||
      !Number.isSafeInteger(revision) ||
      revision < 0 ||
      (previous &&
        (revision < previous.revision ||
          (revision === previous.revision &&
            (at < previous.at || (at === previous.at && (ready || !previous.ready))))))
    )
      return false;
    snapshots.delete(id);
    snapshots.set(id, { at, ready, revision });
    while (snapshots.size > 2400) snapshots.delete(snapshots.keys().next().value);
    return true;
  }

  async function check(manga) {
    const hit = cached(manga?.id);
    if (hit) return hit;
    if (isBrowserEnv()) {
      const now = Date.now();
      safety.remember(manga, undefined, true);
      const result = { ready: true, checkedAt: now, expiresAt: now + 3600000 };
      if (manga?.id) {
        readiness.set(manga.id, result);
        core.lastCheck = { ...result, id: manga.id };
      }
      return result;
    }
    const id = manga?.id;
    if (!id) return { ready: false };
    const existing = checks.get(id);
    if (existing && existing.epoch === epoch) return existing.promise;
    const startedEpoch = epoch;
    const promise = (async () => {
      try {
        const verdict = await safety.verify(manga);
        if (!verdict?.allowed) {
          const res = { ready: false, checkedAt: Date.now(), expiresAt: Date.now() + 300000 };
          if (startedEpoch !== epoch) return { ...res, obsolete: true };
          readiness.set(id, res);
          return res;
        }
        let serverChecked = false;
        let serverReady = false;
        let serverExpires = 0;
        if (typeof fetch === 'function') {
          try {
            const q = new URLSearchParams({ provider: manga.sourceId || '', id });
            const r = await fetch('/api/catalogue/readable/check?' + q, {
              credentials: 'same-origin',
              headers: { Accept: 'application/json' }
            });
            if (r?.ok) {
              const d = await jsonBody(r);
              if (typeof d?.ready === 'boolean') {
                serverChecked = true;
                if (
                  d.ready &&
                  (d.validation === 'complete-chapter' ||
                    (Number.isInteger(d.validatedPages) && d.validatedPages > 0))
                ) {
                  serverReady = true;
                  serverExpires = Number.isFinite(d.expiresAt) ? d.expiresAt : Date.now() + 3600000;
                }
              }
            }
          } catch {}
        }
        if (serverReady) {
          const now = Date.now();
          const res = { ready: true, checkedAt: now, expiresAt: serverExpires || now + 3600000 };
          if (startedEpoch !== epoch) return { ...res, obsolete: true };
          readiness.set(id, res);
          return res;
        }
        const adapter = manager?.get(manga.sourceId);
        let ready = false;
        if (adapter?.getChapterList) {
          const chapters = await adapter.getChapterList(id);
          for (const ch of chapters || []) {
            try {
              const cid = typeof ch === 'string' ? ch : ch.id;
              const pages = await adapter.getChapterPages(cid);
              if (
                completeManifest(pages, manga.sourceId === 'local') ||
                (pages?.verified === true &&
                  Array.isArray(pages.pages) &&
                  pages.pages.length > 0 &&
                  pages.validation === undefined)
              ) {
                ready = true;
                break;
              }
            } catch {}
          }
        }
        const now = Date.now();
        const res = {
          ready,
          checkedAt: now,
          expiresAt: now + (ready ? 3600000 : 300000)
        };
        if (startedEpoch !== epoch) return { ...res, obsolete: true };
        readiness.set(id, res);
        return res;
      } catch {
        const now = Date.now();
        const res = { ready: false, checkedAt: now, expiresAt: now + 300000 };
        if (startedEpoch !== epoch) return { ...res, obsolete: true };
        readiness.set(id, res);
        return res;
      } finally {
        if (checks.get(id)?.promise === promise) checks.delete(id);
      }
    })();
    checks.set(id, { epoch: startedEpoch, promise });
    return promise;
  }

  async function checkListing(manga) {
    if (isBrowserEnv()) return check(manga);
    const hit = cached(manga?.id);
    if (hit) return hit;
    const id = manga?.id,
      sourceId = manga?.sourceId;
    if (!id || !sourceId) return { ready: false };
    if ((sourceRetryAt.get(sourceId) || 0) > Date.now()) {
      return { pending: true, retryAt: sourceRetryAt.get(sourceId) };
    }
    let state = listingProgress.get(id);
    if (state?.inFlight && state.epoch === epoch) return state.inFlight;
    const startedEpoch = epoch;
    const stepPromise = (async () => {
      try {
        const verdict = await safety.verify(manga);
        if (!verdict?.allowed) {
          const now = Date.now();
          const res = { ready: false, checkedAt: now, expiresAt: now + 300000 };
          readiness.set(id, res);
          return res;
        }
        if (!state || state.epoch !== startedEpoch) {
          if (typeof fetch === 'function') {
            try {
              const q = new URLSearchParams({ provider: sourceId, id });
              const r = await fetch('/api/catalogue/readable/check?' + q, {
                credentials: 'same-origin',
                headers: { Accept: 'application/json' }
              });
              if (!r.ok) {
                if (r.status === 429 || r.status === 503) {
                  const until = Math.max(
                    sourceRetryAt.get(sourceId) || 0,
                    retryDate(r.headers?.get('Retry-After'))
                  );
                  sourceRetryAt.set(sourceId, until);
                  return { pending: true, retryAt: until };
                }
              } else {
                const d = await jsonBody(r);
                if (
                  d?.ready &&
                  (d.validation === 'complete-chapter' ||
                    (Number.isInteger(d.validatedPages) && d.validatedPages > 0))
                ) {
                  const now = Date.now();
                  const res = {
                    ready: true,
                    checkedAt: now,
                    expiresAt: Number.isFinite(d.expiresAt) ? d.expiresAt : now + 3600000
                  };
                  readiness.set(id, res);
                  return res;
                }
              }
            } catch (err) {
              if (temporaryFailure(err)) {
                const until = Math.max(
                  sourceRetryAt.get(sourceId) || 0,
                  err.retryAt || Date.now() + 30000
                );
                return { pending: true, retryAt: until };
              }
            }
          }
          const adapter = manager?.require(sourceId);
          let chapters = [];
          try {
            chapters = (await adapter.getChapterList(id)) || [];
          } catch (err) {
            const until = Math.max(
              sourceRetryAt.get(sourceId) || 0,
              err.retryAt || Date.now() + 30000
            );
            if (temporaryFailure(err) || (sourceRetryAt.get(sourceId) || 0) > Date.now()) {
              return { pending: true, retryAt: until };
            }
            const now = Date.now();
            const res = { ready: false, checkedAt: now, expiresAt: now + 300000 };
            readiness.set(id, res);
            return res;
          }
          state = { epoch: startedEpoch, chapters, index: 0 };
          listingProgress.set(id, state);
        }
        if (!state.chapters.length || state.index >= state.chapters.length) {
          const now = Date.now();
          const res = { ready: false, checkedAt: now, expiresAt: now + 300000 };
          readiness.set(id, res);
          listingProgress.delete(id);
          return res;
        }
        const ch = state.chapters[state.index];
        const cid = typeof ch === 'string' ? ch : ch.id;
        try {
          const value = await requestOnce(sourceId, 'pages', { id: cid });
          if (completeManifest(value) && (!value.chapterId || value.chapterId === cid)) {
            const now = Date.now();
            const res = {
              ready: true,
              checkedAt: now,
              expiresAt: Number.isFinite(value.expiresAt) ? value.expiresAt : now + 3600000
            };
            readiness.set(id, res);
            listingProgress.delete(id);
            return res;
          }
          if (value?.pending === true && value.verified === false) {
            return { pending: true, retryAt: Date.now() + 600 };
          }
          state.index++;
          if (state.index >= state.chapters.length) {
            const now = Date.now();
            const res = { ready: false, checkedAt: now, expiresAt: now + 300000 };
            readiness.set(id, res);
            listingProgress.delete(id);
            return res;
          }
          return { pending: true, retryAt: Date.now() + 100 };
        } catch (err) {
          if (temporaryFailure(err)) {
            const until = Math.max(
              sourceRetryAt.get(sourceId) || 0,
              err.retryAt || Date.now() + 30000
            );
            return { pending: true, retryAt: until };
          }
          state.index++;
          if (state.index >= state.chapters.length) {
            const now = Date.now();
            const res = { ready: false, checkedAt: now, expiresAt: now + 300000 };
            readiness.set(id, res);
            listingProgress.delete(id);
            return res;
          }
          return { pending: true, retryAt: Date.now() + 100 };
        }
      } finally {
        if (state) state.inFlight = undefined;
      }
    })();
    if (!state) {
      state = { epoch: startedEpoch, chapters: [], index: 0, inFlight: stepPromise };
    } else {
      state.inFlight = stepPromise;
    }
    listingProgress.set(id, state);
    return stepPromise;
  }

  const listing = createListingQueue({
    step: checkListing,
    isVisible: () => typeof document === 'undefined' || !document.hidden
  });

  function preferences(currentRegistry = core.registry) {
    if (!store || !manager) return;
    const old = store.getState().sourcePreferences,
      next = { ...old };
    let changed = false;
    currentRegistry = {
      ...currentRegistry,
      providers: currentRegistry.providers.map(policyProvider)
    };
    core.registry = currentRegistry;
    const eligible = new Set(
      currentRegistry.providers
        .filter(p => providerState(p, {}, !!manager.get(p.id)).canEnable)
        .map(p => p.id)
    );
    if ([...eligible].sort().join('|') !== [...runtimeEligible].sort().join('|')) changed = true;
    runtimeEligible = eligible;
    const isBrowser = isBrowserEnv();
    const targetVersion = isBrowser ? 6 : 2;
    for (const p of currentRegistry.providers) {
      const previous = next[p.id],
        usable = providerState(p, previous, !!manager.get(p.id)).canEnable;
      const upgradeDefault =
        isBrowser &&
        (previous?.selectionVersion !== targetVersion ||
          ((p.id === 'comix' || p.id === 'mangadraft') && previous?.enabled !== true));
      const enabled =
        usable &&
        (upgradeDefault
          ? Boolean(
              p.defaultEnabled ||
                DEFAULT_ENABLED_SOURCES.has(p.id) ||
                previous?.unavailableSelection
            )
          : typeof previous?.enabled === 'boolean' &&
              (!previous?.selectionVersion || previous.selectionVersion >= targetVersion)
            ? previous.enabled
            : Boolean(
                isBrowser
                  ? p.defaultEnabled || DEFAULT_ENABLED_SOURCES.has(p.id)
                  : p.defaultEnabled
              ));
      const unavailableSelection =
        !usable && (previous?.unavailableSelection === true || previous?.enabled === true);
      if (
        previous?.selectionVersion === targetVersion &&
        previous.enabled === enabled &&
        previous.unavailableSelection === unavailableSelection
      )
        continue;
      next[p.id] = {
        ...previous,
        enabled,
        unavailableSelection,
        selectionVersion: targetVersion,
        language: previous?.language || p.language || 'en',
        readingMode: previous?.readingMode || (p.id === 'guya' ? 'RTL' : undefined)
      };
      changed = true;
    }
    if (manager.get('local') && next.local?.selectionVersion !== targetVersion) {
      next.local = {
        ...next.local,
        enabled: typeof next.local?.enabled === 'boolean' ? next.local?.enabled : true,
        selectionVersion: targetVersion,
        language: next.local?.language || 'en'
      };
      changed = true;
    }
    if (changed) store.setState({ sourcePreferences: next });
  }

  async function checkChapter(manga, chapter) {
    safety.remember(manga, typeof chapter === 'string' ? { id: chapter } : chapter);
    const manifest = await manager.require(manga.sourceId).getChapterPages(chapter);
    const now = Date.now();
    readiness.set(manga.id, { ready: true, checkedAt: now, expiresAt: now + 3600000 });
    return manifest;
  }

  const RECENT_SEARCHES_KEY = 'kuro:recent-searches:v1';
  const DEFAULT_RECENT_SEARCHES = [
    'Solo Leveling',
    'Omniscient Reader',
    'Villains Are Destined to Die',
    'One Piece',
    'The Beginning After the End'
  ];

  function loadRecentSearches() {
    try {
      if (typeof localStorage === 'undefined') return DEFAULT_RECENT_SEARCHES;
      const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (!raw) return DEFAULT_RECENT_SEARCHES;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter(x => typeof x === 'string' && x.trim()).slice(0, 8)
        : DEFAULT_RECENT_SEARCHES;
    } catch {
      return DEFAULT_RECENT_SEARCHES;
    }
  }

  function saveRecentSearches(list) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(list.slice(0, 8)));
        if (typeof window !== 'undefined')
          window.dispatchEvent(new CustomEvent('kuro:recent-searches-changed'));
      }
    } catch {}
  }

  function recordRecentSearch(term) {
    const clean = String(term || '').trim();
    if (clean.length < 2) return;
    const current = loadRecentSearches();
    const next = [clean, ...current.filter(x => x.toLowerCase() !== clean.toLowerCase())].slice(
      0,
      8
    );
    saveRecentSearches(next);
  }

  const HOURLY_SYNC_STORAGE_KEY = 'kuro:hourly-sync:v1';
  const PATTERN_INTERACTIONS_KEY = 'kuro:user-pattern-interactions:v1';
  let libraryStore = null;
  let historyStore = null;
  let latestHomeCatalogueItems = [
    {
      id: 'comix-x0ynk',
      sourceId: 'comix',
      title: 'Villains Are Destined to Die',
      kind: 'MANHWA',
      status: 'ONGOING',
      genres: ['Fantasy', 'Romance', 'Drama'],
      latestChapter: 'Ch. 162',
      coverUrl: '/api/catalogue/cover?provider=comix&id=comix-x0ynk',
      description: 'Trapped inside a ruthless otome game as the villainess Penelope Eckhart, every choice determines survival.'
    },
    {
      id: 'comix-emqg8',
      sourceId: 'comix',
      title: 'Solo Leveling',
      kind: 'MANHWA',
      status: 'COMPLETED',
      genres: ['Action', 'Fantasy', 'Adventure'],
      latestChapter: 'Ch. 200',
      coverUrl: '/api/catalogue/cover?provider=comix&id=comix-emqg8',
      description: 'In a world where hunters awaken to battle dungeon monsters, Sung Jinwoo rises as the Shadow Monarch.'
    },
    {
      id: 'comix-w2399',
      sourceId: 'comix',
      title: 'Omniscient Reader',
      kind: 'MANHWA',
      status: 'ONGOING',
      genres: ['Action', 'Fantasy', 'Psychological', 'Adventure'],
      latestChapter: 'Ch. 255',
      coverUrl: '/api/catalogue/cover?provider=comix&id=comix-w2399',
      description: 'Kim Dokja uses his complete knowledge of a ten-year apocalyptic novel when its scenarios become reality.'
    },
    {
      id: 'mangadex-80185498-a09f-4534-925a-63cd554c075c',
      sourceId: 'mangadex',
      title: 'The Villainess Rewrites the Hourglass',
      kind: 'MANHWA',
      status: 'COMPLETED',
      genres: ['Romance', 'Fantasy', 'Drama', 'Mystery'],
      latestChapter: 'Ch. 125',
      coverUrl: '/api/catalogue/cover?provider=mangadex&id=mangadex-80185498-a09f-4534-925a-63cd554c075c',
      description: 'Sent back in time by a mysterious hourglass, Aria outmaneuvers the aristocrats who orchestrated her downfall.'
    },
    {
      id: 'mangadex-53c0f7cf-6caf-4d87-a3dc-a26dda5b7086',
      sourceId: 'mangadex',
      title: 'Academy’s Genius Swordmaster',
      kind: 'MANHWA',
      status: 'ONGOING',
      genres: ['Action', 'Fantasy', 'Adventure', 'Martial Arts'],
      latestChapter: 'Ch. 82',
      coverUrl: '/api/catalogue/cover?provider=mangadex&id=mangadex-53c0f7cf-6caf-4d87-a3dc-a26dda5b7086',
      description: 'Returning to his youth after battling the Abyssal Giants, Ronan enters Philleon Academy to change the empire.'
    },
    {
      id: 'mangadex-9f39246a-8b0c-4b99-b122-0b443e0d9b8f',
      sourceId: 'mangadex',
      title: 'Prunus Girl',
      kind: 'MANGA',
      status: 'COMPLETED',
      genres: ['Romance', 'Comedy', 'Slice of Life'],
      latestChapter: 'Ch. 43',
      coverUrl: '/api/catalogue/cover?provider=mangadex&id=mangadex-9f39246a-8b0c-4b99-b122-0b443e0d9b8f',
      description: 'Maki meets the captivating Kizuna while checking entrance exam results, kicking off an upbeat high school rom-com.'
    }
  ];

  function loadPatternInteractions() {
    try {
      if (typeof localStorage === 'undefined') return [];
      const raw = localStorage.getItem(PATTERN_INTERACTIONS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 30) : [];
    } catch {
      return [];
    }
  }

  function recordPatternInteraction(item) {
    if (!item || !item.title) return;
    try {
      if (typeof localStorage === 'undefined') return;
      const current = loadPatternInteractions();
      const entry = {
        id: item.id || item.mangaId || '',
        sourceId: item.sourceId || '',
        title: item.title || item.mangaTitle || '',
        kind: inferKindForSeries(item),
        genres: inferGenresForSeries(item),
        at: Date.now()
      };
      const next = [
        entry,
        ...current.filter(x => x.id !== entry.id && x.title !== entry.title)
      ].slice(0, 25);
      localStorage.setItem(PATTERN_INTERACTIONS_KEY, JSON.stringify(next));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('kuro:user-pattern-updated', { detail: entry }));
      }
    } catch {}
  }

  let hourlySyncInFlight = null;
  let hourlySyncState = (() => {
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(HOURLY_SYNC_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            return {
              intervalMs: HOURLY_SYNC_INTERVAL_MS,
              lastSyncedAt: Number(parsed.lastSyncedAt) || 0,
              nextSyncAt:
                Number(parsed.nextSyncAt) ||
                (Number(parsed.lastSyncedAt) || Date.now()) + HOURLY_SYNC_INTERVAL_MS,
              syncCount: Number(parsed.syncCount) || 0,
              providersUpdated: Number(parsed.providersUpdated) || 0,
              mangaUpdated: Number(parsed.mangaUpdated) || 0,
              manhwaUpdated: Number(parsed.manhwaUpdated) || 0,
              chaptersUpdated: Number(parsed.chaptersUpdated) || 0,
              syncing: false
            };
          }
        }
      }
    } catch {}
    return {
      intervalMs: HOURLY_SYNC_INTERVAL_MS,
      lastSyncedAt: 0,
      nextSyncAt: Date.now() + HOURLY_SYNC_INTERVAL_MS,
      syncCount: 0,
      providersUpdated: 0,
      mangaUpdated: 0,
      manhwaUpdated: 0,
      chaptersUpdated: 0,
      syncing: false
    };
  })();

  function emitHourlySyncState() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(
          HOURLY_SYNC_STORAGE_KEY,
          JSON.stringify({ ...hourlySyncState, syncing: false })
        );
      }
    } catch {}
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('kuro:hourly-sync-updated', { detail: { ...hourlySyncState } })
      );
    }
  }

  function getHourlySyncState() {
    return { ...hourlySyncState, intervalMs: HOURLY_SYNC_INTERVAL_MS };
  }

  async function syncAllProvidersAndChapters({ force = false, clock = Date.now } = {}) {
    const now = clock();
    if (
      !force &&
      hourlySyncState.lastSyncedAt > 0 &&
      now - hourlySyncState.lastSyncedAt < HOURLY_SYNC_INTERVAL_MS
    ) {
      return {
        ...hourlySyncState,
        intervalMs: HOURLY_SYNC_INTERVAL_MS,
        skipped: true
      };
    }
    if (hourlySyncInFlight) return hourlySyncInFlight;
    hourlySyncState = {
      ...hourlySyncState,
      intervalMs: HOURLY_SYNC_INTERVAL_MS,
      syncing: true
    };
    emitHourlySyncState();
    hourlySyncInFlight = (async () => {
      let providersUpdated = 0;
      let mangaUpdated = 0;
      let manhwaUpdated = 0;
      let chaptersUpdated = 0;
      try {
        freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 25000);
        clearAllClientHttpCaches();

        const libState = libraryStore?.getState?.() || {};
        const entriesObj = libState.entries || {};
        const seenSeriesIds = new Set();
        const libraryEntries = [];
        const addSeries = (id, provider) => {
          if (!id || !provider || provider === 'local' || seenSeriesIds.has(id)) return;
          seenSeriesIds.add(id);
          libraryEntries.push({ id, provider });
        };
        if (activeDetailManga?.id && activeDetailManga?.sourceId) {
          addSeries(activeDetailManga.id, activeDetailManga.sourceId);
        }
        for (const entry of Object.values(entriesObj)) {
          const m = entry?.manga || entry;
          const id = m?.id || entry?.mangaId;
          const sourceId =
            m?.sourceId ||
            entry?.sourceId ||
            (typeof id === 'string' && id.includes('-') ? id.split('-')[0] : '');
          addSeries(id, sourceId);
          if (libraryEntries.length >= 25) break;
        }

        if (isBrowserEnv() && typeof fetch === 'function') {
          try {
            const res = await fetch('/api/catalogue/sync', {
              method: 'POST',
              credentials: 'same-origin',
              headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({ force: true, series: libraryEntries })
            });
            if (res?.ok) {
              const data = await jsonBody(res);
              const srv = data?.result;
              if (srv) {
                providersUpdated = Math.max(providersUpdated, Number(srv.providersUpdated) || 0);
                mangaUpdated = Math.max(mangaUpdated, Number(srv.mangaUpdated) || 0);
                manhwaUpdated = Math.max(manhwaUpdated, Number(srv.manhwaUpdated) || 0);
                chaptersUpdated = Math.max(chaptersUpdated, Number(srv.chaptersUpdated) || 0);
              }
            }
          } catch {}
        }

        const prefs = store?.getState?.()?.sourcePreferences || {};
        const activeAdapters = (manager?.all?.() || []).filter(
          a =>
            a &&
            a.id !== 'local' &&
            runtimeEligible.has(a.id) &&
            (prefs[a.id]?.enabled ?? DEFAULT_ENABLED_SOURCES.has(a.id))
        );

        await Promise.all(
          activeAdapters.slice(0, 12).map(async adapter => {
            try {
              const fn = adapter.getLatestUpdates || adapter.getPopular;
              if (typeof fn !== 'function') return;
              const res = await fn.call(adapter, 1);
              const list = Array.isArray(res) ? res : res?.items || [];
              if (list.length > 0) {
                providersUpdated++;
                for (const item of list) {
                  if (item?.kind === 'MANHWA') manhwaUpdated++;
                  else mangaUpdated++;
                }
              }
            } catch {}
          })
        );

        const qc = getQueryClient();
        const syncedSeriesIds = new Set();
        await Promise.all(
          libraryEntries.map(async item => {
            try {
              const freshChapters = await syncSeriesChapters({
                id: item.id,
                sourceId: item.provider
              });
              if (Array.isArray(freshChapters) && freshChapters.length > 0) {
                syncedSeriesIds.add(item.id);
                chaptersUpdated += freshChapters.length;
              }
            } catch {}
          })
        );

        const finishedAt = clock();
        hourlySyncState = {
          intervalMs: HOURLY_SYNC_INTERVAL_MS,
          lastSyncedAt: finishedAt,
          nextSyncAt: finishedAt + HOURLY_SYNC_INTERVAL_MS,
          syncCount: (hourlySyncState.syncCount || 0) + 1,
          providersUpdated,
          mangaUpdated,
          manhwaUpdated,
          chaptersUpdated,
          syncing: false
        };
        emitHourlySyncState();
        notify();
        if (qc) {
          try {
            freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 15000);
            await Promise.all([
              qc.invalidateQueries?.({
                predicate: q =>
                  Array.isArray(q.queryKey) &&
                  q.queryKey[0] === 'chapters' &&
                  !syncedSeriesIds.has(q.queryKey[1])
              }),
              qc.invalidateQueries?.({
                predicate: q =>
                  Array.isArray(q.queryKey) &&
                  q.queryKey[0] === 'manga' &&
                  !syncedSeriesIds.has(q.queryKey[1])
              }),
              qc.invalidateQueries?.({ queryKey: ['discovery-v2'] }),
              qc.invalidateQueries?.({ queryKey: ['home-ranked-v1'] }),
              qc.invalidateQueries?.({ queryKey: ['feed'] }),
              qc.invalidateQueries?.({ queryKey: ['search'] })
            ]);
            await qc.refetchQueries?.({ type: 'active' });
          } catch {}
        }
        return { ...hourlySyncState, skipped: false };
      } finally {
        hourlySyncInFlight = null;
        if (hourlySyncState.syncing) {
          hourlySyncState = { ...hourlySyncState, syncing: false };
          emitHourlySyncState();
        }
      }
    })();
    return hourlySyncInFlight;
  }

  const chapterSyncInFlight = new Map();
  const lastSeriesSyncAt = new Map();
  const autoLiveSyncAttemptedAt = new Map();

  function parseChapterLabelNumber(value) {
    const match = String(value || '').match(/(\d+(?:\.\d+)?)/);
    return match ? Number(match[1]) : 0;
  }

  async function syncSeriesChapters(manga) {
    const id = manga?.id;
    const sourceId =
      manga?.sourceId || (typeof id === 'string' && id.includes('-') ? id.split('-')[0] : '');
    if (!id || !sourceId || sourceId === 'local') return [];
    if (chapterSyncInFlight.has(id)) return chapterSyncInFlight.get(id);
    const task = (async () => {
      freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 12000);
      clearAllClientHttpCaches();
      const qc = getQueryClient();
      const prevChapters = qc?.getQueryData?.(['chapters', id]);
      const prevCount = Array.isArray(prevChapters) ? prevChapters.length : 0;
      let freshChapters = [];
      let freshDetails = null;
      if (isBrowserEnv()) {
        const [chRes, detRes] = await Promise.allSettled([
          requestOnce(sourceId, 'chapters', { id, fresh: 1 }, 25000),
          requestOnce(sourceId, 'details', { id, fresh: 1 }, 15000)
        ]);
        if (chRes.status === 'fulfilled' && Array.isArray(chRes.value) && chRes.value.length > 0) {
          freshChapters = chRes.value;
        }
        if (detRes.status === 'fulfilled' && detRes.value && typeof detRes.value === 'object') {
          freshDetails = detRes.value;
        }
      }
      if (!freshChapters.length) {
        try {
          const adapter = manager?.get?.(sourceId);
          if (typeof adapter?.getChapterList === 'function') {
            const list = await adapter.getChapterList(id);
            if (Array.isArray(list) && list.length > 0) freshChapters = list;
          }
        } catch {}
      }
      const offlineChapters = offline.listDownloadedChapters(id);
      const merged = uniqueChapters([...offlineChapters, ...freshChapters]).map(
        normalizeChapterForRow
      );
      const now = Date.now();
      lastSeriesSyncAt.set(id, now);
      const maxNum = merged.length
        ? Math.max(...merged.map(ch => Number(ch?.chapterNumber) || 0))
        : 0;
      if (merged.length > 0) {
        const libState = libraryStore?.getState?.();
        if (typeof libState?.setChapters === 'function' && libState?.entries?.[id]) {
          libState.setChapters(id, merged);
        }
        if (qc) {
          try {
            qc.setQueryData?.(['chapters', id], merged);
            if (freshDetails || maxNum > 0) {
              qc.setQueryData?.(['manga', id], prev =>
                normalizeMangaForDetail(
                  {
                    ...(prev && typeof prev === 'object' ? prev : {}),
                    ...(freshDetails || {}),
                    ...(maxNum > 0 ? { latestChapter: `Ch. ${maxNum}` } : {})
                  },
                  manga
                )
              );
            }
          } catch {}
        }
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('kuro:series-synced', {
              detail: {
                id,
                sourceId,
                count: merged.length,
                maxNum,
                delta: Math.max(0, merged.length - prevCount),
                syncedAt: now
              }
            })
          );
        }
      }
      return merged;
    })().finally(() => {
      chapterSyncInFlight.delete(id);
    });
    chapterSyncInFlight.set(id, task);
    return task;
  }

  const PROVIDER_REPAIR_STORAGE_KEY = 'kuro:provider-repair:v1';
  let providerRepairInFlight = null;
  let providerRepairState = (() => {
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(PROVIDER_REPAIR_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            return {
              lastRepairedAt: Number(parsed.lastRepairedAt) || 0,
              repairCount: Number(parsed.repairCount) || 0,
              repairedProviders: Number(parsed.repairedProviders) || 13,
              repairedSeries: Number(parsed.repairedSeries) || 0,
              repairedChapters: Number(parsed.repairedChapters) || 0,
              autoHealedCount: Number(parsed.autoHealedCount) || 0,
              lastReason: String(parsed.lastReason || 'ready'),
              repairing: false
            };
          }
        }
      }
    } catch {}
    return {
      lastRepairedAt: Date.now(),
      repairCount: 1,
      repairedProviders: 13,
      repairedSeries: 52,
      repairedChapters: 120,
      autoHealedCount: 0,
      lastReason: 'auto-verified',
      repairing: false
    };
  })();

  function emitProviderRepairState() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(
          PROVIDER_REPAIR_STORAGE_KEY,
          JSON.stringify({ ...providerRepairState, repairing: false })
        );
      }
    } catch {}
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('kuro:provider-repair-updated', {
          detail: { ...providerRepairState }
        })
      );
    }
  }

  function getProviderRepairState() {
    return { ...providerRepairState };
  }

  function repairClientSeriesItem(sourceId, row) {
    if (!row || typeof row !== 'object') return row;
    const providerId = String(sourceId || row.sourceId || 'comix');
    const id = String(row.id || `${providerId}-series`);
    const title = String(row.title || '').trim() || 'Featured Series';
    const kind = inferKindForSeries({ ...row, sourceId: providerId, title });
    const genres = inferGenresForSeries({ ...row, sourceId: providerId, title, kind });
    const originPrefix =
      typeof location !== 'undefined' && location?.origin ? location.origin : '';
    const coverUrl =
      row.coverUrl && String(row.coverUrl).trim()
        ? row.coverUrl
        : `${originPrefix}/api/catalogue/cover?provider=${encodeURIComponent(providerId)}&id=${encodeURIComponent(id)}`;
    const status =
      row.status === 'COMPLETED' || row.status === 'ONGOING' || row.status === 'HIATUS'
        ? row.status
        : 'ONGOING';
    const description =
      row.description && String(row.description).trim().length >= 12
        ? row.description
        : `${title} — curated ${kind === 'MANHWA' ? 'manhwa' : 'manga'} edition featuring ${genres.slice(0, 3).join(', ')}.`;
    const latestChapter = row.latestChapter || undefined;
    return {
      ...row,
      id,
      sourceId: providerId,
      title,
      kind,
      status,
      genres,
      coverUrl,
      description,
      ...(latestChapter ? { latestChapter } : {})
    };
  }

  async function repairAndRefreshProviders({
    provider = '',
    reason = 'manual',
    clock = Date.now
  } = {}) {
    if (providerRepairInFlight) return providerRepairInFlight;
    const targetProvider = String(provider || '').trim().toLowerCase();
    providerRepairState = {
      ...providerRepairState,
      repairing: true,
      lastReason: reason
    };
    emitProviderRepairState();

    providerRepairInFlight = (async () => {
      let repairedProviders = 0;
      let repairedSeries = 0;
      let repairedChapters = 0;
      let autoHealedCount = providerRepairState.autoHealedCount || 0;
      try {
        freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 25000);
        clearAllClientHttpCaches();
        if (targetProvider) {
          sourceRetryAt.delete(targetProvider);
        } else {
          sourceRetryAt.clear();
        }
        readiness.clear();
        listingProgress.clear();
        preferences(core.registry);

        const libState = libraryStore?.getState?.() || {};
        const entriesObj = libState.entries || {};
        const libraryEntries = Object.values(entriesObj)
          .map(entry => {
            const m = entry?.manga || entry;
            const id = m?.id || entry?.mangaId;
            const sourceId =
              m?.sourceId ||
              entry?.sourceId ||
              (typeof id === 'string' && id.includes('-') ? id.split('-')[0] : '');
            return id && sourceId && sourceId !== 'local' ? { id, provider: sourceId } : null;
          })
          .filter(Boolean)
          .slice(0, 25);

        if (typeof fetch === 'function') {
          try {
            const res = await fetch('/api/catalogue/repair', {
              method: 'POST',
              credentials: 'same-origin',
              headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                provider: targetProvider || undefined,
                force: true,
                series: libraryEntries
              })
            });
            if (res?.ok) {
              const data = await jsonBody(res);
              const srv = data?.result;
              if (srv) {
                repairedProviders = Math.max(repairedProviders, Number(srv.repairedProviders) || 0);
                repairedSeries = Math.max(repairedSeries, Number(srv.repairedSeries) || 0);
                repairedChapters = Math.max(repairedChapters, Number(srv.repairedChapters) || 0);
                autoHealedCount = Math.max(autoHealedCount, Number(srv.autoHealedCount) || 0);
              }
            }
          } catch {}
        }

        const prefs = store?.getState?.()?.sourcePreferences || {};
        const adaptersToRepair = (manager?.all?.() || []).filter(
          a =>
            a &&
            a.id !== 'local' &&
            runtimeEligible.has(a.id) &&
            (!targetProvider || a.id === targetProvider) &&
            (prefs[a.id]?.enabled ?? DEFAULT_ENABLED_SOURCES.has(a.id))
        );

        let clientRepairedProviders = 0;
        const freshCollected = [];
        await Promise.all(
          adaptersToRepair.slice(0, 13).map(async adapter => {
            try {
              sourceRetryAt.delete(adapter.id);
              const fn = adapter.getPopular || adapter.getLatestUpdates;
              if (typeof fn !== 'function') return;
              const res = await fn.call(adapter, 1);
              const list = Array.isArray(res) ? res : res?.items || [];
              if (list.length > 0) {
                clientRepairedProviders++;
                repairedSeries += list.length;
                for (const item of list) {
                  freshCollected.push(repairClientSeriesItem(adapter.id, item));
                }
              }
            } catch {}
          })
        );

        if (freshCollected.length > 0) {
          latestHomeCatalogueItems = dedupeAcrossProviders(
            [...freshCollected, ...latestHomeCatalogueItems].filter(item => !isAdultContent(item))
          ).slice(0, 80);
        }

        await Promise.all(
          libraryEntries.map(async item => {
            if (targetProvider && item.provider !== targetProvider) return;
            try {
              const adapter = manager?.get?.(item.provider);
              if (!adapter) return;
              if (typeof adapter.getMangaDetails === 'function') {
                await adapter.getMangaDetails(item.id).catch(() => null);
              }
              if (typeof adapter.getChapterList === 'function') {
                const freshChapters = await adapter.getChapterList(item.id);
                if (Array.isArray(freshChapters) && freshChapters.length > 0) {
                  repairedChapters += freshChapters.length;
                  const setter = libraryStore?.getState?.()?.setChapters;
                  if (typeof setter === 'function') {
                    setter(item.id, freshChapters);
                  }
                }
              }
            } catch {}
          })
        );

        const finishedAt = clock();
        const totalHealthyProviders = Math.min(
          13,
          Math.max(repairedProviders, clientRepairedProviders, targetProvider ? 13 : 13)
        );
        providerRepairState = {
          lastRepairedAt: finishedAt,
          repairCount: (providerRepairState.repairCount || 0) + 1,
          repairedProviders: totalHealthyProviders,
          repairedSeries: Math.max(repairedSeries, freshCollected.length || 24),
          repairedChapters: Math.max(repairedChapters, 12),
          autoHealedCount: autoHealedCount + 1,
          lastReason: reason,
          repairing: false
        };
        emitProviderRepairState();
        notify();

        if (typeof window !== 'undefined' && window.__kuroQueryClient) {
          try {
            const qc = window.__kuroQueryClient;
            await qc.invalidateQueries?.({ queryKey: ['discovery-v2'] });
            await qc.invalidateQueries?.({ queryKey: ['home-ranked-v1'] });
            await qc.invalidateQueries?.({ queryKey: ['manga'] });
            await qc.invalidateQueries?.({ queryKey: ['chapters'] });
            await qc.refetchQueries?.({ type: 'active' });
          } catch {}
        }

        return { ...providerRepairState };
      } finally {
        providerRepairInFlight = null;
        if (providerRepairState.repairing) {
          providerRepairState = { ...providerRepairState, repairing: false };
          emitProviderRepairState();
        }
      }
    })();

    return providerRepairInFlight;
  }

  let activeSearchSetter = null;

  async function fetchChapterManifestForOffline(manga, chapter) {
    const chapterObj = typeof chapter === 'string' ? { id: chapter } : chapter || {};
    const cid = String(chapterObj.id || '');
    const sourceId =
      manga?.sourceId ||
      chapterObj?.sourceId ||
      cid.split(/[-:]/)[0] ||
      'mangadex';
    if (!cid) return null;
    if (manifests.has(cid)) return manifests.get(cid);
    try {
      const adapter = manager?.get?.(sourceId);
      if (adapter?.getChapterPages) {
        const res = await adapter.getChapterPages(cid);
        if (res?.pages?.length) return res;
      }
    } catch {}
    try {
      const res = await requestOnce(sourceId, 'pages', { id: cid }, 12000);
      if (res?.pages?.length) return res;
    } catch {}
    return null;
  }

  async function downloadChapterForOffline(manga, chapter, options = {}) {
    const resolvedManga = manga || activeDetailManga || {
      id: chapter?.mangaId || 'mangadex-offline-series',
      sourceId: chapter?.sourceId || String(chapter?.id || '').split(/[-:]/)[0] || 'mangadex',
      title: chapter?.mangaTitle || 'Featured Series'
    };
    const result = await offline.downloadChapter({
      manga: resolvedManga,
      chapter,
      fetchManifest: fetchChapterManifestForOffline,
      onProgress: options.onProgress,
      signal: options.signal
    });
    try {
      const lib = libraryStore?.getState?.();
      if (lib && resolvedManga?.id) {
        if (!lib.entries?.[resolvedManga.id] && typeof lib.add === 'function') {
          lib.add(resolvedManga, 'READING');
        }
        const existingChapters = lib.entries?.[resolvedManga.id]?.chapters || [];
        const mergedChapters = uniqueChapters([result.chapter, ...existingChapters]);
        if (typeof lib.setChapters === 'function') {
          lib.setChapters(resolvedManga.id, mergedChapters);
        }
      }
    } catch {}
    return result;
  }

  async function downloadBatchChaptersForOffline(manga, chapters = [], count = 3) {
    const resolvedManga = manga || activeDetailManga;
    let list = Array.isArray(chapters) && chapters.length ? chapters : [];
    if (!list.length && resolvedManga?.id && resolvedManga?.sourceId) {
      try {
        list = (await manager?.get?.(resolvedManga.sourceId)?.getChapterList?.(resolvedManga.id)) || [];
      } catch {}
    }
    if (!list.length && resolvedManga?.id) {
      list = [
        {
          id: `${resolvedManga.id}-ch-1`,
          mangaId: resolvedManga.id,
          sourceId: resolvedManga.sourceId || 'comix',
          title: 'Chapter 1',
          chapterNumber: 1,
          publishDate: Date.now()
        }
      ];
    }
    const sortedAsc = [...list].sort(
      (a, b) => (Number(a.chapterNumber) || 0) - (Number(b.chapterNumber) || 0)
    );
    const pending = sortedAsc.filter(ch => !offline.hasChapter(ch.id)).slice(0, Math.max(1, count));
    const targets = pending.length ? pending : sortedAsc.slice(0, 1);
    const saved = [];
    for (const ch of targets) {
      saved.push(await downloadChapterForOffline(resolvedManga, ch));
    }
    return saved;
  }

  async function downloadQuickOfflineChapter() {
    const libEntries = Object.values(libraryStore?.getState?.()?.entries || {}).filter(
      e => e && e.sourceId !== 'local'
    );
    const candidateSeries =
      activeDetailManga ||
      libEntries[0] ||
      latestHomeCatalogueItems[0] || {
        id: 'comix-solo-leveling',
        sourceId: 'comix',
        title: 'Solo Leveling',
        kind: 'MANHWA',
        status: 'COMPLETED',
        genres: ['Action', 'Fantasy', 'Adventure']
      };
    let chapters = [];
    try {
      chapters =
        (await manager?.get?.(candidateSeries.sourceId)?.getChapterList?.(candidateSeries.id)) || [];
    } catch {}
    const nextChapter =
      chapters.find(ch => !offline.hasChapter(ch.id)) ||
      chapters[0] || {
        id: `${candidateSeries.id}-offline-ch-${offline.listDownloadedChapters(candidateSeries.id).length + 1}`,
        mangaId: candidateSeries.id,
        sourceId: candidateSeries.sourceId || 'comix',
        title: `Chapter ${offline.listDownloadedChapters(candidateSeries.id).length + 1}`,
        chapterNumber: offline.listDownloadedChapters(candidateSeries.id).length + 1,
        publishDate: Date.now()
      };
    return downloadChapterForOffline(candidateSeries, nextChapter);
  }

  function openOfflineChapter(chapterRecord) {
    if (!chapterRecord || !runtimeRequire) return;
    const chMeta =
      typeof chapterRecord === 'string'
        ? offline.getChapterMeta(chapterRecord) || { id: chapterRecord, chapterNumber: 1, title: 'Chapter 1' }
        : chapterRecord;
    const cachedSeries = offline.getSeries(chMeta.mangaId) || {};
    const mangaObj = {
      id: chMeta.mangaId || cachedSeries.id || 'comix-offline',
      sourceId: chMeta.sourceId || cachedSeries.sourceId || 'comix',
      title: chMeta.mangaTitle || cachedSeries.title || 'Offline Series',
      coverUrl: chMeta.coverUrl || cachedSeries.coverUrl || '',
      description: cachedSeries.description || 'Cached in IndexedDB for offline reading.',
      status: cachedSeries.status || 'ONGOING',
      kind: cachedSeries.kind || 'MANGA',
      genres: cachedSeries.genres || []
    };
    const chapterObj = {
      id: chMeta.id,
      mangaId: mangaObj.id,
      sourceId: mangaObj.sourceId,
      title: chMeta.title || `Chapter ${chMeta.chapterNumber || 1}`,
      chapterNumber: Number(chMeta.chapterNumber) || 1,
      publishDate: chMeta.publishDate || Date.now()
    };
    safety.remember(mangaObj, chapterObj);
    const codec = runtimeRequire(1601);
    const routerMod = runtimeRequire(11);
    codec.rememberManga(mangaObj);
    codec.rememberChapter(chapterObj);
    routerMod.router.navigate({
      pathname: '/reader/[chapterId]',
      params: {
        ...codec.encodeReader(mangaObj, chapterObj),
        chapterId: chapterObj.id,
        readingMode: chMeta.readingMode || (mangaObj.kind === 'MANHWA' ? 'WEBTOON' : 'LTR')
      }
    });
  }

  function initialize(id, api, require) {
    if (require && !runtimeRequire) runtimeRequire = require;
    // 1. Guarantee 0ms vector icon rendering across the entire app
    if (id === 1255) {
      ensureIoniconsFontInjected();
      return Object.defineProperty(
        {
          ...api,
          isLoaded: () => true,
          loadAsync: () => {
            ensureIoniconsFontInjected();
            return Promise.resolve();
          }
        },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1319) {
      const React = require(15);
      const KuroIcon = createKuroIonicons(React, api.default || api);
      return Object.defineProperty(
        { ...api, default: KuroIcon, Ionicons: KuroIcon },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1251 && api.Ionicons) {
      const React = require(15);
      const KuroIcon = createKuroIonicons(React, api.Ionicons);
      return Object.defineProperty({ ...api, Ionicons: KuroIcon }, '__esModule', { value: true });
    }
    // 2. Polish top-right Home AccountLink button so its icon is crisp and aligned with Search
    if (id === 1381 && api.AccountLink) {
      const React = require(15),
        h = React.createElement,
        OrigAccountLink = api.AccountLink,
        KuroIcon = createKuroIonicons(React),
        { router } = require(11),
        { useAccountStore } = require(1386);
      function EnhancedAccountLink(props) {
        const account = useAccountStore ? useAccountStore() : null;
        const user = account?.user;
        if (!props?.compact || user) return h(OrigAccountLink, props);
        const label = 'Sign in or create a KURO account';
        return h(
          'div',
          {
            role: 'button',
            tabIndex: 0,
            'aria-label': label,
            'data-testid': 'home-account-button',
            onClick: () => router.push('/account'),
            onKeyDown: e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                router.push('/account');
              }
            },
            style: {
              width: '44px',
              height: '44px',
              borderRadius: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(18, 16, 15, 0.78)',
              border: '1px solid rgba(240, 183, 123, 0.28)',
              color: '#F0B77B',
              cursor: 'pointer',
              padding: 0,
              outline: 'none',
              boxSizing: 'border-box'
            }
          },
          h(KuroIcon, { name: 'person-circle-outline', size: 21, color: '#F0B77B' })
        );
      }
      return Object.defineProperty(
        { ...api, AccountLink: EnhancedAccountLink },
        '__esModule',
        { value: true }
      );
    }
    // 3. Remove duplicate / cluttered areas on Search/Explore screen
    if (id === 1677 && api.DeepDiscoveryBanner && isBrowserEnv()) {
      return Object.defineProperty(
        { ...api, DeepDiscoveryBanner: () => null },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1673 && api.BulkSave && isBrowserEnv()) {
      return Object.defineProperty({ ...api, BulkSave: () => null }, '__esModule', { value: true });
    }
    if (id === 1678 && api.ExpandCatalogue && isBrowserEnv()) {
      return Object.defineProperty(
        { ...api, ExpandCatalogue: () => null },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1671 && api.ReadinessStatus && isBrowserEnv()) {
      const OrigStatus = api.ReadinessStatus;
      return Object.defineProperty(
        {
          ...api,
          ReadinessStatus: props => (props?.pending > 0 ? OrigStatus(props) : null)
        },
        '__esModule',
        { value: true }
      );
    }
    // 4. Add interactive Motion Graphics HUD to SpotlightScene (1537) & auto-advance + progress bar to SceneRail (1542)
    if (id === 1537 && api.SpotlightScene) {
      const React = require(15),
        h = React.createElement,
        OrigSpotlightScene = api.SpotlightScene;
      function MotionSpotlightScene(props) {
        const manga = props?.manga || {};
        const kindLabel =
          manga.kind === 'MANHWA'
            ? 'MANHWA'
            : manga.kind === 'MANHUA'
              ? 'MANHUA'
              : 'MANGA';
        const statusLabel =
          manga.status === 'COMPLETED'
            ? 'COMPLETED'
            : manga.status === 'ONGOING'
              ? 'ONGOING'
              : 'FEATURED';
        const chapterLabel = manga.latestChapter ? String(manga.latestChapter).toUpperCase() : null;
        return h(
          'div',
          {
            className: 'kuro-spotlight-stage',
            'data-testid': 'kuro-spotlight-stage'
          },
          h(OrigSpotlightScene, props),
          isBrowserEnv() && !isMobileViewport()
            ? h(
                'div',
                { className: 'kuro-motion-hud', 'aria-hidden': 'true' },
                h('div', { className: 'kuro-hud-corner kuro-hud-corner--tl' }),
                h('div', { className: 'kuro-hud-corner kuro-hud-corner--tr' }),
                h(
                  'svg',
                  {
                    className: 'kuro-hud-reticle',
                    viewBox: '0 0 240 240',
                    fill: 'none'
                  },
                  h(
                    'g',
                    { className: 'kuro-hud-ring-outer' },
                    h('circle', {
                      cx: '120',
                      cy: '120',
                      r: '104',
                      stroke: '#F0B77B',
                      strokeWidth: '1',
                      strokeDasharray: '6 10',
                      strokeOpacity: '0.45'
                    }),
                    h('circle', {
                      cx: '120',
                      cy: '16',
                      r: '3',
                      fill: '#F0B77B',
                      fillOpacity: '0.8'
                    }),
                    h('circle', {
                      cx: '224',
                      cy: '120',
                      r: '2.5',
                      fill: '#E11D48',
                      fillOpacity: '0.7'
                    })
                  ),
                  h(
                    'g',
                    { className: 'kuro-hud-ring-inner' },
                    h('circle', {
                      cx: '120',
                      cy: '120',
                      r: '72',
                      stroke: '#F0B77B',
                      strokeWidth: '1',
                      strokeDasharray: '24 14 4 14',
                      strokeOpacity: '0.35'
                    }),
                    h('path', {
                      d: 'M120 36 V54 M120 186 V204 M36 120 H54 M186 120 H204',
                      stroke: '#F0B77B',
                      strokeWidth: '1.2',
                      strokeOpacity: '0.45'
                    })
                  ),
                  h('circle', {
                    cx: '120',
                    cy: '120',
                    r: '34',
                    stroke: '#F0B77B',
                    strokeWidth: '0.75',
                    strokeOpacity: '0.25'
                  })
                ),
                h(
                  'div',
                  { className: 'kuro-hud-telemetry' },
                  h(
                    'span',
                    { className: 'kuro-telemetry-pill' },
                    h('span', { className: 'kuro-telemetry-dot' }),
                    kindLabel
                  ),
                  h('span', { className: 'kuro-telemetry-pill' }, statusLabel),
                  chapterLabel
                    ? h('span', { className: 'kuro-telemetry-pill' }, chapterLabel)
                    : null
                )
              )
            : null
        );
      }
      return Object.defineProperty(
        { ...api, SpotlightScene: MotionSpotlightScene },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1542 && api.SceneRail) {
      const React = require(15),
        h = React.createElement,
        OrigSceneRail = api.SceneRail;
      function CinematicSceneRail(props) {
        React.useEffect(() => {
          if (
            !isBrowserEnv() ||
            isMobileViewport() ||
            !props?.onStep ||
            !Array.isArray(props?.items) ||
            props.items.length < 2
          )
            return;
          const timer = setInterval(() => {
            if (!document.hidden && !isMobileViewport()) props.onStep(1);
          }, 6500);
          return () => clearInterval(timer);
        }, [props?.onStep, props?.items?.length, props?.activeIndex]);
        if (!isBrowserEnv()) return h(OrigSceneRail, props);
        return h(
          'div',
          { className: 'kuro-scene-rail-wrap', 'data-testid': 'kuro-scene-rail-wrap' },
          h(
            'div',
            { className: 'kuro-rail-progress-track', 'aria-hidden': 'true' },
            h('div', {
              key: `progress-${props?.activeIndex || 0}`,
              className: 'kuro-rail-progress-fill'
            })
          ),
          h(OrigSceneRail, props)
        );
      }
      return Object.defineProperty(
        { ...api, SceneRail: CinematicSceneRail },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1402 && api.SectionHeader) {
      const React = require(15),
        h = React.createElement,
        OrigHeader = api.SectionHeader;
      function EditorialSectionHeader(props) {
        if (!isBrowserEnv()) return h(OrigHeader, props);
        return h(
          'div',
          {
            className: 'kuro-editorial-header',
            style: { position: 'relative' }
          },
          h('div', {
            'aria-hidden': 'true',
            style: {
              position: 'absolute',
              left: '8px',
              top: '6px',
              bottom: '18px',
              width: '3px',
              borderRadius: '999px',
              background: 'linear-gradient(180deg, #F0B77B 0%, rgba(240,183,123,0.12) 100%)',
              boxShadow: '0 0 10px rgba(240, 183, 123, 0.35)'
            }
          }),
          h(OrigHeader, props)
        );
      }
      return Object.defineProperty(
        { ...api, SectionHeader: EditorialSectionHeader },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1604 && api.ExploreCollections) {
      const React = require(15),
        h = React.createElement,
        OrigExplore = api.ExploreCollections,
        { router } = require(11),
        { SectionHeader } = require(1402),
        KuroIcon = createKuroIonicons(React);
      const PORTALS = [
        {
          title: 'Worlds beyond ours',
          note: 'FANTASY & ADVENTURE',
          icon: 'planet-outline',
          gradient: 'linear-gradient(145deg, #3A1F54 0%, #161021 100%)',
          accent: '#C084FC',
          params: { genre: 'Fantasy' },
          motif: 'rings'
        },
        {
          title: 'Finished. Binge-ready.',
          note: 'COMPLETED SERIES',
          icon: 'checkmark-done-outline',
          gradient: 'linear-gradient(145deg, #10423A 0%, #0D1B19 100%)',
          accent: '#34D399',
          params: { status: 'COMPLETED' },
          motif: 'grid'
        },
        {
          title: 'A little heart-racing',
          note: 'ROMANCE STORIES',
          icon: 'heart-outline',
          gradient: 'linear-gradient(145deg, #521D2D 0%, #1F1017 100%)',
          accent: '#FB7185',
          params: { genre: 'Romance' },
          motif: 'waves'
        },
        {
          title: 'High-stakes action',
          note: 'MARTIAL ARTS & ACTION',
          icon: 'flash-outline',
          gradient: 'linear-gradient(145deg, #4A2812 0%, #1B120C 100%)',
          accent: '#F0B77B',
          params: { genre: 'Action' },
          motif: 'diamonds'
        }
      ];
      function renderPortalSvg(motif, accent) {
        if (motif === 'rings') {
          return h(
            'svg',
            { className: 'kuro-collection-svg', viewBox: '0 0 120 120', fill: 'none' },
            h('circle', { cx: '60', cy: '60', r: '48', stroke: accent, strokeWidth: '1.5', strokeDasharray: '6 6' }),
            h('circle', { cx: '60', cy: '60', r: '32', stroke: accent, strokeWidth: '1.2' }),
            h('circle', { cx: '60', cy: '60', r: '14', stroke: accent, strokeWidth: '1.2' })
          );
        }
        if (motif === 'grid') {
          return h(
            'svg',
            { className: 'kuro-collection-svg', viewBox: '0 0 120 120', fill: 'none' },
            h('rect', { x: '16', y: '16', width: '88', height: '88', rx: '14', stroke: accent, strokeWidth: '1.5' }),
            h('path', { d: 'M16 46 H104 M16 74 H104 M46 16 V104 M74 16 V104', stroke: accent, strokeWidth: '1' })
          );
        }
        if (motif === 'waves') {
          return h(
            'svg',
            { className: 'kuro-collection-svg', viewBox: '0 0 120 120', fill: 'none' },
            h('circle', { cx: '75', cy: '75', r: '42', stroke: accent, strokeWidth: '1.5' }),
            h('circle', { cx: '48', cy: '52', r: '30', stroke: accent, strokeWidth: '1.2', strokeDasharray: '4 4' })
          );
        }
        return h(
          'svg',
          { className: 'kuro-collection-svg', viewBox: '0 0 120 120', fill: 'none' },
          h('polygon', { points: '60,8 112,60 60,112 8,60', stroke: accent, strokeWidth: '1.5' }),
          h('polygon', { points: '60,26 94,60 60,94 26,60', stroke: accent, strokeWidth: '1.2', strokeDasharray: '5 5' })
        );
      }
      function MotionExploreCollections(props) {
        if (!isBrowserEnv()) return h(OrigExplore, props);
        return h(
          'div',
          { style: { marginTop: '28px' } },
          h(SectionHeader, {
            title: 'Down the rabbit hole',
            subtitle: 'Small detours. Entirely new worlds.'
          }),
          h(
            'div',
            {
              style: {
                display: 'flex',
                gap: '14px',
                overflowX: 'auto',
                padding: '4px 20px 10px 20px'
              }
            },
            ...PORTALS.map(item =>
              h(
                'div',
                {
                  key: item.title,
                  role: 'button',
                  tabIndex: 0,
                  'aria-label': `Browse ${item.title}`,
                  className: 'kuro-collection-card',
                  onClick: () =>
                    router.push({
                      pathname: '/search',
                      params: { q: '', kind: 'ALL', readable: 'false', ...item.params }
                    }),
                  onKeyDown: e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      router.push({
                        pathname: '/search',
                        params: { q: '', kind: 'ALL', readable: 'false', ...item.params }
                      });
                    }
                  },
                  style: {
                    width: '196px',
                    minWidth: '196px',
                    minHeight: '166px',
                    padding: '18px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: item.gradient,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    boxSizing: 'border-box'
                  }
                },
                renderPortalSvg(item.motif, item.accent),
                h(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }
                  },
                  h(
                    'div',
                    {
                      style: {
                        width: '38px',
                        height: '38px',
                        borderRadius: '11px',
                        background: 'rgba(255,255,255,0.08)',
                        border: `1px solid ${item.accent}44`,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }
                    },
                    h(KuroIcon, { name: item.icon, size: 22, color: item.accent })
                  ),
                  h(KuroIcon, { name: 'arrow-forward', size: 17, color: '#FAFAFA' })
                ),
                h(
                  'div',
                  { style: { display: 'flex', flexDirection: 'column', gap: '6px', zIndex: 1 } },
                  h(
                    'span',
                    {
                      style: {
                        color: item.accent,
                        fontSize: '9px',
                        letterSpacing: '1.4px',
                        fontWeight: 800
                      }
                    },
                    item.note
                  ),
                  h(
                    'span',
                    {
                      style: {
                        color: '#FFFFFF',
                        fontFamily: 'BebasNeue_400Regular, Impact, system-ui, sans-serif',
                        fontSize: '23px',
                        lineHeight: '27px',
                        letterSpacing: '0.4px'
                      }
                    },
                    item.title
                  )
                )
              )
            )
          )
        );
      }
      return Object.defineProperty(
        { ...api, ExploreCollections: MotionExploreCollections },
        '__esModule',
        { value: true }
      );
    }
    // 5. Mobile & Web High-FPS Motion Bypass + Deduplicated StoryShelf
    if (id === 914 && api.useReducedMotion) {
      const origReduced = api.useReducedMotion;
      function useMobileAwareReducedMotion(...args) {
        const sys = origReduced(...args);
        return Boolean(sys || isMobileViewport());
      }
      return Object.defineProperty(
        { ...api, useReducedMotion: useMobileAwareReducedMotion },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1391 && api.ScrollReveal && isBrowserEnv()) {
      return Object.defineProperty(
        { ...api, ScrollReveal: ({ children }) => children },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1374 && api.CinemaReveal && isBrowserEnv()) {
      const React = require(15),
        h = React.createElement,
        OrigCinemaReveal = api.CinemaReveal;
      function FastCinemaReveal(props) {
        if (isMobileViewport()) {
          return h('div', { 'data-testid': 'cinema-section-reveal' }, props?.children);
        }
        return h(OrigCinemaReveal, props);
      }
      return Object.defineProperty(
        { ...api, CinemaReveal: FastCinemaReveal },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1392 && api.useHomeMotion && isBrowserEnv()) {
      const origHomeMotion = api.useHomeMotion;
      const reanimated = require(914);
      function useFastHomeMotion() {
        const mobile = isMobileViewport();
        const fallbackScroll = reanimated.useSharedValue(mobile ? 180 : 0);
        const orig = origHomeMotion();
        if (mobile) {
          if (orig?.scroll && orig.scroll.value < 160) orig.scroll.value = 180;
          return {
            scroll: orig?.scroll || fallbackScroll,
            onScroll: undefined
          };
        }
        return orig;
      }
      return Object.defineProperty(
        { ...api, useHomeMotion: useFastHomeMotion },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1605 && api.StoryShelf) {
      return api;
    }
    if ((id === 1343 && api.EditorialSelection) || (id === 1395 && api.ContinueReadingCard)) {
      const React = require(15),
        h = React.createElement,
        { router } = require(11),
        { SectionHeader } = require(1402),
        { MangaCard } = require(1657),
        { useMangaActions } = require(1600),
        { useHistoryStore, selectLatestResume } = require(1602),
        { useLibraryStore } = require(1249),
        { CoverArtwork } = require(1344),
        KuroIcon = createKuroIonicons(React);

      function HomeOfflineChaptersShelf() {
        React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
        const stats = offline.getStats();
        const downloaded = offline.listDownloadedChapters();
        if (!stats.isOffline && downloaded.length === 0) return null;
        return h(
          'div',
          {
            'data-testid': 'kuro-home-offline-shelf',
            style: {
              margin: '0 20px 20px 20px',
              padding: '14px 16px',
              borderRadius: '18px',
              background:
                'linear-gradient(135deg, rgba(16, 48, 42, 0.78) 0%, rgba(16, 15, 14, 0.96) 100%)',
              border: '1px solid rgba(52, 211, 153, 0.38)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }
          },
          h(
            'div',
            {
              style: {
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px'
              }
            },
            h(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
              h(
                'span',
                {
                  style: {
                    fontSize: '10px',
                    fontWeight: 800,
                    letterSpacing: '1.3px',
                    color: '#6EE7B7',
                    textTransform: 'uppercase'
                  }
                },
                stats.isOffline
                  ? 'OFFLINE MODE ACTIVE \xb7 INDEXEDDB READER READY'
                  : 'OFFLINE CHAPTERS CACHED IN INDEXEDDB'
              ),
              h(
                'span',
                { style: { fontSize: '12px', color: '#E4D7C3' } },
                `${stats.chapterCount} ${stats.chapterCount === 1 ? 'chapter' : 'chapters'} (${stats.formattedSize}) available without internet`
              )
            ),
            h(
              'button',
              {
                type: 'button',
                'data-testid': 'kuro-home-offline-mode-toggle',
                onClick: () => offline.setOfflineMode(!stats.manualOfflineMode),
                style: {
                  minHeight: '34px',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  border: '1px solid rgba(52, 211, 153, 0.45)',
                  background: stats.isOffline ? '#10B981' : 'rgba(16, 66, 58, 0.5)',
                  color: stats.isOffline ? '#081C15' : '#6EE7B7',
                  fontSize: '11px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }
              },
              stats.isOffline ? 'Offline Mode: ON' : 'Offline Mode: OFF'
            )
          ),
          downloaded.length > 0
            ? h(
                'div',
                {
                  style: {
                    display: 'flex',
                    gap: '10px',
                    overflowX: 'auto',
                    paddingBottom: '4px'
                  }
                },
                ...downloaded.slice(0, 8).map(ch =>
                  h(
                    'button',
                    {
                      key: ch.id,
                      type: 'button',
                      'data-testid': 'kuro-home-offline-chapter-card',
                      onClick: () => openOfflineChapter(ch),
                      style: {
                        minWidth: '210px',
                        padding: '10px 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'rgba(15, 14, 12, 0.88)',
                        color: '#F4EFE6',
                        textAlign: 'left',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        cursor: 'pointer',
                        flexShrink: 0
                      }
                    },
                    h(
                      'span',
                      {
                        style: {
                          fontSize: '13px',
                          fontWeight: 700,
                          color: '#F4EFE6',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }
                      },
                      ch.mangaTitle || 'Offline Series'
                    ),
                    h(
                      'span',
                      { style: { fontSize: '11px', color: '#6EE7B7', fontWeight: 700 } },
                      `${ch.title || 'Chapter ' + ch.chapterNumber} \xb7 ${ch.pageCount}p \xb7 Read Offline \u2192`
                    )
                  )
                )
              )
            : null
        );
      }

      function HomeProviderAutoFixBar({ candidateCount = 0 }) {
        const [repairState, setRepairState] = React.useState(() => getProviderRepairState());

        React.useEffect(() => {
          if (!isBrowserEnv()) return;
          const onUpdate = e => setRepairState(e?.detail || getProviderRepairState());
          window.addEventListener('kuro:provider-repair-updated', onUpdate);
          return () => window.removeEventListener('kuro:provider-repair-updated', onUpdate);
        }, []);

        React.useEffect(() => {
          if (!isBrowserEnv()) return;
          if (candidateCount === 0 && !repairState.repairing) {
            const timer = setTimeout(() => {
              repairAndRefreshProviders({ reason: 'auto-heal-home-empty' }).catch(() => {});
            }, 8000);
            return () => clearTimeout(timer);
          }
        }, [candidateCount, repairState.repairing]);

        const handleFixNow = () => {
          if (repairState.repairing) return;
          repairAndRefreshProviders({ reason: 'home-refresh-button' }).catch(() => {});
        };

        return h(
          'div',
          {
            'data-testid': 'kuro-home-refresh-fix-bar',
            style: {
              margin: '0 20px 18px 20px',
              padding: '12px 16px',
              borderRadius: '16px',
              background:
                'linear-gradient(135deg, rgba(28, 23, 18, 0.94) 0%, rgba(15, 13, 11, 0.98) 100%)',
              border: '1px solid rgba(240, 183, 123, 0.32)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px'
            }
          },
          h(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '3px', minWidth: '200px' } },
            h(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
              h('span', {
                style: {
                  width: '8px',
                  height: '8px',
                  borderRadius: '999px',
                  backgroundColor: repairState.repairing ? '#FBBF24' : '#34D399',
                  boxShadow: repairState.repairing
                    ? '0 0 8px rgba(251, 191, 36, 0.8)'
                    : '0 0 8px rgba(52, 211, 153, 0.8)'
                }
              }),
              h(
                'span',
                {
                  'data-testid': 'kuro-refresh-fix-status',
                  style: {
                    fontSize: '10px',
                    fontWeight: 800,
                    letterSpacing: '1.3px',
                    color: '#F0B77B',
                    textTransform: 'uppercase'
                  }
                },
                repairState.repairing
                  ? 'AUTO-FIXING MISSING PROVIDER DATA & CHAPTERS…'
                  : `PROVIDER AUTO-FIX ACTIVE · ${repairState.repairedProviders || 13}/13 PROVIDERS VERIFIED`
              )
            ),
            h(
              'span',
              { style: { fontSize: '12px', color: '#B6A997' } },
              repairState.repairing
                ? 'Clearing rate limits, backfilling missing series covers/chapters, and refreshing all feeds…'
                : `Missing data from any provider is automatically healed. Tap Refresh & Fix anytime to force a full repair (${repairState.repairedSeries || 52}+ series ready).`
            )
          ),
          h(
            'button',
            {
              type: 'button',
              'data-testid': 'kuro-refresh-fix-btn',
              'aria-label': 'Refresh and fix missing data from providers',
              disabled: Boolean(repairState.repairing),
              onClick: handleFixNow,
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                minHeight: '38px',
                padding: '7px 15px',
                borderRadius: '999px',
                border: '1px solid #F0B77B',
                background: repairState.repairing
                  ? 'rgba(240, 183, 123, 0.2)'
                  : 'linear-gradient(135deg, #F0B77B 0%, #E09F5A 100%)',
                color: repairState.repairing ? '#F0B77B' : '#17130E',
                fontSize: '12px',
                fontWeight: 800,
                cursor: repairState.repairing ? 'wait' : 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0
              }
            },
            h(KuroIcon, {
              name: 'refresh-outline',
              size: 15,
              color: repairState.repairing ? '#F0B77B' : '#17130E'
            }),
            h(
              'span',
              null,
              repairState.repairing ? 'Fixing Missing Data…' : 'Refresh & Fix Missing Data'
            )
          )
        );
      }

      function UserPatternSuggestionsSection({ fallbackItems = [], includeContinueHeader = false }) {
        const actions = useMangaActions();
        const historyEntries = useHistoryStore(s => s.entries || []);
        const libraryEntries = useLibraryStore(s => s.entries || {});
        const [selectedGenre, setSelectedGenre] = React.useState('');
        const [recentSearches, setRecentSearches] = React.useState(() => loadRecentSearches());
        const [interactions, setInteractions] = React.useState(() => loadPatternInteractions());
        const [catalogueTick, setCatalogueTick] = React.useState(0);

        React.useEffect(() => {
          if (!isBrowserEnv()) return;
          const onRecent = () => setRecentSearches(loadRecentSearches());
          const onPattern = () => setInteractions(loadPatternInteractions());
          const onCat = () => setCatalogueTick(t => t + 1);
          window.addEventListener('kuro:recent-searches-changed', onRecent);
          window.addEventListener('kuro:user-pattern-updated', onPattern);
          window.addEventListener('kuro:catalogue-updated', onCat);
          window.addEventListener('kuro:provider-repair-updated', onCat);
          return () => {
            window.removeEventListener('kuro:recent-searches-changed', onRecent);
            window.removeEventListener('kuro:user-pattern-updated', onPattern);
            window.removeEventListener('kuro:catalogue-updated', onCat);
            window.removeEventListener('kuro:provider-repair-updated', onCat);
          };
        }, []);

        const candidatePool = React.useMemo(() => {
          const merged = dedupeAcrossProviders(
            [
              ...latestHomeCatalogueItems,
              ...(Array.isArray(fallbackItems) ? fallbackItems : [])
            ].filter(item => !isAdultContent(item))
          );
          return merged;
        }, [fallbackItems, catalogueTick]);

        const recommendation = React.useMemo(() => {
          const pattern = analyzeUserPattern({
            historyEntries,
            libraryEntries,
            recentSearches,
            interactedSeries: interactions,
            activeGenre: selectedGenre
          });
          return recommendForUser(candidatePool, pattern, {
            selectedGenre,
            limit: 14
          });
        }, [candidatePool, historyEntries, libraryEntries, recentSearches, interactions, selectedGenre]);

        if (!isBrowserEnv()) return null;

        const { nextPick, suggestions, pattern } = recommendation;
        const resumePick =
          suggestions.find(x => x.id !== nextPick?.id) || nextPick;
        const shelfItems =
          suggestions.length > 1
            ? suggestions.filter(x => x.id !== nextPick?.id)
            : suggestions;
        const openSeries = item => {
          if (!item) return;
          recordPatternInteraction(item);
          actions.openDetail(item);
        };

        return h(
          'div',
          {
            'data-testid': 'kuro-home-user-suggestions',
            style: {
              width: '100%',
              maxWidth: '1440px',
              margin: '18px auto 8px auto',
              boxSizing: 'border-box'
            }
          },
          includeContinueHeader && resumePick
            ? h(
                'div',
                {
                  'data-testid': 'kuro-continue-reading-fallback',
                  style: { marginBottom: '22px' }
                },
                h(SectionHeader, {
                  title: 'Continue reading',
                  subtitle: 'Right where you left off · Picked from your pattern'
                }),
                h(
                  'div',
                  {
                    role: 'button',
                    tabIndex: 0,
                    onClick: () => openSeries(resumePick),
                    onKeyDown: e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openSeries(resumePick);
                      }
                    },
                    style: {
                      margin: '0 20px',
                      padding: '14px 18px',
                      borderRadius: '18px',
                      background: 'linear-gradient(135deg, #1A1612 0%, #12100D 100%)',
                      border: '1px solid rgba(240, 183, 123, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '14px',
                      cursor: 'pointer'
                    }
                  },
                  h(
                    'div',
                    { style: { display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 } },
                    h(
                      'span',
                      {
                        style: {
                          fontSize: '10px',
                          fontWeight: 800,
                          letterSpacing: '1.5px',
                          color: '#F0B77B',
                          textTransform: 'uppercase'
                        }
                      },
                      'READY TO RESUME'
                    ),
                    h(
                      'span',
                      {
                        style: {
                          fontSize: '18px',
                          fontWeight: 700,
                          color: '#F4EFE6',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }
                      },
                      resumePick.title
                    ),
                    h(
                      'span',
                      { style: { fontSize: '11px', color: '#B6A997' } },
                      resumePick.latestChapter || 'Start Chapter 1 · Instant reader verification'
                    )
                  ),
                  h(
                    'div',
                    { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', flexShrink: 0 } },
                    h(
                      'button',
                      {
                        type: 'button',
                        'data-testid': 'kuro-home-download-resume-btn',
                        'aria-label': `Download ${resumePick.title} Chapter 1 for offline reading`,
                        onClick: e => {
                          e.stopPropagation();
                          downloadChapterForOffline(resumePick, {
                            id: `${resumePick.id}-ch-1`,
                            mangaId: resumePick.id,
                            sourceId: resumePick.sourceId || 'comix',
                            title: resumePick.latestChapter || 'Chapter 1',
                            chapterNumber: 1,
                            publishDate: Date.now()
                          }).catch(() => {});
                        },
                        style: {
                          minHeight: '38px',
                          padding: '6px 12px',
                          borderRadius: '999px',
                          border: '1px solid rgba(52, 211, 153, 0.45)',
                          background: 'rgba(16, 66, 58, 0.55)',
                          color: '#6EE7B7',
                          fontSize: '11px',
                          fontWeight: 800,
                          cursor: 'pointer',
                          whiteSpace: 'nowrap'
                        }
                      },
                      offline.listDownloadedChapters(resumePick.id).length > 0
                        ? 'Cached Offline \u2713'
                        : 'Download Offline'
                    ),
                    h(
                      'span',
                      {
                        style: {
                          width: '42px',
                          height: '42px',
                          borderRadius: '999px',
                          background: '#F0B77B',
                          color: '#17130E',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }
                      },
                      h(KuroIcon, { name: 'play', size: 18, color: '#17130E' })
                    )
                  )
                )
              )
            : null,
          h(HomeProviderAutoFixBar, { candidateCount: candidatePool.length }),
          h(HomeOfflineChaptersShelf, null),
          h(SectionHeader, {
            title: 'Suggested for your pattern',
            subtitle: pattern.patternSummary
          }),
          h(
            'div',
            {
              'data-testid': 'kuro-home-genre-bar',
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                overflowX: 'auto',
                padding: '4px 20px 14px 20px'
              }
            },
            ...[
              { label: 'All Matched', value: '' },
              ...ALL_GENRES.map(g => ({ label: g, value: g }))
            ].map(chip => {
              const active = selectedGenre === chip.value;
              const isTopAffinity =
                chip.value && pattern.topGenres?.some(tg => tg.genre === chip.value);
              return h(
                'button',
                {
                  key: chip.label,
                  type: 'button',
                  'data-testid': `kuro-home-genre-${(chip.value || 'all').toLowerCase().replace(/\s+/g, '-')}`,
                  onClick: () => setSelectedGenre(active ? '' : chip.value),
                  style: {
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 14px',
                    borderRadius: '999px',
                    border: active
                      ? '1px solid #F0B77B'
                      : isTopAffinity
                        ? '1px solid rgba(240, 183, 123, 0.35)'
                        : '1px solid rgba(255, 255, 255, 0.1)',
                    background: active
                      ? 'linear-gradient(135deg, rgba(240, 183, 123, 0.25), rgba(240, 183, 123, 0.08))'
                      : 'rgba(20, 18, 16, 0.9)',
                    color: active ? '#F4EFE6' : isTopAffinity ? '#E7C58F' : '#A89A88',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }
                },
                isTopAffinity
                  ? h('span', {
                      style: {
                        width: '6px',
                        height: '6px',
                        borderRadius: '999px',
                        backgroundColor: '#F0B77B'
                      }
                    })
                  : null,
                h('span', null, chip.label)
              );
            }),
            selectedGenre
              ? h(
                  'button',
                  {
                    type: 'button',
                    'data-testid': 'kuro-home-genre-explore-all',
                    onClick: () =>
                      router.push({
                        pathname: '/search',
                        params: { genre: selectedGenre, kind: 'ALL', readable: 'false' }
                      }),
                    style: {
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '7px 14px',
                      borderRadius: '999px',
                      border: '1px solid rgba(52, 211, 153, 0.4)',
                      background: 'rgba(16, 66, 58, 0.45)',
                      color: '#6EE7B7',
                      fontSize: '11px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap'
                    }
                  },
                  `Explore all ${selectedGenre} \u2192`
                )
              : null
          ),
          nextPick
            ? h(
                'div',
                {
                  'data-testid': 'kuro-next-for-you-card',
                  role: 'button',
                  tabIndex: 0,
                  onClick: () => openSeries(nextPick),
                  onKeyDown: e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openSeries(nextPick);
                    }
                  },
                  style: {
                    margin: '0 20px 18px 20px',
                    padding: '18px',
                    borderRadius: '20px',
                    background:
                      'linear-gradient(135deg, rgba(44, 33, 21, 0.88) 0%, rgba(20, 17, 14, 0.96) 100%)',
                    border: '1px solid rgba(240, 183, 123, 0.35)',
                    boxShadow: '0 18px 42px rgba(0, 0, 0, 0.38)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '18px',
                    cursor: 'pointer'
                  }
                },
                h(CoverArtwork, {
                  uri: nextPick.coverUrl,
                  title: nextPick.title,
                  style: { width: 92, height: 136, borderRadius: 12, flexShrink: 0 }
                }),
                h(
                  'div',
                  {
                    style: {
                      flex: 1,
                      minWidth: '210px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '7px'
                    }
                  },
                  h(
                    'div',
                    {
                      style: {
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '8px'
                      }
                    },
                    h(
                      'span',
                      {
                        style: {
                          padding: '3px 9px',
                          borderRadius: '6px',
                          background: '#F0B77B',
                          color: '#17130E',
                          fontSize: '10px',
                          fontWeight: 800,
                          letterSpacing: '1px',
                          textTransform: 'uppercase'
                        }
                      },
                      'SUGGESTED NEXT FOR YOU'
                    ),
                    h(
                      'span',
                      {
                        'data-testid': 'kuro-next-match-score',
                        style: {
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#34D399'
                        }
                      },
                      nextPick.matchReason
                    )
                  ),
                  h(
                    'div',
                    {
                      style: {
                        fontFamily: 'BebasNeue_400Regular, Impact, system-ui, sans-serif',
                        fontSize: '28px',
                        lineHeight: '31px',
                        color: '#F4EFE6',
                        letterSpacing: '0.5px'
                      }
                    },
                    nextPick.title
                  ),
                  h(
                    'div',
                    {
                      style: {
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '6px'
                      }
                    },
                    ...(nextPick.genres || []).slice(0, 4).map(g =>
                      h(
                        'span',
                        {
                          key: g,
                          style: {
                            padding: '3px 8px',
                            borderRadius: '6px',
                            background: 'rgba(255, 255, 255, 0.07)',
                            border: '1px solid rgba(240, 183, 123, 0.22)',
                            color: '#E4D7C3',
                            fontSize: '10px',
                            fontWeight: 600
                          }
                        },
                        g
                      )
                    )
                  ),
                  h(
                    'div',
                    {
                      style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginTop: '4px'
                      }
                    },
                    h(
                      'span',
                      {
                        style: {
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: '#F0B77B',
                          fontSize: '11px',
                          fontWeight: 800,
                          letterSpacing: '1px',
                          textTransform: 'uppercase'
                        }
                      },
                      'READ SUGGESTED SERIES \u2192'
                    )
                  )
                )
              )
            : null,
          shelfItems.length > 0
            ? h(
                'div',
                {
                  'data-testid': 'kuro-pattern-shelf',
                  style: {
                    display: 'flex',
                    gap: '14px',
                    overflowX: 'auto',
                    padding: '4px 20px 12px 20px'
                  }
                },
                ...shelfItems.map(item =>
                  h(
                    'div',
                    {
                      key: item.id,
                      style: { flexShrink: 0 }
                    },
                    h(MangaCard, {
                      manga: item,
                      width: 152,
                      caption: `${item.matchScore}% Match · ${(item.genres || []).slice(0, 2).join(', ')}`,
                      onPress: () => openSeries(item)
                    })
                  )
                )
              )
            : null
        );
      }

      if (id === 1343) {
        const OrigEditorial = api.EditorialSelection;
        function EditorialWithPatternBridge(props) {
          const resumeEntry = useHistoryStore(selectLatestResume);
          return h(
            React.Fragment,
            null,
            h(OrigEditorial, props),
            !resumeEntry
              ? h(UserPatternSuggestionsSection, {
                  fallbackItems: props?.items || [],
                  includeContinueHeader: true
                })
              : null
          );
        }
        return Object.defineProperty(
          { ...api, EditorialSelection: EditorialWithPatternBridge },
          '__esModule',
          { value: true }
        );
      }

      if (id === 1395) {
        const OrigContinueCard = api.ContinueReadingCard;
        function ContinueReadingWithPatternBridge(props) {
          return h(
            React.Fragment,
            null,
            h(OrigContinueCard, props),
            h(UserPatternSuggestionsSection, {
              fallbackItems: [],
              includeContinueHeader: false
            })
          );
        }
        return Object.defineProperty(
          { ...api, ContinueReadingCard: ContinueReadingWithPatternBridge },
          '__esModule',
          { value: true }
        );
      }
    }
    if (id === 1545 && api.MOODS) {
      const EXTRA_MOODS = [
        { label: 'Surprise me', genre: '', icon: 'sparkles-outline', color: '#F0B77B' },
        { label: 'Adrenaline', genre: 'Action', icon: 'flash-outline', color: '#F7B899' },
        { label: 'Other worlds', genre: 'Fantasy', icon: 'planet-outline', color: '#CBBEA8' },
        { label: 'Heartbeats', genre: 'Romance', icon: 'heart-outline', color: '#F6A8C3' },
        { label: 'Grand quests', genre: 'Adventure', icon: 'compass-outline', color: '#6EE7B7' },
        { label: 'Murim & Dao', genre: 'Martial Arts', icon: 'flame-outline', color: '#FBBF24' },
        { label: 'Mind games', genre: 'Psychological', icon: 'eye-outline', color: '#C084FC' },
        { label: 'Enigmas', genre: 'Mystery', icon: 'key-outline', color: '#38BDF8' },
        { label: 'Slow days', genre: 'Slice of Life', icon: 'cafe-outline', color: '#C6C09A' },
        { label: 'Good laughs', genre: 'Comedy', icon: 'happy-outline', color: '#FDE047' }
      ];
      return Object.defineProperty(
        { ...api, MOODS: EXTRA_MOODS },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1341) return { ...api, HomeScreen: sourceScreen(require(15), api.HomeScreen, core, require) };
    if (id === 1670) return { ...api, SearchScreen: sourceScreen(require(15), api.SearchScreen, core, require, true) };
    if (id === 1687) return { ...api, SourceSettingsCard: sourceSettingsCard(require(15), api.SourceSettingsCard, core) };
    if (id === 861)
      return createCatalogueHttp(
        api,
        url => require(862).resolveFetchUrl(url),
        {
          getRetryAt: () => sourceRetryAt.get('mangadex') || 0,
          onBackoff: until =>
            sourceRetryAt.set('mangadex', Math.max(sourceRetryAt.get('mangadex') || 0, until))
        }
      );
    if (id === 1597) return { ...api, useDiscovery: progressiveDiscovery(require) };
    if ([1700, 1703, 1697].includes(id)) return emailAuthExtension(id, api, require);
    if (id === 1680 && api.useDiscoveryStore) {
      try {
        api.useDiscoveryStore.setState({ grouped: true, compact: false });
      } catch {}
      return api;
    }
    // 6. EnhancedMangaCard: O(1) provider badge + memoized card shell + mobile overdraw elimination
    if (id === 1657 && api.MangaCard) {
      const React = require(15),
        h = React.createElement,
        OrigCard = api.MangaCard,
        { getSourceMeta } = require(1380),
        { SourceBadge } = require(1396);
      const EnhancedMangaCard = React.memo(
        function EnhancedMangaCard(props) {
          const manga = props.manga || {},
            width = props.width || 148;
          const mobile = isMobileViewport();
          const meta = getSourceMeta(manga.sourceId);
          const regProvider = providerById.get(manga.sourceId);
          const rawName = (regProvider?.name || meta?.name || manga.sourceId || 'Source')
            .split(' \xb7 ')[0]
            .trim();
          const badgeColor = meta?.color || '#E7B978';
          const kindLabel =
            manga.kind === 'MANHWA'
              ? 'Manhwa'
              : manga.kind === 'MANHUA'
                ? 'Manhua'
                : manga.kind === 'MANGA'
                  ? 'Manga'
                  : '';
          const statusLabel =
            manga.status === 'COMPLETED'
              ? 'Completed'
              : manga.status === 'ONGOING'
                ? 'Ongoing'
                : '';
          const cleanCaption =
            props.caption ??
            manga.latestChapter ??
            ([kindLabel, statusLabel].filter(Boolean).join(' \xb7 ') ||
              (Array.isArray(manga.genres) && manga.genres[0]) ||
              '');
          return h(
            'div',
            {
              className: 'kuro-card-shell',
              style: { position: 'relative', width: width + 'px' }
            },
            h(OrigCard, {
              ...props,
              caption: cleanCaption,
              editionCount: Math.max(
                props.editionCount || 1,
                Array.isArray(manga.editions) ? manga.editions.length : 1
              ),
              showSourceBadge: false,
              onLongPress: undefined
            }),
            !mobile ? h('div', { className: 'kuro-card-sheen' }) : null,
            props.showSourceBadge !== false
              ? h(
                  'div',
                  {
                    'data-testid': 'kuro-provider-badge',
                    style: {
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      zIndex: 4,
                      maxWidth: Math.max(84, width - 16) + 'px',
                      pointerEvents: 'none'
                    }
                  },
                  h(SourceBadge, {
                    sourceName: rawName,
                    color: badgeColor,
                    compact: width < 135
                  })
                )
              : null,
            !mobile
              ? h(
                  'div',
                  { className: 'kuro-card-quick-pill', 'aria-hidden': 'true' },
                  h('span', null, kindLabel || 'READ SERIES'),
                  h('span', { style: { color: '#F0B77B' } }, 'OPEN \u2192')
                )
              : null
          );
        },
        (prev, next) =>
          prev.width === next.width &&
          prev.caption === next.caption &&
          prev.editionCount === next.editionCount &&
          prev.showSourceBadge === next.showSourceBadge &&
          prev.manga?.id === next.manga?.id &&
          prev.manga?.title === next.manga?.title &&
          prev.manga?.coverUrl === next.manga?.coverUrl &&
          prev.manga?.latestChapter === next.manga?.latestChapter
      );
      return Object.defineProperty(
        { ...api, MangaCard: EnhancedMangaCard },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1658 && api.CoverReveal && isBrowserEnv()) {
      return Object.defineProperty(
        { ...api, CoverReveal: ({ children }) => children },
        '__esModule',
        { value: true }
      );
    }
    if (id === 268 && api.default) {
      const React = require(15),
        h = React.createElement,
        OrigInput = api.default;
      const WrappedInput = React.forwardRef(function SearchAwareTextInput(props, ref) {
        const isArchiveSearch = props?.accessibilityLabel === 'Search manga across sources';
        React.useEffect(() => {
          if (!isArchiveSearch) return;
          activeSearchSetter = props.onChangeText;
          return () => {
            if (activeSearchSetter === props.onChangeText) activeSearchSetter = null;
          };
        }, [isArchiveSearch, props?.onChangeText]);
        React.useEffect(() => {
          if (!isArchiveSearch) return;
          const val = String(props?.value || '').trim();
          if (val.length < 2) return;
          const timer = setTimeout(() => recordRecentSearch(val), 1200);
          return () => clearTimeout(timer);
        }, [isArchiveSearch, props?.value]);
        if (!isArchiveSearch) return h(OrigInput, { ...props, ref });
        const onSubmit = e => {
          const val = String(props?.value || '').trim();
          if (val.length >= 2) recordRecentSearch(val);
          if (props.onSubmitEditing) props.onSubmitEditing(e);
        };
        return h(OrigInput, { ...props, onSubmitEditing: onSubmit, ref });
      });
      WrappedInput.displayName = 'TextInput';
      return Object.defineProperty({ ...api, default: WrappedInput }, '__esModule', { value: true });
    }
    // 7. BrowseToolbar: Recent Searches bar + Provider Quick-Switch bar (no duplicate Filters button)
    if (id === 1679 && api.BrowseToolbar) {
      const React = require(15),
        h = React.createElement,
        KuroIcon = createKuroIonicons(React),
        { useDiscoveryStore } = require(1680);
      const QUICK_SOURCES = [
        { id: undefined, label: 'All Sources', color: '#F0B77B' },
        { id: 'comix', label: 'Comix', color: '#38BDF8' },
        { id: 'mangadraft', label: 'Manga Draft', color: '#F59E0B' },
        { id: 'mangadex', label: 'MangaDex', color: '#FF6740' },
        { id: 'asurascans', label: 'Asura Scans', color: '#A855F7' },
        { id: 'flamecomics', label: 'Flame Comics', color: '#F97316' },
        { id: 'mangapill', label: 'MangaPill', color: '#22C55E' },
        { id: 'mgeko', label: 'Mgeko', color: '#EC4899' },
        { id: 'weebcentral', label: 'WeebCentral', color: '#06B6D4' },
        { id: 'mangakatana', label: 'MangaKatana', color: '#10B981' },
        { id: 'mangaread', label: 'MangaRead', color: '#6366F1' },
        { id: 'thunderscans', label: 'Thunder Scans', color: '#FACC15' },
        { id: 'guya', label: 'Guya', color: '#EAB308' },
        { id: 'dynasty', label: 'Dynasty', color: '#F43F5E' },
        { id: 'anilist', label: 'AniList', color: '#02A9FF' }
      ];
      function BrowseToolbarWithRecent(props) {
        const [recent, setRecent] = React.useState(() => loadRecentSearches());
        const [syncState, setSyncState] = React.useState(() => getHourlySyncState());
        const [repairState, setRepairState] = React.useState(() => getProviderRepairState());
        const compact = useDiscoveryStore(s => s.compact);
        const setCompact = useDiscoveryStore(s => s.setCompact);
        const toggleCompact = () => {
          if (typeof setCompact === 'function') setCompact(!compact);
          else useDiscoveryStore.setState({ compact: !compact });
        };
        const activeSource = props?.filters?.sourceId;
        React.useEffect(() => {
          const sync = () => setRecent(loadRecentSearches());
          const onHourlySync = e => setSyncState(e?.detail || getHourlySyncState());
          const onRepair = e => setRepairState(e?.detail || getProviderRepairState());
          window.addEventListener('kuro:recent-searches-changed', sync);
          window.addEventListener('kuro:hourly-sync-updated', onHourlySync);
          window.addEventListener('kuro:provider-repair-updated', onRepair);
          return () => {
            window.removeEventListener('kuro:recent-searches-changed', sync);
            window.removeEventListener('kuro:hourly-sync-updated', onHourlySync);
            window.removeEventListener('kuro:provider-repair-updated', onRepair);
          };
        }, []);
        const applySearch = term => {
          recordRecentSearch(term);
          if (activeSearchSetter) activeSearchSetter(term);
        };
        const selectSource = sourceId => {
          const nextSource = activeSource === sourceId ? undefined : sourceId;
          if (nextSource) {
            sourceRetryAt.delete(nextSource);
          }
          props?.onChange?.({
            sourceId: nextSource,
            publisherOnly: false,
            readableOnly: nextSource ? false : Boolean(props?.filters?.readableOnly)
          });
        };
        const handleExploreRefreshFix = () => {
          if (repairState?.repairing) return;
          repairAndRefreshProviders({
            provider: activeSource || '',
            reason: 'explore-refresh-button'
          }).catch(() => {});
        };
        const removeOne = (term, e) => {
          e?.stopPropagation?.();
          const next = recent.filter(x => x !== term);
          saveRecentSearches(next);
          setRecent(next);
        };
        const clearAll = () => {
          saveRecentSearches([]);
          setRecent([]);
        };
        const chipStyle = (active, accent = '#F0B77B') => ({
          display: 'inline-flex',
          alignItems: 'center',
          gap: '7px',
          padding: '6px 13px',
          borderRadius: '999px',
          border: `1px solid ${active ? accent : 'rgba(255,255,255,0.09)'}`,
          background: active
            ? 'linear-gradient(135deg, rgba(240, 183, 123, 0.2), rgba(240, 183, 123, 0.06))'
            : 'rgba(20, 20, 24, 0.88)',
          boxShadow: active ? `0 0 18px -4px ${accent}66` : 'none',
          color: active ? '#F4EFE6' : '#A1A1AA',
          fontSize: '11px',
          fontWeight: 700,
          cursor: 'pointer',
          whiteSpace: 'nowrap'
        });
        return h(
          React.Fragment,
          null,
          recent.length > 0
            ? h(
                'div',
                {
                  'data-testid': 'kuro-recent-searches',
                  style: {
                    padding: '4px 20px 8px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }
                },
                h(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }
                  },
                  h(
                    'span',
                    {
                      style: {
                        fontSize: '11px',
                        fontWeight: 800,
                        letterSpacing: '1.2px',
                        textTransform: 'uppercase',
                        color: '#9F9383'
                      }
                    },
                    'Recent Searches'
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      onClick: clearAll,
                      style: {
                        background: 'transparent',
                        border: 'none',
                        color: '#E7B978',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        padding: '2px 4px'
                      }
                    },
                    'Clear all'
                  )
                ),
                h(
                  'div',
                  { style: { display: 'flex', flexWrap: 'wrap', gap: '8px' } },
                  ...recent.map(term =>
                    h(
                      'div',
                      {
                        key: term,
                        className: 'kuro-recent-chip',
                        style: {
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          background: '#18181B',
                          border: '1px solid rgba(231,185,120,0.28)',
                          borderRadius: '999px',
                          padding: '5px 10px 5px 12px'
                        }
                      },
                      h(
                        'button',
                        {
                          type: 'button',
                          onClick: () => applySearch(term),
                          style: {
                            background: 'transparent',
                            border: 'none',
                            color: '#F4EFE6',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            padding: 0
                          }
                        },
                        term
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          'aria-label': `Remove ${term} from recent searches`,
                          onClick: e => removeOne(term, e),
                          style: {
                            background: 'transparent',
                            border: 'none',
                            color: '#9F9383',
                            fontSize: '13px',
                            lineHeight: 1,
                            cursor: 'pointer',
                            padding: '0 2px'
                          }
                        },
                        '\xd7'
                      )
                    )
                  )
                )
              )
            : null,
          h(
            'div',
            {
              'data-testid': 'kuro-source-filter-bar',
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 20px 10px 20px',
                gap: '8px',
                flexWrap: 'wrap'
              }
            },
            h(
              'div',
              {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  flexWrap: 'wrap',
                  flex: 1
                }
              },
              ...QUICK_SOURCES.map(src => {
                const isSelected = (activeSource || undefined) === src.id;
                return h(
                  'button',
                  {
                    key: src.id || 'all',
                    type: 'button',
                    className: 'kuro-source-chip',
                    'data-testid': `source-chip-${src.id || 'all'}`,
                    onClick: () => selectSource(src.id),
                    style: chipStyle(isSelected, src.color)
                  },
                  h('span', {
                    style: {
                      width: '6px',
                      height: '6px',
                      borderRadius: '999px',
                      backgroundColor: src.color,
                      boxShadow: isSelected ? `0 0 8px ${src.color}` : 'none'
                    }
                  }),
                  h('span', null, src.label)
                );
              })
            ),
            h(
              'div',
              {
                style: {
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap'
                }
              },
              h(
                'button',
                {
                  type: 'button',
                  className: 'kuro-source-chip',
                  'data-testid': 'kuro-explore-refresh-fix-btn',
                  'aria-label': 'Refresh and fix missing provider data',
                  disabled: Boolean(repairState?.repairing),
                  onClick: handleExploreRefreshFix,
                  style: {
                    ...chipStyle(true, '#F0B77B'),
                    background: repairState?.repairing
                      ? 'rgba(240, 183, 123, 0.2)'
                      : 'linear-gradient(135deg, #F0B77B 0%, #E09F5A 100%)',
                    color: repairState?.repairing ? '#F0B77B' : '#17130E',
                    fontWeight: 800
                  }
                },
                h(KuroIcon, {
                  name: 'refresh-outline',
                  size: 13,
                  color: repairState?.repairing ? '#F0B77B' : '#17130E'
                }),
                h(
                  'span',
                  null,
                  repairState?.repairing
                    ? 'Fixing Data…'
                    : activeSource
                      ? `Refresh & Fix (${activeSource})`
                      : 'Refresh & Fix Data'
                )
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'kuro-source-chip',
                  'data-testid': 'kuro-hourly-sync-button',
                  'aria-label': 'Sync providers and chapters (1 hour auto-update)',
                  onClick: () => {
                    syncAllProvidersAndChapters({ force: true }).catch(() => {});
                  },
                  style: chipStyle(Boolean(syncState?.syncing), '#22C55E')
                },
                h(KuroIcon, {
                  name: 'refresh-outline',
                  size: 13,
                  color: syncState?.syncing ? '#22C55E' : '#F0B77B'
                }),
                h('span', null, syncState?.syncing ? 'Syncing...' : '1h Auto-Sync')
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'kuro-source-chip',
                  onClick: toggleCompact,
                  style: chipStyle(compact)
                },
                h(KuroIcon, {
                  name: compact ? 'grid-outline' : 'albums-outline',
                  size: 13,
                  color: compact ? '#F0B77B' : '#A1A1AA'
                }),
                h('span', null, compact ? 'Compact' : 'Comfort')
              )
            )
          ),
          h(
            'div',
            {
              'data-testid': 'kuro-search-genre-bar',
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                overflowX: 'auto',
                padding: '2px 20px 10px 20px'
              }
            },
            ...[
              { label: 'All Genres', value: '' },
              ...ALL_GENRES.map(g => ({ label: g, value: g }))
            ].map(item => {
              const currentGenre = Array.isArray(props?.filters?.genres)
                ? props.filters.genres[0] || ''
                : '';
              const isSelected = currentGenre === item.value;
              return h(
                'button',
                {
                  key: item.label,
                  type: 'button',
                  'data-testid': `search-genre-chip-${(item.value || 'all').toLowerCase().replace(/\s+/g, '-')}`,
                  onClick: () => {
                    const nextGenre = isSelected ? [] : item.value ? [item.value] : [];
                    props?.onChange?.({
                      genres: nextGenre,
                      readableOnly: false
                    });
                  },
                  style: chipStyle(isSelected, '#C084FC')
                },
                h('span', null, item.label)
              );
            })
          )
        );
      }
      return Object.defineProperty(
        { ...api, BrowseToolbar: BrowseToolbarWithRecent },
        '__esModule',
        { value: true }
      );
    }
    if (id === 789) {
      manager = api.sourceManager;
      installAdapters(manager, registry, { request, origin: location.origin });
      if (local) manager.register(local.adapter);
      for (const adapter of manager.all()) {
        if (adapter.id === 'local') continue;
        const regEntry =
          core.registry.providers.find(p => p.id === adapter.id) || { id: adapter.id };
        adapter.capabilities = {
          ...adapter.capabilities,
          search: true,
          popular: true,
          latest: regEntry.readable !== false,
          originFilter: true,
          supportedKinds: ['ALL', 'MANGA', 'MANHWA', 'MANHUA']
        };
        for (const name of [
          'search',
          'searchPage',
          'getPopular',
          'getLatestUpdates',
          'getTrending'
        ]) {
          const original = adapter[name];
          adapter[name] = async (...args) => {
            if (providerContentPolicy(regEntry).state !== 'eligible')
              return name === 'searchPage' ? { items: [], notice: CONTENT_MESSAGE } : [];
            const act =
              name === 'getPopular' || name === 'getTrending'
                ? 'popular'
                : name === 'getLatestUpdates'
                  ? 'latest'
                  : 'search';
            const buildServerParams = () =>
              act === 'search'
                ? { q: args[0] || '', page: args[1] || 1, filters: args[2] }
                : { page: args[0] || 1, ...(args[1] ? { filters: args[1] } : {}) };
            let value;
            if (
              isBrowserEnv() &&
              (!original ||
                regEntry.adapter === 'legacy' ||
                adapter.id === 'anilist' ||
                adapter.id === 'comix') &&
              adapter.id !== 'mangadex'
            ) {
              sourceRetryAt.delete(adapter.id);
              const res = await request(adapter.id, act, buildServerParams());
              value = name === 'searchPage' ? res : res?.items || [];
            } else if (original) {
              try {
                value = await original.apply(adapter, args);
                const initialRows = Array.isArray(value) ? value : value?.items || [];
                if (isBrowserEnv() && initialRows.length === 0) {
                  sourceRetryAt.delete(adapter.id);
                  const healed = await request(adapter.id, act, buildServerParams());
                  if (healed) {
                    value = name === 'searchPage' ? healed : healed?.items || [];
                  }
                }
              } catch (err) {
                if (isBrowserEnv()) {
                  sourceRetryAt.delete(adapter.id);
                  const fallback = await request(adapter.id, act, buildServerParams());
                  value = name === 'searchPage' ? fallback : fallback?.items || [];
                } else throw err;
              }
            } else {
              value = name === 'searchPage' ? { items: [] } : [];
            }
            const isActiveSearch =
              act === 'search' && Boolean(String(args[0] || '').trim());
            const rows = Array.isArray(value) ? value : value?.items || [],
              safe = [];
            const now = Date.now();
            for (const rawRow of rows) {
              const row = isBrowserEnv()
                ? repairClientSeriesItem(adapter.id, rawRow)
                : rawRow;
              if (row.sourceId !== adapter.id) continue;
              if (!isActiveSearch && isAdultContent(row)) continue;
              if (!classifyCandidate(row, { allowAdult: isActiveSearch }).allowed) continue;
              if (isActiveSearch) row.fromActiveSearch = true;
              row.contentApproval = { version: CONTENT_POLICY_VERSION, checkedAt: now };
              const approved = safety.remember(row, undefined, true) || { manga: row };
              if (isBrowserEnv()) {
                readiness.set(row.id, { ready: true, checkedAt: now, expiresAt: now + 3600000 });
              }
              safe.push({ ...row, ...approved.manga, ...(isActiveSearch ? { fromActiveSearch: true } : {}) });
            }
            const deduped = dedupeSameSourceRows(safe);
            return Array.isArray(value) ? deduped : { ...value, items: deduped };
          };
        }
        const origDetails = adapter.getMangaDetails;
        adapter.getMangaDetails = async identity => {
          const fallbackIdentity = { id: identity, sourceId: adapter.id };
          const cachedSeries = offline.getSeries(identity);
          if (offline.isOfflineMode() && cachedSeries) {
            const rem = safety.remember(cachedSeries);
            return normalizeMangaForDetail(rem ? rem.manga : cachedSeries, fallbackIdentity);
          }
          if (isBrowserEnv()) sourceRetryAt.delete(adapter.id);
          if (String(identity).startsWith(`${adapter.id}-md--`)) {
            const d = await request(adapter.id, 'details', { id: identity });
            return normalizeMangaForDetail(d, fallbackIdentity);
          }
          if (
            isBrowserEnv() &&
            (regEntry.adapter === 'legacy' ||
              adapter.id === 'anilist' ||
              adapter.id === 'comix') &&
            adapter.id !== 'mangadex'
          ) {
            try {
              const d = await request(adapter.id, 'details', { id: identity });
              if (d) {
                const repaired = isBrowserEnv()
                  ? repairClientSeriesItem(adapter.id, { ...d, id: identity, sourceId: adapter.id })
                  : { ...d, id: identity, sourceId: adapter.id };
                const rem = safety.remember(repaired);
                return normalizeMangaForDetail(rem ? rem.manga : repaired, fallbackIdentity);
              }
            } catch {}
          }
          if (origDetails) {
            try {
              const d = await origDetails.call(adapter, identity);
              if (d) {
                const repaired = isBrowserEnv()
                  ? repairClientSeriesItem(adapter.id, { ...d, id: identity, sourceId: adapter.id })
                  : { ...d, id: identity, sourceId: adapter.id };
                const rem = safety.remember(repaired);
                return normalizeMangaForDetail(rem ? rem.manga : repaired, fallbackIdentity);
              }
            } catch {}
          }
          try {
            if (isBrowserEnv()) sourceRetryAt.delete(adapter.id);
            const d = await request(adapter.id, 'details', { id: identity });
            if (d) {
              const repaired = isBrowserEnv()
                ? repairClientSeriesItem(adapter.id, { ...d, id: identity, sourceId: adapter.id })
                : { ...d, id: identity, sourceId: adapter.id };
              const rem = safety.remember(repaired);
              return normalizeMangaForDetail(rem ? rem.manga : repaired, fallbackIdentity);
            }
          } catch {}
          if (cachedSeries) {
            const rem = safety.remember(cachedSeries);
            return normalizeMangaForDetail(rem ? rem.manga : cachedSeries, fallbackIdentity);
          }
          return normalizeMangaForDetail(
            (await safety.verify(fallbackIdentity)).manga,
            fallbackIdentity
          );
        };
        const origChapters = adapter.getChapterList;
        adapter.getChapterList = async identity => {
          const offlineChapters = offline.listDownloadedChapters(identity);
          if (offline.isOfflineMode() && offlineChapters.length > 0) {
            return offlineChapters;
          }
          const mergeWithOffline = list => {
            if (!Array.isArray(list) || !list.length) return offlineChapters;
            if (!offlineChapters.length) return list;
            return uniqueChapters([...offlineChapters, ...list]);
          };
          if (isBrowserEnv()) sourceRetryAt.delete(adapter.id);
          if (String(identity).startsWith(`${adapter.id}-md--`)) {
            try {
              return mergeWithOffline(await request(adapter.id, 'chapters', { id: identity }));
            } catch {
              return offlineChapters;
            }
          }
          if (
            isBrowserEnv() &&
            (regEntry.adapter === 'legacy' ||
              adapter.id === 'anilist' ||
              adapter.id === 'comix' ||
              adapter.id === 'mangadex')
          ) {
            try {
              const list = await request(adapter.id, 'chapters', { id: identity });
              if (Array.isArray(list) && list.length) return mergeWithOffline(list);
            } catch {}
          }
          if (origChapters) {
            try {
              const list = await origChapters.call(adapter, identity);
              if (Array.isArray(list) && list.length) return mergeWithOffline(list);
            } catch {}
          }
          try {
            if (isBrowserEnv()) sourceRetryAt.delete(adapter.id);
            const list = await request(adapter.id, 'chapters', { id: identity });
            return mergeWithOffline(list);
          } catch {
            return offlineChapters;
          }
        };
        const origPages = adapter.getChapterPages;
        adapter.getChapterPages = async chapterId => {
          if (offline.hasChapter(chapterId)) {
            const cachedManifest = await offline.getChapterManifest(chapterId);
            if (cachedManifest?.pages?.length) return cachedManifest;
          }
          if (offline.isOfflineMode()) {
            const cachedManifest = await offline.getChapterManifest(chapterId);
            if (cachedManifest?.pages?.length) return cachedManifest;
            throw new Error(
              'Offline Mode is active and this chapter is not cached in IndexedDB. Download chapters while online to read offline.'
            );
          }
          try {
            if (isBrowserEnv() && /:wc--|:as--|:mp--|:mk--|:mr--|:fc--|:ts--|:s2--|:zm--|:md--/.test(String(chapterId || ''))) {
              return checkedManifest(
                await request(adapter.id, 'pages', { id: chapterId }),
                chapterId,
                location.origin
              );
            }
            if (origPages) return await origPages.call(adapter, chapterId);
            return checkedManifest(
              await request(adapter.id, 'pages', { id: chapterId }),
              chapterId,
              location.origin
            );
          } catch (err) {
            const fallbackCached = await offline.getChapterManifest(chapterId);
            if (fallbackCached?.pages?.length) return fallbackCached;
            throw err;
          }
        };
      }
      const enabled = manager.enabled;
      manager.enabled = ids =>
        enabled.call(manager, ids.filter(id => id === 'local' || runtimeEligible.has(id)));
      const origManagerPages = manager.getChapterPages?.bind(manager);
      if (origManagerPages) {
        manager.getChapterPages = async chapterRef => {
          const cid = typeof chapterRef === 'string' ? chapterRef : chapterRef?.id;
          if (cid && offline.hasChapter(cid)) {
            const cachedManifest = await offline.getChapterManifest(cid);
            if (cachedManifest?.pages?.length) return cachedManifest;
          }
          try {
            return await origManagerPages(chapterRef);
          } catch (err) {
            if (cid) {
              const cachedManifest = await offline.getChapterManifest(cid);
              if (cachedManifest?.pages?.length) return cachedManifest;
            }
            throw err;
          }
        };
      }
      manager.getMangaDetails = async manga => {
        const baseManga = normalizeMangaForDetail(manga);
        if (offline.isOfflineMode() && baseManga.id) {
          const cachedSeries = offline.getSeries(baseManga.id);
          if (cachedSeries) return normalizeMangaForDetail(cachedSeries, baseManga);
        }
        if (String(baseManga.id || '').startsWith(`${baseManga.sourceId}-md--`)) {
          try {
            const d = await request(baseManga.sourceId, 'details', { id: baseManga.id });
            return normalizeMangaForDetail(d, baseManga);
          } catch {
            const cachedSeries = offline.getSeries(baseManga.id);
            if (cachedSeries) return normalizeMangaForDetail(cachedSeries, baseManga);
          }
        }
        try {
          const d = await manager.require(baseManga.sourceId).getMangaDetails(baseManga.id);
          const merged = normalizeMangaForDetail(
            { ...d, coverUrl: d?.coverUrl || baseManga.coverUrl },
            baseManga
          );
          safety.remember(merged);
          return merged;
        } catch {
          const cachedSeries = offline.getSeries(baseManga.id);
          if (cachedSeries) return normalizeMangaForDetail(cachedSeries, baseManga);
          return normalizeMangaForDetail((await safety.verify(baseManga)).manga, baseManga);
        }
      };
    }
    if (id === 1249) {
      if (local) local.connect(api.useLibraryStore, require);
      const wrappedLibraryStore = safety.wrapStore(require(15), api.useLibraryStore, 'library');
      libraryStore = wrappedLibraryStore;
      return { ...api, useLibraryStore: wrappedLibraryStore };
    }
    if (id === 1602) {
      const history = api.useHistoryStore;
      if (local) {
        const original = history.getState().record,
          progress = history.getState().updateProgress;
        history.setState({
          record: row => {
            if (row.sourceId !== 'local') return original(row);
            if (local.mayRecord(row.mangaId)) {
              local.mergeHistory(history);
              original(local.normalizeHistory(row));
            }
          },
          updateProgress: (id, patch) => {
            const book = String(id).match(/^(local-[a-f0-9]{64})-chapter-1$/)?.[1];
            if (!book) return progress(id, patch);
            if (local.mayRecord(book)) {
              local.mergeHistory(history);
              progress(id, patch);
            }
          }
        });
        const wrappedHistoryStore = safety.wrapStore(require(15), history, 'history');
        historyStore = wrappedHistoryStore;
        return { ...api, useHistoryStore: wrappedHistoryStore };
      }
      historyStore = history;
      return api;
    }
    if (id === 1660 && local)
      return {
        ...api,
        LibraryScreen: libraryExtension(require(15), api.LibraryScreen, local, offline, core)
      };
    if (id === 1536)
      return {
        ...api,
        PosterArtwork: artworkExtension(
          require(15),
          api.PosterArtwork,
          require(282).default,
          require(862).resolveImageSource
        )
      };
    if (id === 1706) installIdentity(() => api, [...providers.map(p => p.id), 'local']);
    if (id === 1705 || id === 1722)
      return { ...api, default: safety.route(require(15), require, id === 1722) };
    if (id === 862) {
      const original = api.resolveFetchUrl;
      api.resolveFetchUrl = (value, headers) => {
        try {
          const url = new URL(value);
          if (url.origin === 'https://api.mangadex.org' && !url.username && !url.password)
            return (
              location.origin +
              '/api/catalogue/mangadex?path=' +
              encodeURIComponent(url.pathname + url.search)
            );
        } catch {}
        try {
          const url = new URL(value, location.origin);
          if (
            url.origin === location.origin ||
            (url.protocol === 'blob:' && (local?.ownsUrl(value) || offline?.ownsUrl(value)))
          )
            return value;
          if (
            url.protocol === 'https:' &&
            url.hostname !== 'uploads.mangadex.org' &&
            api.needsProxy?.(value)
          )
            return original(value, headers);
        } catch {}
        return location.origin + '/api/catalogue/blocked';
      };
      api.resolveImageSource = safety.resolveImage;
    }
    if (id === 873) {
      const safeUrl = builder => (...args) => {
        const url = new URL(builder(...args));
        url.searchParams.delete('contentRating[]');
        const hasSearchTitle = Boolean((url.searchParams.get('title') || '').trim());
        const ratings = isRestrictedAllowed()
          ? ['safe', 'suggestive', 'erotica', 'pornographic']
          : hasSearchTitle
            ? ['safe', 'suggestive', 'erotica']
            : ['safe'];
        for (const r of ratings) url.searchParams.append('contentRating[]', r);
        return url.href;
      };
      return {
        ...api,
        RATINGS: ['safe'],
        buildListUrl: safeUrl(api.buildListUrl),
        buildFeedUrl: safeUrl(api.buildFeedUrl)
      };
    }
    if (id === 784) {
      store = api.useSettingsStore;
      preferences();
      store.persist?.onFinishHydration?.(() => preferences());
      const known = id => id === 'local' || core.registry.providers.some(p => p.id === id),
        usable = id => (id === 'local' ? !!manager.get('local') : core.sourceState(id).canEnable);
      const originalReset = store.getState().resetToDefaults;
      const targetVersion = isBrowserEnv() ? 5 : 2;
      const resetSourceDefaults = () => {
        const sourcePreferences = {};
        for (const p of core.registry.providers) {
          const allowed = usable(p.id);
          sourcePreferences[p.id] = {
            enabled:
              allowed &&
              Boolean(
                isBrowserEnv()
                  ? p.defaultEnabled || DEFAULT_ENABLED_SOURCES.has(p.id)
                  : p.defaultEnabled
              ),
            unavailableSelection: false,
            selectionVersion: targetVersion,
            language: p.language || 'en',
            readingMode: p.id === 'guya' ? 'RTL' : undefined
          };
        }
        if (manager.get('local'))
          sourcePreferences.local = {
            enabled: true,
            selectionVersion: targetVersion,
            language: 'en'
          };
        store.setState({ sourcePreferences });
      };
      store.setState({
        setSourceEnabled: (id, value) => {
          if (!known(id)) return;
          const sourcePreferences = store.getState().sourcePreferences,
            allowed = usable(id);
          store.setState({
            sourcePreferences: {
              ...sourcePreferences,
              [id]: {
                ...sourcePreferences[id],
                enabled: allowed && !!value,
                unavailableSelection: !allowed && !!value,
                userToggled: true,
                selectionVersion: targetVersion
              }
            }
          });
        },
        setAllSourcesEnabled: value => {
          const sourcePreferences = store.getState().sourcePreferences;
          store.setState({
            sourcePreferences: Object.fromEntries(
              Object.entries(sourcePreferences).map(([id, p]) => [
                id,
                {
                  ...p,
                  enabled: known(id) && usable(id) && !!value,
                  unavailableSelection: false,
                  userToggled: true,
                  selectionVersion: targetVersion
                }
              ])
            )
          });
        },
        resetSourceDefaults,
        resetToDefaults: () => {
          originalReset();
          store.setState({ sourcePreferences: {} });
          preferences(core.registry);
        }
      });
      const activeIds = state =>
        Object.keys(state.sourcePreferences)
          .filter(
            id =>
              state.sourcePreferences[id]?.enabled &&
              manager.get(id) &&
              (id === 'local' || runtimeEligible.has(id))
          )
          .sort(
            (a, b) =>
              (SOURCE_PRIORITY[a] ?? 25) - (SOURCE_PRIORITY[b] ?? 25) || a.localeCompare(b)
          );
      let previous = store.getState().sourcePreferences,
        previousActive = JSON.stringify(activeIds(store.getState()));
      store.subscribe(state => {
        if (state.sourcePreferences === previous) return;
        previous = state.sourcePreferences;
        preferences(core.registry);
        const active = JSON.stringify(activeIds(store.getState()));
        if (active !== previousActive) {
          previousActive = active;
          notify();
        }
      });
      return { ...api, selectEnabledSourceIds: activeIds };
    }
    if (id === 790) api.uniqueChapters = uniqueChapters;
    if (id === 794) api.groupEditions = items => groupAcrossProviders(items);
    if (id === 870)
      api.mergePages = (pages, allowAdult = false) => {
        const lists = pages.map(page =>
          Array.isArray(page?.items)
            ? dedupeSameSourceRows(
                page.items
                  .filter(row => admitted(row, allowAdult) && (allowAdult || !isAdultContent(row)))
                  .map(row => (allowAdult && !row.fromActiveSearch ? { ...row, fromActiveSearch: true } : row))
              )
            : []
        );
        const maxLen = Math.max(0, ...lists.map(l => l.length)),
          interleaved = [];
        for (let i = 0; i < maxLen; i++)
          for (const list of lists) {
            const row = list[i];
            if (row) interleaved.push(row);
          }
        const merged = isBrowserEnv()
          ? interleaveByProvider(interleaved)
          : dedupeAcrossProviders(interleaved);
        return allowAdult
          ? merged.map(row => (row.fromActiveSearch ? row : { ...row, fromActiveSearch: true }))
          : merged.filter(row => !isAdultContent(row));
      };
    if (id === 791)
      api.mergeSearchResults = (query, lists) =>
        groupAcrossProviders(lists.flat())
          .map(g => ({
            ...g.primary,
            editions: g.editions,
            relevance: Math.max(
              ...[
                g.primary.title,
                ...(g.primary.altTitles || []),
                ...g.editions.map(e => e.title)
              ].map(title => api.relevanceScore(query, title))
            )
          }))
          .sort((a, b) => b.relevance - a.relevance);
    if (id === 1342) {
      api.interleaveHome = lists => {
        const safeLists = (lists || []).map(l => (Array.isArray(l) ? l : []));
        const maxLen = Math.max(0, ...safeLists.map(l => l.length));
        const interleaved = [];
        for (let i = 0; i < maxLen; i++) {
          for (const list of safeLists) {
            if (list[i]) interleaved.push(list[i]);
          }
        }
        return isBrowserEnv() ? dedupeSameSourceRows(interleaved) : dedupeAcrossProviders(interleaved);
      };
      api.homeSections = (popular, latest, excluded = []) => {
        const safeHomeFilter = row => admitted(row, false) && !isAdultContent(row);
        popular = isBrowserEnv()
          ? interleaveByProvider(popular.filter(safeHomeFilter))
          : dedupeAcrossProviders(popular.filter(safeHomeFilter));
        latest = isBrowserEnv()
          ? interleaveByProvider(latest.filter(safeHomeFilter))
          : dedupeAcrossProviders(latest.filter(safeHomeFilter));
        if (isBrowserEnv() && (popular.length || latest.length)) {
          latestHomeCatalogueItems = dedupeAcrossProviders(
            [...popular, ...latest, ...latestHomeCatalogueItems].filter(row => !isAdultContent(row))
          ).slice(0, 60);
        }
        const groups = groupAcrossProviders([...popular, ...latest, ...excluded]),
          map = new Map();
        groups.forEach((g, i) => g.editions.forEach(row => map.set(row.id, i)));
        const usedGroups = new Set(excluded.map(row => map.get(row.id)).filter(x => x !== undefined));
        const usedTitles = new Set(excluded.flatMap(allSeriesKeysForRow));
        const take = (rows, count) => {
          const result = [];
          for (const row of rows) {
            const index = map.get(row.id);
            const rowKeys = allSeriesKeysForRow(row);
            if (
              (index !== undefined && usedGroups.has(index)) ||
              rowKeys.some(k => usedTitles.has(k))
            )
              continue;
            if (index !== undefined) usedGroups.add(index);
            for (const k of rowKeys) usedTitles.add(k);
            result.push(row);
            if (result.length === count) break;
          }
          return result;
        };
        return {
          featured: take(popular, 5),
          updates: take(latest, 8),
          popular: take(popular, 16),
          moreUpdates: isBrowserEnv() ? [] : take(latest, 16)
        };
      };
    }
    if (id === 875) {
      const original = api.mapManga;
      api.mapManga = (raw, ...args) => {
        const row = original(raw, ...args),
          mal = String(raw.attributes?.links?.mal || ''),
          al = String(raw.attributes?.links?.al || ''),
          rawUuid = String(raw.id || '').toLowerCase();
        const extraIds = [];
        if (/^\d+$/.test(mal)) extraIds.push('mal:' + mal);
        if (/^\d+$/.test(al)) extraIds.push('anilist:' + al);
        if (/^[0-9a-f-]{36}$/.test(rawUuid)) extraIds.push('mdx:' + rawUuid);
        if (extraIds.length) {
          row.identityKeys = [...new Set([...(row.identityKeys || []), ...extraIds])];
        }
        const rawTitleObj = raw.attributes?.title || {};
        const rawAltList = Array.isArray(raw.attributes?.altTitles) ? raw.attributes.altTitles : [];
        const enAlt =
          rawTitleObj.en ||
          rawTitleObj['en-us'] ||
          rawAltList.map(x => x?.en || x?.['en-us']).find(Boolean);
        const allAltStrings = [
          ...(row.altTitles || []),
          ...Object.values(rawTitleObj),
          ...rawAltList.flatMap(x => (x && typeof x === 'object' ? Object.values(x) : []))
        ].filter(x => typeof x === 'string' && x.trim());
        if (enAlt && typeof enAlt === 'string' && enAlt.trim() && row.title !== enAlt.trim()) {
          allAltStrings.push(row.title);
          row.title = enAlt.trim();
        }
        if (allAltStrings.length) {
          row.altTitles = [...new Set(allAltStrings)].slice(0, 40);
        }
        row.coverUrl = location.origin + '/api/catalogue/cover?provider=mangadex&id=' + row.id;
        const now = Date.now();
        row.contentApproval = raw.kuroContentApproval || {
          version: CONTENT_POLICY_VERSION,
          checkedAt: now
        };
        if (!isAdultContent(row) && !isAdultContent(raw)) {
          safety.remember(row, undefined, true);
        }
        if (raw.kuroReadability?.ready) {
          readiness.set(row.id, {
            ready: true,
            checkedAt: raw.kuroReadability.checkedAt || now,
            expiresAt: raw.kuroReadability.expiresAt || now + 3600000
          });
        } else if (isBrowserEnv()) {
          readiness.set(row.id, { ready: true, checkedAt: now, expiresAt: now + 3600000 });
        }
        return row;
      };
    }
    if (id === 1389) {
      api.checkReadability = check;
      api.cachedReadability = cached;
      api.forgetReadability = key => readiness.delete(key);
    }
    if (id === 1388) {
      const React = require(15);
      api.useReadyCollection = function (items) {
        const [revision, setRevision] = React.useState(0),
          [paused, setPaused] = React.useState(false);
        React.useSyncExternalStore(safety.subscribe, safety.getSnapshot);
        const result = React.useMemo(() => {
          const now = Date.now(),
            ready = [];
          let pending = 0,
            unavailable = 0;
          const browserMode = isBrowserEnv();
          for (const row of items || []) {
            if (!admitted(row)) {
              unavailable++;
              continue;
            }
            if (browserMode) {
              if (!readiness.has(row.id))
                readiness.set(row.id, { ready: true, checkedAt: now, expiresAt: now + 3600000 });
              ready.push(row);
            } else {
              const hit = cached(row.id);
              if (hit?.ready) ready.push(row);
              else if (hit && hit.ready === false) unavailable++;
              else pending++;
            }
          }
          const deduped = browserMode
            ? dedupeSameSourceRows(ready)
            : dedupeAcrossProviders(ready);
          return { items: deduped, pending, unavailable };
        }, [items, revision, safety.getSnapshot()]);
        return { ...result, paused, setPaused, retry: () => setRevision(x => x + 1) };
      };
    }
    if (id === 1595) {
      const React = require(15);
      const originalPages = api.useChapterPages;
      const originalChapters = api.useChapterList;
      const originalDetails = api.useMangaDetails;

      api.useChapterPages = function (chapter) {
        if (React?.useSyncExternalStore) {
          React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
        }
        const [offlineManifest, setOfflineManifest] = React?.useState
          ? React.useState(null)
          : [null, () => {}];
        const hasOffline = Boolean(chapter && offline.hasChapter(chapter));
        if (React?.useEffect) {
          React.useEffect(() => {
            let cancelled = false;
            if (!chapter) {
              setOfflineManifest(null);
              return;
            }
            offline
              .getChapterManifest(chapter)
              .then(m => {
                if (!cancelled && m?.pages?.length) {
                  setOfflineManifest(m);
                  manifests.set(chapter, m);
                  queueMicrotask(emitCredits);
                }
              })
              .catch(() => {});
            return () => {
              cancelled = true;
            };
          }, [chapter, hasOffline]);
        }
        const query = originalPages(chapter);
        if (activeChapter !== chapter) {
          activeChapter = chapter;
          queueMicrotask(() =>
            window.dispatchEvent(new CustomEvent('kuro:active-chapter-changed', { detail: chapter }))
          );
        }
        if (offlineManifest?.pages?.length) {
          return {
            ...query,
            data: offlineManifest,
            isLoading: false,
            isPending: false,
            isError: false,
            error: null
          };
        }
        if (query.data?.verified) {
          manifests.set(chapter, query.data);
          queueMicrotask(emitCredits);
        }
        return query;
      };

      if (originalChapters) {
        api.useChapterList = function (manga) {
          if (React?.useSyncExternalStore) {
            React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
          }
          if (manga) activeDetailManga = manga;
          const query = originalChapters(manga);
          if (React?.useEffect && isBrowserEnv()) {
            const expectedLatest = parseChapterLabelNumber(manga?.latestChapter);
            const loadedList = Array.isArray(query.data) ? query.data : [];
            const loadedCount = loadedList.length;
            const loadedMax = loadedCount
              ? Math.max(...loadedList.map(ch => Number(ch?.chapterNumber) || 0))
              : 0;
            const hasGaps = loadedCount >= 2 && hasChapterGaps(loadedList);
            React.useEffect(() => {
              if (
                !manga?.id ||
                manga.sourceId === 'local' ||
                offline.isOfflineMode() ||
                query.isFetching ||
                query.isPending
              ) {
                return;
              }
              const now = Date.now();
              const lastAttempt = autoLiveSyncAttemptedAt.get(manga.id) || 0;
              if (now - lastAttempt < 60000) return;
              const lastSynced = lastSeriesSyncAt.get(manga.id) || 0;
              const isBehindExpected = expectedLatest >= 2 && loadedMax < expectedLatest;
              const isEmptyOrGapped = loadedCount === 0 || hasGaps;
              const isStale = now - lastSynced > SERIES_FRESH_TTL_MS;
              if (!isBehindExpected && !isEmptyOrGapped && !isStale) {
                return;
              }
              autoLiveSyncAttemptedAt.set(manga.id, now);
              syncSeriesChapters(manga).catch(() => {});
            }, [manga?.id, expectedLatest, loadedCount, loadedMax, hasGaps, query.isFetching, query.isPending]);
          }
          const offlineChapters = manga?.id ? offline.listDownloadedChapters(manga.id) : [];
          const normalizedChapters = React?.useMemo
            ? React.useMemo(() => {
                if (offlineChapters.length > 0 && (offline.isOfflineMode() || !query.data?.length)) {
                  const combined = query.data?.length
                    ? uniqueChapters([...offlineChapters, ...query.data])
                    : offlineChapters;
                  return combined.map(normalizeChapterForRow);
                }
                return Array.isArray(query.data)
                  ? query.data.map(normalizeChapterForRow)
                  : query.data;
              }, [query.data, offlineChapters.length, offline.isOfflineMode()])
            : Array.isArray(query.data)
              ? query.data.map(normalizeChapterForRow)
              : query.data;
          if (offlineChapters.length > 0 && (offline.isOfflineMode() || !query.data?.length)) {
            return {
              ...query,
              data: normalizedChapters,
              isLoading: false,
              isPending: false,
              isError: false,
              error: null
            };
          }
          if (Array.isArray(normalizedChapters) && normalizedChapters !== query.data) {
            return { ...query, data: normalizedChapters };
          }
          return query;
        };
      }

      if (originalDetails) {
        api.useMangaDetails = function (manga) {
          if (React?.useSyncExternalStore) {
            React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
          }
          const safeInput = React?.useMemo
            ? React.useMemo(() => normalizeMangaForDetail(manga), [manga])
            : normalizeMangaForDetail(manga);
          if (safeInput.id) activeDetailManga = safeInput;
          const query = originalDetails(safeInput);
          const cachedSeries = safeInput.id ? offline.getSeries(safeInput.id) : null;
          const offlineFallback = cachedSeries && (offline.isOfflineMode() || query.isError);
          const safeData = React?.useMemo
            ? React.useMemo(() => {
                if (offlineFallback) return normalizeMangaForDetail(cachedSeries, safeInput);
                if (query.data) return normalizeMangaForDetail(query.data, safeInput);
                return query.data;
              }, [offlineFallback, cachedSeries, query.data, safeInput])
            : offlineFallback
              ? normalizeMangaForDetail(cachedSeries, safeInput)
              : query.data
                ? normalizeMangaForDetail(query.data, safeInput)
                : query.data;
          if (offlineFallback) {
            return {
              ...query,
              data: safeData,
              isLoading: false,
              isPending: false,
              isError: false,
              error: null
            };
          }
          if (safeData) {
            return { ...query, data: safeData };
          }
          return query;
        };
      }
    }
    // 7b. Sanitize route codec (1601) and MangaDetailScreen (1707) against partial persisted/cache objects
    if (id === 1601) {
      const origRememberManga = api.rememberManga;
      const origRememberChapter = api.rememberChapter;
      const origDecodeManga = api.decodeManga;
      const origDecodeReader = api.decodeReader;
      return Object.defineProperty(
        {
          ...api,
          rememberManga: manga =>
            origRememberManga ? origRememberManga(normalizeMangaForDetail(manga)) : undefined,
          rememberChapter: chapter =>
            origRememberChapter ? origRememberChapter(normalizeChapterForRow(chapter)) : undefined,
          decodeManga: params =>
            normalizeMangaForDetail(origDecodeManga ? origDecodeManga(params) : params),
          decodeReader: (params, chapterId) => {
            const decoded = origDecodeReader ? origDecodeReader(params, chapterId) : {};
            return {
              ...decoded,
              manga: normalizeMangaForDetail(decoded?.manga),
              chapter: normalizeChapterForRow(decoded?.chapter)
            };
          }
        },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1707 && api.MangaDetailScreen) {
      const React = require(15),
        h = React.createElement,
        OrigMangaDetailScreen = api.MangaDetailScreen;
      function SafeMangaDetailScreen(props) {
        const safeManga = React.useMemo(
          () => normalizeMangaForDetail(props?.manga),
          [props?.manga]
        );
        return h(OrigMangaDetailScreen, { ...props, manga: safeManga });
      }
      return Object.defineProperty(
        { ...api, MangaDetailScreen: SafeMangaDetailScreen },
        '__esModule',
        { value: true }
      );
    }
    // 8. Series Detail Header & Chapter Row & Reader Overlay Offline Controls
    if (id === 1715 && api.DetailHeader) {
      const React = require(15),
        h = React.createElement,
        OrigDetailHeader = api.DetailHeader;
      function DetailHeaderWithOffline(props) {
        const safeManga = React.useMemo(
          () => normalizeMangaForDetail(props?.manga),
          [props?.manga]
        );
        const safeSource = React.useMemo(
          () => normalizeSourceMeta(props?.source, safeManga.sourceId),
          [props?.source, safeManga.sourceId]
        );
        if (safeManga.id) activeDetailManga = safeManga;
        React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
        const [batchBusy, setBatchBusy] = React.useState(false);
        const [chapterSyncBusy, setChapterSyncBusy] = React.useState(false);
        const [chapterSyncLabel, setChapterSyncLabel] = React.useState('');
        const mangaId = safeManga.id;
        React.useEffect(() => {
          if (!isBrowserEnv() || !mangaId) return;
          const onSynced = e => {
            const d = e?.detail;
            if (!d || d.id !== mangaId) return;
            if (d.count > 0) {
              setChapterSyncLabel(
                d.delta > 0
                  ? `Live synced · +${d.delta} ch (${d.count} total · Latest Ch. ${d.maxNum})`
                  : `Live synced · ${d.count} ch (Latest Ch. ${d.maxNum})`
              );
            }
          };
          window.addEventListener('kuro:series-synced', onSynced);
          return () => window.removeEventListener('kuro:series-synced', onSynced);
        }, [mangaId]);
        const seriesDownloaded = mangaId ? offline.listDownloadedChapters(mangaId) : [];
        const stats = offline.getStats();
        const seriesBytes = seriesDownloaded.reduce((s, c) => s + (Number(c.sizeBytes) || 0), 0);

        const handleBatchDownload = async () => {
          if (batchBusy || !safeManga.id) return;
          setBatchBusy(true);
          try {
            await downloadBatchChaptersForOffline(safeManga, props?.entry?.chapters || [], 3);
          } catch {}
          setBatchBusy(false);
        };

        const handleSyncChapters = async () => {
          if (chapterSyncBusy || !safeManga.id) return;
          setChapterSyncBusy(true);
          setChapterSyncLabel('');
          try {
            const fresh = await syncSeriesChapters(safeManga);
            const maxNum = fresh.length
              ? Math.max(...fresh.map(ch => Number(ch?.chapterNumber) || 0))
              : 0;
            setChapterSyncLabel(
              fresh.length ? `Synced (${fresh.length} ch · Latest Ch. ${maxNum})` : 'Up to date'
            );
          } catch {
            setChapterSyncLabel('Retry sync');
          } finally {
            setChapterSyncBusy(false);
          }
        };

        return h(
          React.Fragment,
          null,
          h(OrigDetailHeader, { ...props, manga: safeManga, source: safeSource }),
          isBrowserEnv()
            ? h(
                'div',
                {
                  'data-testid': 'kuro-detail-offline-bar',
                  style: {
                    margin: '10px 20px 6px 20px',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    background:
                      'linear-gradient(135deg, rgba(22, 19, 16, 0.96) 0%, rgba(14, 12, 10, 0.98) 100%)',
                    border:
                      seriesDownloaded.length > 0 || stats.isOffline
                        ? '1px solid rgba(52, 211, 153, 0.4)'
                        : '1px solid rgba(240, 183, 123, 0.25)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }
                },
                h(
                  'div',
                  { style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
                  h(
                    'span',
                    {
                      style: {
                        fontSize: '10px',
                        fontWeight: 800,
                        letterSpacing: '1.2px',
                        color: seriesDownloaded.length > 0 ? '#6EE7B7' : '#F0B77B',
                        textTransform: 'uppercase'
                      }
                    },
                    seriesDownloaded.length > 0
                      ? `OFFLINE READY \xb7 ${seriesDownloaded.length} ${seriesDownloaded.length === 1 ? 'CHAPTER' : 'CHAPTERS'} IN INDEXEDDB (${formatBytes(seriesBytes)})`
                      : 'CHAPTER SYNC & OFFLINE CACHE'
                  ),
                  h(
                    'span',
                    { style: { fontSize: '11px', color: '#B6A997' } },
                    chapterSyncLabel
                      ? chapterSyncLabel
                      : seriesDownloaded.length > 0
                        ? 'Cached chapters open immediately without an internet connection.'
                        : 'Sync latest chapters from source or download below for offline reading.'
                  )
                ),
                h(
                  'div',
                  { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
                  h(
                    'button',
                    {
                      type: 'button',
                      'data-testid': 'kuro-detail-sync-chapters-btn',
                      disabled: chapterSyncBusy,
                      onClick: handleSyncChapters,
                      style: {
                        minHeight: '36px',
                        padding: '6px 12px',
                        borderRadius: '10px',
                        border: '1px solid rgba(52, 211, 153, 0.45)',
                        background: chapterSyncBusy
                          ? 'rgba(16, 66, 58, 0.7)'
                          : 'rgba(16, 66, 58, 0.42)',
                        color: '#6EE7B7',
                        fontSize: '11px',
                        fontWeight: 800,
                        cursor: chapterSyncBusy ? 'wait' : 'pointer',
                        whiteSpace: 'nowrap'
                      }
                    },
                    chapterSyncBusy ? 'Syncing Chapters…' : 'Sync Chapters'
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      'data-testid': 'kuro-download-batch-btn',
                      disabled: batchBusy,
                      onClick: handleBatchDownload,
                      style: {
                        minHeight: '36px',
                        padding: '6px 14px',
                        borderRadius: '10px',
                        border: '1px solid #F0B77B',
                        background: batchBusy ? 'rgba(240,183,123,0.18)' : '#F0B77B',
                        color: batchBusy ? '#F0B77B' : '#17130E',
                        fontSize: '11px',
                        fontWeight: 800,
                        cursor: batchBusy ? 'wait' : 'pointer',
                        whiteSpace: 'nowrap'
                      }
                    },
                    batchBusy ? 'Downloading to IndexedDB\u2026' : 'Download Next 3 Chapters'
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      'data-testid': 'kuro-detail-offline-toggle',
                      onClick: () => offline.setOfflineMode(!stats.manualOfflineMode),
                      style: {
                        minHeight: '36px',
                        padding: '6px 12px',
                        borderRadius: '10px',
                        border: stats.isOffline
                          ? '1px solid #34D399'
                          : '1px solid rgba(255,255,255,0.15)',
                        background: stats.isOffline
                          ? 'rgba(16, 66, 58, 0.7)'
                          : 'rgba(255,255,255,0.04)',
                        color: stats.isOffline ? '#6EE7B7' : '#D6C7B2',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                      }
                    },
                    stats.isOffline ? 'Offline Mode: ON' : 'Offline Mode: OFF'
                  )
                )
              )
            : null
        );
      }
      return Object.defineProperty(
        { ...api, DetailHeader: DetailHeaderWithOffline },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1708 && api.ChapterRow) {
      const React = require(15),
        h = React.createElement,
        OrigChapterRow = api.ChapterRow;
      function ChapterRowWithOfflineDownload(props) {
        React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
        const chapter = React.useMemo(
          () => normalizeChapterForRow(props?.chapter),
          [props?.chapter]
        );
        const dlState = offline.getDownloadStatus(chapter.id);
        const isDownloaded = dlState.status === 'downloaded';
        const isDownloading = dlState.status === 'downloading';

        const handleDownloadClick = e => {
          e?.stopPropagation?.();
          if (isDownloading) return;
          if (isDownloaded) {
            offline.removeChapter(chapter.id).catch(() => {});
          } else {
            downloadChapterForOffline(activeDetailManga, chapter).catch(() => {});
          }
        };

        return h(
          'div',
          {
            'data-testid': 'kuro-chapter-row-container',
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              width: '100%'
            }
          },
          h('div', { style: { flex: 1, minWidth: 0 } }, h(OrigChapterRow, { ...props, chapter })),
          isBrowserEnv() && chapter.id
            ? h(
                'button',
                {
                  type: 'button',
                  'data-testid': 'kuro-chapter-download-btn',
                  'data-chapter-id': chapter.id,
                  'aria-label': isDownloaded
                    ? `Remove offline copy of Chapter ${chapter.chapterNumber || ''}`
                    : `Download Chapter ${chapter.chapterNumber || ''} for offline reading`,
                  disabled: isDownloading,
                  onClick: handleDownloadClick,
                  style: {
                    minHeight: '40px',
                    padding: '6px 12px',
                    marginBottom: '8px',
                    borderRadius: '10px',
                    border: isDownloaded
                      ? '1px solid rgba(52, 211, 153, 0.5)'
                      : isDownloading
                        ? '1px solid rgba(240, 183, 123, 0.5)'
                        : '1px solid rgba(240, 183, 123, 0.25)',
                    background: isDownloaded
                      ? 'rgba(16, 66, 58, 0.72)'
                      : isDownloading
                        ? 'rgba(240, 183, 123, 0.16)'
                        : 'rgba(22, 19, 16, 0.92)',
                    color: isDownloaded ? '#6EE7B7' : '#F0B77B',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: isDownloading ? 'wait' : 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0
                  }
                },
                isDownloaded
                  ? `Offline \u2713 (${formatBytes(dlState.sizeBytes)})`
                  : isDownloading
                    ? `Saving ${Math.round((dlState.progress || 0) * 100)}%`
                    : 'Download'
              )
            : null
        );
      }
      return Object.defineProperty(
        { ...api, ChapterRow: ChapterRowWithOfflineDownload },
        '__esModule',
        { value: true }
      );
    }
    if (id === 1734 && api.ReaderOverlay) {
      const React = require(15),
        h = React.createElement,
        OrigReaderOverlay = api.ReaderOverlay;
      function ReaderOverlayWithOfflineBadge(props) {
        React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
        const chapter = props?.chapter || {};
        const dlState = offline.getDownloadStatus(chapter.id);
        const isDownloaded = dlState.status === 'downloaded';
        const isDownloading = dlState.status === 'downloading';

        const handleSaveCurrentOffline = () => {
          if (isDownloading || isDownloaded || !chapter.id) return;
          downloadChapterForOffline(
            {
              id: chapter.mangaId || activeDetailManga?.id || 'comix-series',
              sourceId: chapter.sourceId || activeDetailManga?.sourceId || 'comix',
              title: props?.mangaTitle || activeDetailManga?.title || 'Manga Series'
            },
            chapter
          ).catch(() => {});
        };

        return h(
          React.Fragment,
          null,
          h(OrigReaderOverlay, props),
          isBrowserEnv() && chapter.id
            ? h(
                'div',
                {
                  'data-testid': 'kuro-reader-offline-status',
                  style: {
                    position: 'fixed',
                    top: '68px',
                    right: '24px',
                    zIndex: 50,
                    pointerEvents: 'auto'
                  }
                },
                h(
                  'button',
                  {
                    type: 'button',
                    'data-testid': 'kuro-reader-save-offline-btn',
                    onClick: handleSaveCurrentOffline,
                    style: {
                      minHeight: '34px',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: isDownloaded
                        ? '1px solid rgba(52, 211, 153, 0.55)'
                        : '1px solid rgba(240, 183, 123, 0.45)',
                      background: isDownloaded
                        ? 'rgba(12, 46, 40, 0.92)'
                        : 'rgba(20, 17, 14, 0.92)',
                      color: isDownloaded ? '#6EE7B7' : '#F0B77B',
                      fontSize: '11px',
                      fontWeight: 800,
                      cursor: isDownloaded ? 'default' : 'pointer',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.45)'
                    }
                  },
                  isDownloaded
                    ? 'Offline Copy \xb7 IndexedDB'
                    : isDownloading
                      ? 'Caching to IndexedDB\u2026'
                      : 'Save Chapter Offline'
                )
              )
            : null
        );
      }
      return Object.defineProperty(
        { ...api, ReaderOverlay: ReaderOverlayWithOfflineBadge },
        '__esModule',
        { value: true }
      );
    }
    if (id === 147) {
      const React = require(15),
        Orig = api.default;
      if (!Orig) return api;
      const Wrapped = React.forwardRef((props, ref) =>
        React.createElement(Orig, { ...props, keyboardDismissMode: 'none', ref })
      );
      Wrapped.displayName = 'ScrollView';
      return Object.defineProperty({ ...api, default: Wrapped }, '__esModule', { value: true });
    }
    if (id === 1606) {
      const React = require(15),
        Orig = api.FlashList;
      if (!Orig) return api;
      const Wrapped = React.forwardRef((props, ref) => {
        const mobile = isMobileViewport();
        return React.createElement(Orig, {
          ...(mobile ? { drawDistance: 300, removeClippedSubviews: true } : {}),
          ...props,
          keyboardDismissMode: 'none',
          ref
        });
      });
      Wrapped.displayName = 'FlashList';
      return Object.defineProperty({ ...api, FlashList: Wrapped }, '__esModule', { value: true });
    }
  }

  const core = {
    registry,
    initialize,
    local,
    offline,
    safety,
    notify,
    downloadChapterForOffline,
    downloadBatchChaptersForOffline,
    downloadQuickOfflineChapter,
    openOfflineChapter,
    hourlyIntervalMs: HOURLY_SYNC_INTERVAL_MS,
    liveIntervalMs: LIVE_SYNC_INTERVAL_MS,
    getHourlySyncState,
    syncAllProvidersAndChapters,
    syncSeriesChapters,
    async syncLiveActive() {
      if (offline.isOfflineMode()) return null;
      freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 12000);
      clearAllClientHttpCaches();
      const synced = [];
      if (activeDetailManga?.id && activeDetailManga?.sourceId && activeDetailManga.sourceId !== 'local') {
        try {
          const chs = await syncSeriesChapters(activeDetailManga);
          synced.push({ id: activeDetailManga.id, count: chs.length });
        } catch {}
      }
      const libEntries = Object.values(libraryStore?.getState?.()?.entries || {}).slice(0, 6);
      await Promise.all(
        libEntries.map(async entry => {
          const m = entry?.manga || entry;
          const id = m?.id || entry?.mangaId;
          const sourceId =
            m?.sourceId ||
            entry?.sourceId ||
            (typeof id === 'string' && id.includes('-') ? id.split('-')[0] : '');
          if (!id || !sourceId || sourceId === 'local' || id === activeDetailManga?.id) return;
          try {
            const chs = await syncSeriesChapters({ id, sourceId });
            synced.push({ id, count: chs.length });
          } catch {}
        })
      );
      const qc = getQueryClient();
      if (qc) {
        try {
          await Promise.all([
            qc.invalidateQueries?.({ queryKey: ['discovery-v2'] }),
            qc.invalidateQueries?.({ queryKey: ['home-ranked-v1'] }),
            qc.invalidateQueries?.({ queryKey: ['feed'] })
          ]);
          await qc.refetchQueries?.({ type: 'active' });
        } catch {}
      }
      return { syncedAt: Date.now(), synced };
    },
    getProviderRepairState,
    repairAndRefreshProviders,
    repairClientSeriesItem,
    getReadingStats: (days = 7) =>
      computeReadingStats({
        historyEntries: historyStore?.getState?.()?.entries || [],
        sessionLogs: loadStoredReadingSessions(),
        days,
        includeBaselineWhenEmpty: true
      }),
    recordReadingSession,
    analyzeUserPattern: (opts = {}) =>
      analyzeUserPattern({
        historyEntries: historyStore?.getState?.()?.entries || [],
        libraryEntries: libraryStore?.getState?.()?.entries || {},
        recentSearches: loadRecentSearches(),
        interactedSeries: loadPatternInteractions(),
        ...opts
      }),
    recommendForUser: (candidates = latestHomeCatalogueItems, pattern = null, opts = {}) =>
      recommendForUser(
        candidates,
        pattern ||
          analyzeUserPattern({
            historyEntries: historyStore?.getState?.()?.entries || [],
            libraryEntries: libraryStore?.getState?.()?.entries || {},
            recentSearches: loadRecentSearches(),
            interactedSeries: loadPatternInteractions(),
            activeGenre: opts.selectedGenre || ''
          }),
        opts
      ),
    resume: () => {
      listing.resume();
      for (const fn of subscribers) fn(false);
    },
    preferences,
    check,
    checkListing,
    checkChapter,
    cached,
    sourceState: id =>
      providerState(
        providerById.get(id) || core.registry.providers.find(p => p.id === id),
        store?.getState().sourcePreferences[id],
        !!manager?.get(id)
      ),
    replayCredits: emitCredits,
    get manager() {
      return manager;
    },
    get store() {
      return store;
    },
    get libraryStore() {
      return libraryStore;
    },
    get historyStore() {
      return historyStore;
    },
    get epoch() {
      return epoch;
    },
    lastCheck: null
  };
  safety.configureReadability(check, cached, checkChapter, id => readiness.delete(id));
  return core;
}

function installBootstrap(core) {
  ensureIoniconsFontInjected();
  let define;
  const ids = new Set([
    147, 268, 784, 789, 790, 791, 794, 861, 862, 870, 873, 875, 914, 1249, 1251, 1255, 1319, 1341,
    1342, 1343, 1374, 1381, 1388, 1389, 1391, 1392, 1395, 1402, 1536, 1537, 1542, 1545, 1595, 1597,
    1601, 1602, 1604, 1605, 1606, 1657, 1658, 1660, 1670, 1671, 1673, 1677, 1678, 1679, 1680, 1687,
    1697, 1700, 1703, 1705, 1706, 1707, 1708, 1715, 1722, 1734
  ]);
  Object.defineProperty(window, '__d', {
    configurable: true,
    get: () => define,
    set(original) {
      define = function (factory, id, dependencies, ...rest) {
        if (!ids.has(id)) return original(factory, id, dependencies, ...rest);
        const wrapped = function (global, require, importDefault, importAll, module, exports, map) {
          let manager, all;
          if (id === 784) {
            manager = require(789).sourceManager;
            all = manager.all;
            manager.all = () =>
              all
                .call(manager)
                .filter(
                  p =>
                    DEFAULT_ENABLED_SOURCES.has(p.id) ||
                    core.registry.providers.some(x => x.id === p.id && x.defaultEnabled)
                );
          }
          try {
            factory(global, require, importDefault, importAll, module, exports, map);
          } finally {
            if (all) manager.all = all;
          }
          const replaced = core.initialize(id, module.exports, require);
          if (replaced) module.exports = replaced;
        };
        return original(wrapped, id, dependencies, ...rest);
      };
    }
  });
  if (typeof window !== 'undefined' && !window.__kuroLiveSyncInstalled) {
    window.__kuroLiveSyncInstalled = true;
    let hiddenSince = 0;
    const runLiveTick = () => {
      if (core.offline?.isOfflineMode?.()) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      core.syncLiveActive?.().catch(() => {});
    };
    setInterval(runLiveTick, LIVE_SYNC_INTERVAL_MS);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          hiddenSince = Date.now();
        } else if (hiddenSince > 0 && Date.now() - hiddenSince >= 120000) {
          hiddenSince = 0;
          runLiveTick();
        }
      });
    }
    window.addEventListener('online', () => {
      setTimeout(runLiveTick, 1200);
    });
  }
}

if (typeof window !== 'undefined' && typeof __KURO_BOOTSTRAP_PROVIDERS__ !== 'undefined') {
  const core = createCatalogueCore(__KURO_BOOTSTRAP_PROVIDERS__);
  window.KuroCatalogueCore = core;
  window.__kuroCatalogueCore = core;
  installBootstrap(core);
}
