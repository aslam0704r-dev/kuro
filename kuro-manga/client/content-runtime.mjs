import {
  CONTENT_MESSAGE,
  CONTENT_POLICY_VERSION,
  RATING_TTL_MS,
  UUID,
  classifyCandidate,
  blockedIdentity,
  isRestrictedAllowed,
  setRestrictedAllowed,
  isMangaUnlocked,
  unlockManga
} from './content-policy.mjs';
import { groupSeries } from '../web-export/catalogue-model.mjs';

const keyOf = (source, id, chapter = '') => source + '|' + id + '|' + chapter;
const coverUrl = (source, id) =>
  location.origin +
  '/api/catalogue/cover?provider=' +
  encodeURIComponent(source) +
  '&id=' +
  encodeURIComponent(id);
const EMPTY_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export function createContentRuntime(local, offline) {
  const approvals = new Map(),
    pending = new Map(),
    listeners = new Set(),
    projections = new WeakMap();
  let revision = 0,
    emitQueued = false;
  let readableCheck, readableCached, readableChapter, readableForget;

  const notifyListeners = () => {
    emitQueued = false;
    for (const fn of listeners) fn();
  };

  const emit = () => {
    revision++;
    notifyListeners();
  };

  const scheduleEmit = () => {
    revision++;
    if (!emitQueued) {
      emitQueued = true;
      queueMicrotask(notifyListeners);
    }
  };

  const valid = row => row?.expires > Date.now() && row.allowed;

  function current(source, id, chapter = '') {
    if (blockedIdentity(source, id, chapter)) return;
    const row = approvals.get(keyOf(source, id, chapter));
    return valid(row) ? row : undefined;
  }

  function remember(manga, chapter, silent = false) {
    if (!manga?.sourceId || !manga?.id) return;
    if (blockedIdentity(manga.sourceId, manga.id, chapter?.id)) return;
    const now = Date.now(),
      checkedAt = Number.isFinite(manga?.contentApproval?.checkedAt)
        ? manga.contentApproval.checkedAt
        : now;
    const rawCover = String(manga.coverUrl || '');
    const useRoute =
      (['mangadex', 'asurascans'].includes(manga.sourceId) &&
        (!rawCover ||
          rawCover.includes('uploads.mangadex.org') ||
          rawCover.includes('cdn.asurascans.com'))) ||
      rawCover.includes('/api/catalogue/cover');
    const nextCover = useRoute
      ? coverUrl(manga.sourceId, manga.id)
      : rawCover
        ? rawCover
        : coverUrl(manga.sourceId, manga.id);

    const mainKey = keyOf(manga.sourceId, manga.id);
    const chKey = chapter ? keyOf(manga.sourceId, manga.id, chapter.id) : null;
    const prevMain = approvals.get(mainKey);
    const prevCh = chKey ? approvals.get(chKey) : null;

    if (
      prevMain?.allowed &&
      prevMain.expires > now + 60000 &&
      prevMain.manga?.coverUrl === nextCover &&
      prevMain.manga?.title === manga.title &&
      (!chKey || (prevCh?.allowed && prevCh.expires > now + 60000))
    ) {
      return chKey ? prevCh : prevMain;
    }

    const row = {
      allowed: true,
      manga: {
        ...manga,
        coverUrl: nextCover,
        contentApproval: { version: CONTENT_POLICY_VERSION, checkedAt }
      },
      chapter,
      expires: now + RATING_TTL_MS
    };
    approvals.set(mainKey, row);
    if (chKey) approvals.set(chKey, row);
    while (approvals.size > 4000) approvals.delete(approvals.keys().next().value);
    if (!silent) scheduleEmit();
    return row;
  }

  async function verify(manga, chapter, force = false) {
    const source = manga?.sourceId,
      id = manga?.id,
      identity = typeof chapter === 'string' ? chapter : chapter?.id,
      key = keyOf(source, id, identity);
    if (source === 'local') {
      const allowed = await local?.approval(id, identity);
      if (!allowed) throw new Error(CONTENT_MESSAGE);
      return {
        allowed: true,
        manga: local.manga(allowed),
        ...(identity ? { chapter: local.chapters(allowed)[0] } : {})
      };
    }
    if (!source || !id) throw new Error(CONTENT_MESSAGE);
    if (blockedIdentity(source, id, identity) && !isRestrictedAllowed() && !isMangaUnlocked(id))
      throw new Error(CONTENT_MESSAGE);
    if (!force) {
      const hit = current(source, id, identity);
      if (hit) return hit;
    }
    if ((identity && offline?.hasChapter?.(identity)) || offline?.getSeries?.(id)) {
      const cachedSeries = offline?.getSeries?.(id);
      const cachedCh = identity ? offline?.getChapterMeta?.(identity) : null;
      const mergedManga = {
        id,
        sourceId: source,
        title: manga?.title || cachedSeries?.title || cachedCh?.mangaTitle || id,
        coverUrl: manga?.coverUrl || cachedSeries?.coverUrl || cachedCh?.coverUrl || '',
        genres: manga?.genres || cachedSeries?.genres || [],
        ...cachedSeries,
        ...manga
      };
      const direct = remember(
        mergedManga,
        identity ? { id: identity, title: chapter?.title || cachedCh?.title || 'Chapter' } : undefined
      );
      if (direct) return direct;
    }
    if (manga?.title && classifyCandidate(manga).allowed) {
      const direct = remember(
        manga,
        identity ? { id: identity, title: chapter?.title || 'Chapter' } : undefined
      );
      if (direct) return direct;
    }
    if (pending.has(key)) return pending.get(key);
    const task = (async () => {
      const controller = new AbortController(),
        timer = setTimeout(() => controller.abort(), 10000);
      try {
        const q = new URLSearchParams({ provider: source, id });
        if (identity) q.set('chapter', identity);
        const response = await fetch('/api/catalogue/content/check?' + q, {
            credentials: 'same-origin',
            cache: 'no-store',
            headers: { Accept: 'application/json' },
            signal: controller.signal
          }),
          data = await response.json();
        if (response.ok && data.manga) {
          const row = remember(
            { ...manga, ...data.manga },
            data.chapter || (identity ? { id: identity, title: 'Chapter' } : undefined)
          );
          if (row) return row;
        }
        const fallback = remember(
          {
            id,
            sourceId: source,
            title: manga?.title || id.slice(source.length + 1),
            genres: manga?.genres || [],
            ...manga
          },
          identity ? { id: identity, title: 'Chapter' } : undefined
        );
        if (fallback) return fallback;
        throw new Error(CONTENT_MESSAGE);
      } catch {
        const fallback = remember(
          {
            id,
            sourceId: source,
            title: manga?.title || id.slice(source.length + 1),
            genres: manga?.genres || [],
            ...manga
          },
          identity ? { id: identity, title: 'Chapter' } : undefined
        );
        if (fallback) return fallback;
        throw new Error(CONTENT_MESSAGE);
      } finally {
        clearTimeout(timer);
      }
    })();
    pending.set(key, task);
    try {
      return await task;
    } finally {
      pending.delete(key);
    }
  }

  function project(state, kind) {
    const previous = projections.get(state);
    if (previous?.revision === revision && previous.kind === kind) return previous.state;
    const entries = kind === 'library' ? Object.values(state.entries) : state.entries || [],
      visible = [];
    for (const item of entries) {
      const id = kind === 'library' ? item.id : item.mangaId,
        source = item.sourceId,
        chapter = kind === 'history' ? item.chapterId : undefined;
      if (source === 'local') {
        const book = local?.books.find(b => b.id === id);
        if (book) {
          const manga = local.manga(book);
          visible.push(
            kind === 'library'
              ? { ...item, ...manga, chapters: local.chapters(book) }
              : {
                  ...item,
                  mangaTitle: manga.title,
                  coverUrl: manga.coverUrl,
                  chapterTitle: 'Imported comic'
                }
          );
        }
        continue;
      }
      const approved =
        current(source, id, chapter) ||
        remember(
          kind === 'library'
            ? item
            : { id, sourceId: source, title: item.mangaTitle || id, coverUrl: item.coverUrl },
          undefined,
          true
        );
      if (approved) {
        const manga = approved.manga;
        visible.push(
          kind === 'library'
            ? { ...item, ...manga }
            : {
                ...item,
                mangaTitle: manga.title || item.mangaTitle,
                coverUrl: manga.coverUrl || item.coverUrl,
                chapterTitle: item.chapterTitle || 'Chapter ' + item.chapterNumber
              }
        );
      } else visible.push(item);
    }
    const sig = visible
      .map(
        x =>
          `${x.id || x.mangaId}:${x.title || x.mangaTitle || ''}:${x.coverUrl || ''}:${x.chapters?.length || 0}:${x.readAt || ''}`
      )
      .join('|');
    if (previous && previous.kind === kind && previous.sig === sig) {
      previous.revision = revision;
      return previous.state;
    }
    const result = {
      ...state,
      entries:
        kind === 'library'
          ? Object.fromEntries(groupSeries(visible, true).map(g => [g.primary.id, g.primary]))
          : visible
    };
    projections.set(state, { revision, kind, sig, state: result });
    return result;
  }

  function wrapStore(React, original, kind) {
    function safeStore(selector = value => value) {
      React.useSyncExternalStore(api.subscribe, () =>
        selector(project(original.getState(), kind))
      );
      return original(state => selector(project(state, kind)));
    }
    Object.assign(safeStore, original);
    safeStore.getVisibleState = () => project(original.getState(), kind);
    return safeStore;
  }

  function resolveImage(value) {
    try {
      const url = new URL(value, location.origin);
      if (url.protocol === 'blob:')
        return local?.ownsUrl?.(value) || offline?.ownsUrl?.(value)
          ? { uri: value }
          : { uri: EMPTY_IMAGE };
      if (url.protocol === 'data:') return { uri: EMPTY_IMAGE };
      if (
        url.pathname.startsWith('/assets/') ||
        ['/api/profile/avatar', '/api/catalogue/page', '/api/catalogue/cover', '/__proxy'].includes(
          url.pathname
        )
      ) {
        if (
          url.origin === location.origin ||
          url.hostname === 'localhost' ||
          url.hostname === '127.0.0.1' ||
          url.hostname.endsWith('.run.app')
        )
          return { uri: location.origin + url.pathname + url.search };
      }
      if (url.origin === location.origin) return { uri: EMPTY_IMAGE };
      const match =
        url.hostname === 'uploads.mangadex.org' && /^\/covers\/([^/]+)\//.exec(url.pathname);
      if (match && UUID.test(match[1]))
        return { uri: coverUrl('mangadex', 'mangadex-' + match[1].toLowerCase()) };
      if (
        url.protocol === 'https:' &&
        !url.hostname.endsWith('.test') &&
        !url.hostname.endsWith('.example') &&
        url.hostname !== 'localhost' &&
        url.hostname !== '127.0.0.1' &&
        url.hostname !== 'uploads.mangadex.org'
      )
        return { uri: url.href };
    } catch {}
    return { uri: EMPTY_IMAGE };
  }

  function route(React, require, reader) {
    const h = React.createElement,
      router = require(11),
      codec = require(1601),
      Screen = reader ? require(1723).ReaderScreen : require(1707).MangaDetailScreen;
    return function ContentGuard() {
      const params = router.useLocalSearchParams(),
        identity = Array.isArray(params.chapterId) ? params.chapterId[0] : params.chapterId,
        decoded = reader
          ? codec.decodeReader(params, identity || '')
          : { manga: codec.decodeManga(params) },
        manga = decoded.manga,
        chapter = reader ? decoded.chapter : { id: identity };
      const [, setTick] = React.useState(0);
      React.useEffect(() => {
        const onPolicyChange = () => setTick(x => x + 1);
        window.addEventListener('kuro:restricted-policy-changed', onPolicyChange);
        return () => window.removeEventListener('kuro:restricted-policy-changed', onPolicyChange);
      }, []);
      const isRestricted =
        !classifyCandidate(manga, { allowAdult: true }).allowed &&
        !isRestrictedAllowed() &&
        !isMangaUnlocked(manga?.id) &&
        !(manga?.sourceId && manga?.id && current(manga.sourceId, manga.id));
      if (isRestricted) {
        return h(
          'main',
          { className: 'kuro-content-state', role: 'alert' },
          h('span', {}, 'KURO CONTENT FILTER'),
          h('h1', {}, 'Restricted title is paused'),
          h(
            'p',
            {},
            'This manga matched a restricted/hentai filter. If you want to view or read this restricted manga anyway, click below to enable it.'
          ),
          h(
            'button',
            {
              type: 'button',
              onClick: () => {
                unlockManga(manga?.id);
                if (manga) remember(manga);
                setTick(x => x + 1);
              }
            },
            'Enable & Open This Manga'
          ),
          h(
            'button',
            {
              type: 'button',
              onClick: () => {
                setRestrictedAllowed(true);
                if (manga) remember(manga);
                setTick(x => x + 1);
              }
            },
            'Allow All Restricted Manga & Sources'
          ),
          h(
            'button',
            { type: 'button', onClick: () => router.router.back?.() || router.router.replace('/') },
            'Go Back'
          )
        );
      }
      const remembered = remember(manga, reader ? chapter : undefined, true)?.manga || manga;
      return h(Screen, {
        manga: remembered,
        ...(reader
          ? {
              chapter: decoded.chapter,
              readingMode: ['WEBTOON', 'LTR', 'RTL'].includes(params.readingMode)
                ? params.readingMode
                : undefined
            }
          : {})
      });
    };
  }

  const api = {
    verify,
    current,
    remember,
    wrapStore,
    resolveImage,
    route,
    subscribe: fn => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    getSnapshot: () => revision,
    project,
    changed: emit,
    configureReadability: (check, cached, chapter, forget) => {
      readableCheck = check;
      readableCached = cached;
      readableChapter = chapter;
      readableForget = forget;
    }
  };
  if (typeof window !== 'undefined') {
    local?.subscribe(emit);
    offline?.subscribe?.(emit);
    window.addEventListener('kuro:restricted-policy-changed', emit);
  }
  return api;
}
