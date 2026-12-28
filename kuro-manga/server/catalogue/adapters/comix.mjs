import vm from 'node:vm';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { unknownManga, strip, statusOf, httpsURL, pageNumber, applyPageFilters } from './common.mjs';
import { sourceError } from '../transport.mjs';
import { isAdultContent } from '../../../client/content-policy.mjs';

let currentKid = 'vou';
const DEFAULT_MAT_B64 =
  'GDFv5hU2o1EfvqGVW2wCyq3kV5hGynkkpITR4XLWmm3zF3IzOiceMa32z5gOI14gFE04fMZZBOpyXIzU9Ywu6+HhprRr5+sWeFZhExAbeLJxIy7cejg2u9yQPP5fOWZYdGkYnN8UqfD68qodryM1xsZ4PLXdUzVfBYreFrYTQDKXl6JFq7UORCCkI4hb+IbfpfPnJ9NkiP8NQo2FZnIRiSQgggBJN7XOitxCm32MXQD09JoF3rYiNN8+4/5ukPibCZyGFwlKlb8K3qQpPYrDYurb601Vw0ECLaCMURP8DwDE7GLoxnrwi4Zh8wmT46glqCil8vt8t7WFMtSfB1YL2D3OJNpIMp4IWZ8F0eBORHd2HZQhvUtkGElVLyo9bE1DRwhzs2MZ895cKMhNYJJPEzJmQYUMQxLw/sjYMXfeR5+z4JzxBv4mKtTZHaFmNgdWcVS7FwhHB/HdPmrV4IvY/Hi/E57iphD0H9gzSctyVHDAtqCxFtgpKxSIyuJ/H9yrLI2D7ICKkYfTe4hGVzGI1jKMkhYDGNxl891HccxwgzMZK7/JO7HkRACakt+sfdkMd9I0pojINzum825IUqKtoICyvTsUuHZihsinike9GXlxpsZ7DIyFBNXtG4o2kzOj4fsVwxJQLV3mxaXJouv1HKBbQEmxzKo+B64JGeBC+hcxJCau+p1W8vnxYw9FYvkKScSfRwbXDsX7Z+FGPNP9J8en41xJN54AfmxPpxyTw0guCFimHPDntvenKkINuHI70MR/Y0xExgyC6PXH5sRgXffG95m6L8IZOGNXDWLcMhpAaT9plu8+/LlESz3xdK+eMS7NEsxkEPgkSmUtn25VFkmaGb75/SD4/0Xgn3GueycVsURfFPXT4JwYSfbx6/89U6zmtxNnnpadWeNuRhEQgBiph+NyZcBOi9BSNV0uEjldtP/X0wl3EwDbccUkrKVwudMIzTuErvsk1vYJWKKUpEo4uSj8cPYCOzjHySTGUevZT6hNrC6UTLPI4WKzoFW+2Cwnwu8ZtutsuXPEYIFCgnqZs46HQY0ZY9vkjZZANRZqF+V9R3FyDifJwTrxmMCbHzK/Z2l6nLxVZz6Ag1iuvz3z7YDaStdIdpAqvaS+quAireCCyOcI1CtAwCIJ9Rt7+l8qLpjdInmazeGfvm3smAg2DFZ20NWyxnUajCFuZEKSue5KEwC/oC2UfHFvTRjjxRXLAHjf3dKIxnx7UxsxTsIsCG6533T0ULM5HZcUKiH9O1YGjuyWZrzK1YZSJGuPRZqnvcBHGuIykIJBEbBF59co18EUnIIvqRVVaDdXCoYaIkI3usgFoQfi3tAb4pBl1yuSC1fjlC4cCdLOHINC6deDWELyP+45ZO4qhaUBq9XmFjYRmsAYJh8Uc3MwgY4juFoQSBb5qROZ5A2tRd1JdW0ljs01kfB8fQZhdwtl3ds=';
let MAT = new Uint8Array(Buffer.from(DEFAULT_MAT_B64, 'base64'));

const KEY_CACHE_URL = new URL('../../../.cache/comix-key.json', import.meta.url);
try {
  if (existsSync(KEY_CACHE_URL)) {
    const cached = JSON.parse(readFileSync(KEY_CACHE_URL, 'utf8'));
    if (cached?.kid && cached?.matB64) {
      const buf = Buffer.from(cached.matB64, 'base64');
      if (buf.length === 1088) {
        currentKid = String(cached.kid);
        MAT = new Uint8Array(buf);
      }
    }
  }
} catch {}

function saveCachedComixKey(kid, matBytes) {
  try {
    mkdirSync(new URL('../../../.cache', import.meta.url), { recursive: true });
    writeFileSync(
      KEY_CACHE_URL,
      JSON.stringify({
        kid,
        matB64: Buffer.from(matBytes).toString('base64'),
        updatedAt: Date.now()
      }),
      'utf8'
    );
  } catch {}
}

export function forceComixKeyStaleForTest() {
  currentKid = 'stale';
  MAT = new Uint8Array(1088);
}

function extractBalancedFunction(src, startIdx) {
  if (startIdx < 0 || startIdx >= src.length) return '';
  let depth = 0;
  let started = false;
  let inQuote = '';
  for (let i = startIdx; i < src.length; i++) {
    const ch = src[i];
    if (inQuote) {
      if (ch === '\\') {
        i++;
      } else if (ch === inQuote) {
        inQuote = '';
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inQuote = ch;
      continue;
    }
    if (ch === '{') {
      depth++;
      started = true;
    } else if (ch === '}') {
      depth--;
      if (started && depth === 0) {
        return src.slice(startIdx, i + 1);
      }
    }
  }
  return '';
}

const K = new Uint32Array([
  1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221,
  3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580,
  3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
  2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895,
  666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037,
  2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
  430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779,
  1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298
]);

const rotr = (y, M) => (y >>> M) | (y << (32 - M));

function compress(y, M, x) {
  const F = new Uint32Array(64);
  for (let q = 0; q < 16; q++) {
    const t = x + 4 * q;
    F[q] = (M[t] << 24) | (M[t + 1] << 16) | (M[t + 2] << 8) | M[t + 3];
  }
  for (let W = 16; W < 64; W++) {
    const D = F[W - 15], Q = rotr(D, 7) ^ rotr(D, 18) ^ (D >>> 3);
    const o = F[W - 2], r = rotr(o, 17) ^ rotr(o, 19) ^ (o >>> 10);
    F[W] = (F[W - 16] + Q + F[W - 7] + r) | 0;
  }
  let [N, T, X, B, s, S, w, U] = y;
  for (let C = 0; C < 64; C++) {
    const G = (U + (rotr(s, 6) ^ rotr(s, 11) ^ rotr(s, 25)) + ((s & S) ^ (~s & w)) + K[C] + F[C]) | 0;
    const Y = ((rotr(N, 2) ^ rotr(N, 13) ^ rotr(N, 22)) + ((N & T) ^ (N & X) ^ (T & X))) | 0;
    U = w; w = S; S = s; s = (B + G) | 0; B = X; X = T; T = N; N = (G + Y) | 0;
  }
  y[0] = (y[0] + N) | 0; y[1] = (y[1] + T) | 0; y[2] = (y[2] + X) | 0; y[3] = (y[3] + B) | 0;
  y[4] = (y[4] + s) | 0; y[5] = (y[5] + S) | 0; y[6] = (y[6] + w) | 0; y[7] = (y[7] + U) | 0;
}

function digestWithState(stateWords, msgBytes, extraLen) {
  const x = Uint32Array.from(stateWords), totalBytes = extraLen + msgBytes.length;
  let padLen = msgBytes.length + 1;
  while (padLen % 64 !== 56) padLen++;
  const T = new Uint8Array(padLen + 8);
  T.set(msgBytes);
  T[msgBytes.length] = 128;
  const bits = 8 * totalBytes, hi = Math.floor(bits / 4294967296), lo = bits >>> 0, S = T.length - 8;
  T[S] = (hi >>> 24) & 255; T[S + 1] = (hi >>> 16) & 255; T[S + 2] = (hi >>> 8) & 255; T[S + 3] = 255 & hi;
  T[S + 4] = (lo >>> 24) & 255; T[S + 5] = (lo >>> 16) & 255; T[S + 6] = (lo >>> 8) & 255; T[S + 7] = 255 & lo;
  for (let U = 0; U < T.length; U += 64) compress(x, T, U);
  const w = new Uint8Array(32);
  for (let q = 0; q < 8; q++) {
    w[4 * q] = (x[q] >>> 24) & 255;
    w[4 * q + 1] = (x[q] >>> 16) & 255;
    w[4 * q + 2] = (x[q] >>> 8) & 255;
    w[4 * q + 3] = 255 & x[q];
  }
  return w;
}

function wordsAt(buf, offset) {
  const n = new Uint32Array(8);
  for (let x = 0; x < 8; x++) {
    const F = offset + 4 * x;
    n[x] = (buf[F] << 24) | (buf[F + 1] << 16) | (buf[F + 2] << 8) | buf[F + 3];
  }
  return n;
}

export function signComix(canonical) {
  const inner = digestWithState(wordsAt(MAT, 0), Buffer.from(canonical, 'utf8'), 64);
  const outer = digestWithState(wordsAt(MAT, 32), inner, 64);
  return currentKid + '.' + Buffer.from(outer).toString('base64url').slice(0, 16);
}

export function decryptComix(b64) {
  const raw = Buffer.from(String(b64 || '').replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  const len = 2 + raw.length;
  if (len < 6) throw sourceError('Protected Comix response is too short');
  const out = new Uint8Array((len + 7) & -4);
  out.set(raw, 2);
  const rot = ((out[2] << 8) | out[3]) % 1024;
  const keySlice = MAT.subarray(64, 1088);
  const rotKey = new Uint8Array(1024);
  rotKey.set(keySlice.subarray(rot));
  rotKey.set(keySlice.subarray(0, rot), 1024 - rot);
  const T = new Uint32Array(out.buffer);
  const X = new Uint32Array(rotKey.buffer);
  const words = len >> 2;
  for (let S = 1; S < words; S++) T[S] = T[S] ^ X[(S - 1) % 256];
  for (let U = words << 2; U < len; U++) out[U] = out[U] ^ rotKey[(U - 4) % 1024];
  return JSON.parse(Buffer.from(out.buffer, 4, len - 4).toString('utf8'));
}

function extractInitialData(html) {
  const match = String(html || '').match(/<script[^>]*id="initial-data"[^>]*>([\s\S]*?)<\/script>/i);
  if (!match) throw sourceError('Comix initial data unavailable');
  try {
    return JSON.parse(match[1]);
  } catch {
    throw sourceError('Comix initial data invalid JSON');
  }
}

export function createComixAdapter(p, read) {
  let keyRefreshPromise = null;
  let lastKeyRefreshAt = 0;

  async function refreshComixKey() {
    if (keyRefreshPromise) return keyRefreshPromise;
    if (Date.now() - lastKeyRefreshAt < 1000) return false;
    lastKeyRefreshAt = Date.now();
    keyRefreshPromise = (async () => {
      try {
        const html = await read(p.website);
        const mainMatch = String(html || '').match(/\/assets\/(?:build\/[^"']+\/)?main-[A-Za-z0-9_-]+\.js/);
        if (!mainMatch) return false;
        const mainUrl = new URL(mainMatch[0], p.website).href;
        const mainJs = await read(mainUrl);
        const coreMatch = String(mainJs || '').match(/apicore-[A-Za-z0-9_-]+\.js/);
        if (!coreMatch) return false;
        const coreUrl = new URL(coreMatch[0], mainUrl).href;
        const coreJs = String((await read(coreUrl)) || '');
        const b64Match = coreJs.match(/["']([A-Za-z0-9+/=]{1400,1500})["']/);
        const kidMatch = coreJs.match(/["']([a-z0-9]{3})["']\s*\+/i);
        if (b64Match && kidMatch) {
          const decoded = Buffer.from(b64Match[1], 'base64');
          if (decoded.length === 1088) {
            currentKid = kidMatch[1];
            MAT = new Uint8Array(decoded);
            saveCachedComixKey(currentKid, MAT);
            return true;
          }
        }
        const iifeEnd = coreJs.search(/\bimport\s*\{/);
        const u1088Idx = coreJs.indexOf('new Uint8Array(1088)');
        const decMatch = coreJs.match(/function\s+([A-Za-z0-9_$]+)\s*\(\s*([A-Za-z0-9_$]+)\s*,\s*[A-Za-z0-9_$]+\s*\)\s*\{\s*\2\s*-=\s*\d+/);
        const arrMatch = coreJs.match(/function\s+([A-Za-z0-9_$]+)\s*\(\s*\)\s*\{\s*(?:const|let|var)\s+[A-Za-z0-9_$]+\s*=\s*\[/);
        if (iifeEnd > 0 && u1088Idx > 0 && decMatch && arrMatch) {
          const prelude = coreJs.slice(0, iifeEnd);
          const fnDec = extractBalancedFunction(coreJs, decMatch.index);
          const fnArr = extractBalancedFunction(coreJs, arrMatch.index);
          const beforeU1088 = coreJs.slice(Math.max(0, u1088Idx - 18000), u1088Idx);
          const nearBefore = beforeU1088.slice(-900);
          const helperMatch = nearBefore.match(/=([A-Za-z0-9_$]+)\[[A-Za-z0-9_$]+\]/);
          const mapVar = helperMatch ? helperMatch[1] : null;
          const mapInitIdx = mapVar ? beforeU1088.lastIndexOf(mapVar + '={};') : -1;
          const afterU1088 = coreJs.slice(u1088Idx, u1088Idx + 700);
          const endMatch = afterU1088.match(/return\s+[A-Za-z0-9_$]+\};(?:var|let|const)\s+([A-Za-z0-9_$]+)=([A-Za-z0-9_$]+)/);
          if (fnDec && fnArr && mapVar && mapInitIdx >= 0 && endMatch) {
            const exportedVar = endMatch[1];
            const matBlock = beforeU1088.slice(mapInitIdx) + afterU1088.slice(0, endMatch.index + endMatch[0].length) + ';';
            const ctx = { Uint8Array, parseInt, decodeURIComponent, String };
            const gp = vm.runInNewContext(`${fnDec}\n${fnArr}\n${prelude}\nvar ${mapVar};\n${matBlock}\n${exportedVar};`, ctx, { timeout: 2500 });
            let nextKid = null;
            let nextMat = null;
            for (const val of Object.values(gp || {})) {
              if (typeof val === 'string' && /^[a-z0-9]{2,6}$/i.test(val)) nextKid = val;
              if (typeof val === 'function') {
                const arr = val();
                if (arr && arr.length === 1088) nextMat = new Uint8Array(arr);
              }
            }
            if (nextKid && nextMat) {
              currentKid = nextKid;
              MAT = nextMat;
              saveCachedComixKey(currentKid, MAT);
              return true;
            }
          }
        }
      } catch {}
      return false;
    })().finally(() => {
      keyRefreshPromise = null;
    });
    return keyRefreshPromise;
  }

  const extractHid = value => {
    const prefix = p.id + '-';
    const raw = typeof value === 'string' && value.startsWith(prefix) ? value.slice(prefix.length) : String(value || '');
    const hid = raw.split('-')[0].split('~')[0].trim().toLowerCase();
    if (!/^[a-z0-9]{1,24}$/.test(hid)) throw sourceError('Invalid Comix title identity', 400);
    return hid;
  };

  async function apiGetOnce(path, params = {}) {
    if (/^\/manga\/[^/]+\/chapters$|^\/chapters\/\d+$/.test(path)) {
      params = { ...params, v: '0', w: '0' };
    }
    const pairs = [];
    const build = (prefix, val) => {
      if (val == null) return;
      if (Array.isArray(val)) val.forEach((v, i) => build(prefix + '[' + i + ']', v));
      else if (typeof val === 'object') {
        for (const k of Object.keys(val).sort()) build(prefix === '' ? k : prefix + '[' + k + ']', val[k]);
      } else pairs.push(prefix + '=' + String(val));
    };
    for (const k of Object.keys(params).filter(k => k !== '_').sort()) build(k, params[k]);
    const canonical = pairs.length ? path + '?' + pairs.join('&') : path;
    const sig = signComix(canonical);
    const url = new URL('/api/v1' + path, p.website);
    for (const pair of pairs) {
      const eq = pair.indexOf('=');
      url.searchParams.append(pair.slice(0, eq), pair.slice(eq + 1));
    }
    url.searchParams.set('_', sig);
    const reply = await read(url.href, {
      json: true,
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'X-Rt': '0'
      }
    });
    if (reply && typeof reply.e === 'string') {
      const dec = decryptComix(reply.e);
      return dec?.result ?? dec;
    }
    return reply?.result ?? reply;
  }

  let chapterWafBlockedUntil = 0;
  const isChapterEndpoint = path => /^\/manga\/[^/]+\/chapters$|^\/chapters\/\d+$/.test(path);
  const isWafError = err => {
    const status = Number(err?.status || err?.statusCode || 0);
    const msg = String(err?.message || '');
    return status === 403 || /403|captcha_required|@waf\/challenge|cloudflare/i.test(msg);
  };

  async function apiGet(path, params = {}) {
    const isCh = isChapterEndpoint(path);
    if (isCh && Date.now() < chapterWafBlockedUntil) {
      throw sourceError('Comix chapter endpoint is temporarily rate-limited by upstream WAF', 403);
    }
    try {
      return await apiGetOnce(path, params);
    } catch (err) {
      if (isWafError(err)) {
        if (isCh) chapterWafBlockedUntil = Date.now() + 90_000;
        throw err;
      }
      lastKeyRefreshAt = 0;
      if (await refreshComixKey()) {
        return await apiGetOnce(path, params);
      }
      throw err;
    }
  }

  function extractIdentityKeys(links) {
    if (!links || typeof links !== 'object') return [];
    const keys = [];
    const al = String(links.al || '').match(/anilist\.co\/manga\/(\d+)/i)?.[1];
    if (al) keys.push('anilist:' + al);
    const mal = String(links.mal || '').match(/myanimelist\.net\/manga\/(\d+)/i)?.[1] || (/^\d+$/.test(String(links.mal || '')) ? String(links.mal) : null);
    if (mal) keys.push('mal:' + mal);
    const md = String(links.md || '').match(/mangadex\.org\/title\/([0-9a-f-]{36})/i)?.[1];
    if (md) keys.push('mdx:' + md.toLowerCase());
    const mu = String(links.mu || '').match(/mangaupdates\.com\/series\/([a-z0-9_-]+)/i)?.[1];
    if (mu) keys.push('mu:' + mu);
    return keys;
  }

  function mapManga(row, explicitId) {
    const hid = String(row?.hid || row?.hash_id || '').trim().toLowerCase();
    if (!/^[a-z0-9]{1,24}$/.test(hid) || !row?.title) return null;
    const id = explicitId || `${p.id}-${hid}`;
    const coverPath = row.poster?.large || row.poster?.medium || (typeof row.poster === 'string' ? row.poster : '');
    const coverUrl = httpsURL(coverPath, p.website);
    const rawType = String(row.type || '').toUpperCase();
    const origLang = row.originalLanguage || row.original_language;
    const kind = ['MANGA', 'MANHWA', 'MANHUA'].includes(rawType)
      ? rawType
      : origLang === 'ko'
        ? 'MANHWA'
        : origLang === 'zh'
          ? 'MANHUA'
          : 'MANGA';
    const genreList = [
      ...(Array.isArray(row.genres) ? row.genres : []),
      ...(Array.isArray(row.demographics) ? row.demographics : []),
      ...(Array.isArray(row.formats) ? row.formats : [])
    ]
      .map(x => strip(typeof x === 'string' ? x : x?.title || x?.name || ''))
      .filter(Boolean)
      .slice(0, 35);
    const authors = Array.isArray(row.authors)
      ? row.authors.map(x => strip(typeof x === 'string' ? x : x?.title || x?.name || '')).filter(Boolean).join(', ')
      : undefined;
    const artists = Array.isArray(row.artists)
      ? row.artists.map(x => strip(typeof x === 'string' ? x : x?.title || x?.name || '')).filter(Boolean).join(', ')
      : undefined;
    const identityKeys = extractIdentityKeys(row.links);
    const latestNum = Number(row.latestChapter ?? row.latest_chapter);
    const altList = row.altTitles || row.alt_titles;
    const contentRat = row.contentRating || row.content_rating;
    const scoreVal = Number(row.ratedScore ?? row.rated_score ?? row.ratedAvg ?? row.rated_avg);
    return {
      ...unknownManga(p, id, row.title),
      description: strip(row.synopsis || row.description || ''),
      coverUrl,
      altTitles: Array.isArray(altList) ? altList.map(strip).filter(Boolean).slice(0, 30) : [],
      genres: genreList,
      status: statusOf(row.status),
      kind,
      ...(identityKeys.length ? { identityKeys } : {}),
      ...(Number.isFinite(latestNum) && latestNum > 0 ? { latestChapter: `Ch. ${latestNum}` } : {}),
      ...(contentRat ? { contentRating: String(contentRat) } : {}),
      ...(authors ? { author: authors } : {}),
      ...(artists ? { artist: artists } : {}),
      ...(Number.isFinite(Number(row.year)) && Number(row.year) > 1900 ? { year: Number(row.year) } : {}),
      ...(Number.isFinite(scoreVal) && scoreVal > 0 ? { rating: scoreVal } : {})
    };
  }

  const filterWithChapters = list => {
    const withCh = list.filter(
      r => Number(r?.latestChapter ?? r?.latest_chapter ?? r?.chaptersCount ?? r?.chapters_count ?? r?.chapter_updated_at ?? 0) > 0
    );
    return withCh.length > 0 ? withCh : list;
  };

  return {
    async call(action, params = {}) {
      if (['search', 'popular', 'latest'].includes(action)) {
        const page = pageNumber(params.page);
        const filters = params.filters || {};
        const qText = String(params.q || '').trim();
        const queryParams = {
          page,
          limit: 48
        };
        if (qText) {
          queryParams.keyword = qText;
          queryParams.order =
            filters.sort === 'LATEST'
              ? { chapter_updated_at: 'desc' }
              : filters.sort === 'POPULAR'
                ? { follows_total: 'desc' }
                : { relevance: 'desc' };
        } else {
          queryParams.content_rating = ['safe'];
          if (action === 'latest' || filters.sort === 'LATEST' || filters.kind === 'MANGA') {
            queryParams.order = { chapter_updated_at: 'desc' };
          } else {
            queryParams.order = { follows_total: 'desc' };
          }
        }
        if (filters.kind && ['MANGA', 'MANHWA', 'MANHUA'].includes(filters.kind)) {
          queryParams.types = [filters.kind.toLowerCase()];
        }
        if (Array.isArray(filters.status) && filters.status.length) {
          const statusMap = { ONGOING: 'releasing', COMPLETED: 'finished', HIATUS: 'on_hiatus', CANCELLED: 'discontinued' };
          const mappedStatuses = filters.status.map(s => statusMap[s]).filter(Boolean);
          if (mappedStatuses.length) queryParams.statuses = mappedStatuses;
        }
        try {
          const data = await apiGet('/manga', queryParams);
          const rawRows = Array.isArray(data?.items) ? data.items : Array.isArray(data) ? data : [];
          const rows = filterWithChapters(rawRows);
          let items = rows
            .map(r => mapManga(r))
            .filter(item => Boolean(item) && (Boolean(qText) || !isAdultContent(item)));
          if (!qText && (!filters.kind || filters.kind === 'ALL')) {
            const mangaCount = items.filter(x => x.kind === 'MANGA').length;
            const manhwaCount = items.filter(x => x.kind === 'MANHWA').length;
            if (mangaCount < 8 || manhwaCount < 8) {
              try {
                const missingType = mangaCount < 8 ? 'manga' : 'manhwa';
                const extraData = await apiGet('/manga', {
                  ...queryParams,
                  content_rating: ['safe'],
                  limit: 24,
                  order: missingType === 'manga' ? { chapter_updated_at: 'desc' } : queryParams.order,
                  types: [missingType]
                });
                const rawExtra = Array.isArray(extraData?.items) ? extraData.items : Array.isArray(extraData) ? extraData : [];
                const extraRows = filterWithChapters(rawExtra);
                const extraItems = extraRows
                  .map(r => mapManga(r))
                  .filter(item => Boolean(item) && !isAdultContent(item));
                const seen = new Set();
                const merged = [];
                const maxLen = Math.max(items.length, extraItems.length);
                for (let i = 0; i < maxLen; i++) {
                  if (items[i] && !seen.has(items[i].id)) {
                    seen.add(items[i].id);
                    merged.push(items[i]);
                  }
                  if (extraItems[i] && !seen.has(extraItems[i].id)) {
                    seen.add(extraItems[i].id);
                    merged.push(extraItems[i]);
                  }
                }
                items = merged;
              } catch {}
            }
          }
          const hasNext = Boolean(data?.meta?.hasNext || (data?.meta?.page && data?.meta?.lastPage && data.meta.page < data.meta.lastPage));
          return applyPageFilters({ items, ...(hasNext ? { nextPage: page + 1 } : {}) }, filters);
        } catch (err) {
          if (qText) throw err;
          const html = await read(p.website);
          const initial = extractInitialData(html);
          const queries = initial.queries || {};
          const keys = Object.keys(queries).filter(k => k.startsWith('["manga"'));
          const orderedKeys =
            action === 'latest'
              ? [
                  ...keys.filter(k => k.includes('"chapter_updated_at"')),
                  ...keys.filter(k => !k.includes('"chapter_updated_at"'))
                ]
              : [
                  ...keys.filter(k => k.includes('"follows"') || k.includes('"trending"')),
                  ...keys.filter(k => !k.includes('"follows"') && !k.includes('"trending"'))
                ];
          const seen = new Set();
          const items = [];
          for (const k of orderedKeys) {
            const entry = queries[k];
            const rows = Array.isArray(entry?.items) ? entry.items : Array.isArray(entry) ? entry : [];
            for (const r of rows) {
              const mapped = mapManga(r);
              if (mapped && !isAdultContent(mapped) && !seen.has(mapped.id)) {
                seen.add(mapped.id);
                items.push(mapped);
              }
            }
          }
          return applyPageFilters({ items }, filters);
        }
      }

      if (action === 'details') {
        const hid = extractHid(params.id);
        try {
          const row = await apiGet('/manga/' + hid);
          const mapped = mapManga(row, params.id);
          if (!mapped) throw sourceError('Comix title details unavailable');
          return mapped;
        } catch {
          const html = await read(new URL('/title/' + hid, p.website).href);
          const initial = extractInitialData(html);
          const detailKey = Object.keys(initial.queries || {}).find(k => k.includes('"detail"'));
          const mapped = mapManga(initial.queries?.[detailKey], params.id);
          if (!mapped) throw sourceError('Comix title details unavailable');
          return mapped;
        }
      }

      if (action === 'chapters') {
        const hid = extractHid(params.id);
        const firstPage = await apiGet('/manga/' + hid + '/chapters', {
          page: 1,
          limit: 100,
          order: { number: 'desc' }
        });
        const allItems = [...(Array.isArray(firstPage?.items) ? firstPage.items : [])];
        const lastPage = Number(firstPage?.meta?.lastPage || 1);

        // Gentle paced pagination (max 2 concurrent + small delay) to avoid triggering Comix WAF
        const fetchPagesInBatches = async (pageNums, extraParams = {}) => {
          const out = [];
          for (let i = 0; i < pageNums.length; i += 2) {
            if (Date.now() < chapterWafBlockedUntil) break;
            if (i > 0) await new Promise(resolve => setTimeout(resolve, 140));
            const batch = pageNums.slice(i, i + 2);
            const res = await Promise.all(
              batch.map(pg =>
                apiGet('/manga/' + hid + '/chapters', {
                  page: pg,
                  limit: 100,
                  order: { number: 'desc' },
                  ...extraParams
                }).catch(() => null)
              )
            );
            for (const nextPg of res) {
              if (Array.isArray(nextPg?.items)) out.push(...nextPg.items);
            }
          }
          return out;
        };

        const extractGroupId = item =>
          item?.groupId ?? item?.group_id ?? item?.scanlation_group_id ?? item?.scanlation_group?.id ?? -1;

        if (lastPage > 1 && Date.now() >= chapterWafBlockedUntil) {
          const uniqueNumsOnFirst = new Set(allItems.map(x => Number(x.number)));
          const maxNumOnFirst = Math.max(0, ...[...uniqueNumsOnFirst].filter(Number.isFinite));

          // Fetch earliest chapters too when multi-page so we discover BOTH early and late scanlation groups
          if (lastPage > 4) {
            const ascPage1 = await apiGet('/manga/' + hid + '/chapters', {
              page: 1,
              limit: 100,
              order: { number: 'asc' }
            }).catch(() => null);
            if (Array.isArray(ascPage1?.items)) allItems.push(...ascPage1.items);
          }

          // If multiple scanlation groups uploaded duplicate runs, paginate across top English groups
          if (lastPage > 6 && uniqueNumsOnFirst.size > 0 && uniqueNumsOnFirst.size <= 35) {
            const counts = new Map();
            for (const item of allItems) {
              if (item.language && item.language !== 'en') continue;
              const gid = Number(extractGroupId(item));
              if (Number.isFinite(gid) && gid >= 0) {
                const prev = counts.get(gid) || { count: 0, official: false };
                counts.set(gid, { count: prev.count + 1, official: prev.official || Boolean(item.isOfficial) });
              }
            }
            const sortedGroups = [...counts.entries()]
              .sort((a, b) => Number(b[1].official) - Number(a[1].official) || b[1].count - a[1].count)
              .map(([gid]) => gid);

            let gotGroupPages = false;
            for (const gid of sortedGroups.slice(0, 3)) {
              if (Date.now() < chapterWafBlockedUntil) break;
              const gPage1 = await apiGet('/manga/' + hid + '/chapters', {
                page: 1,
                limit: 100,
                order: { number: 'desc' },
                group_id: gid
              }).catch(() => null);
              if (Array.isArray(gPage1?.items) && gPage1.items.length > 0) {
                gotGroupPages = true;
                allItems.push(...gPage1.items);
                const gLast = Math.min(15, Number(gPage1?.meta?.lastPage || 1));
                if (gLast >= 2) {
                  const pageNums = Array.from({ length: gLast - 1 }, (_, idx) => idx + 2);
                  allItems.push(...(await fetchPagesInBatches(pageNums, { group_id: gid })));
                }
                const uniqueSoFar = new Set(allItems.map(x => Math.floor(Number(x.number))).filter(n => Number.isFinite(n) && n >= 0));
                if (maxNumOnFirst > 0 && uniqueSoFar.size >= maxNumOnFirst * 0.92) {
                  break;
                }
              }
            }
            if (!gotGroupPages) {
              const maxPages = Math.min(15, lastPage);
              const pageNums = Array.from({ length: Math.max(0, maxPages - 1) }, (_, idx) => idx + 2);
              allItems.push(...(await fetchPagesInBatches(pageNums)));
            }
          } else {
            const maxPages = Math.min(18, lastPage);
            const pageNums = Array.from({ length: Math.max(0, maxPages - 1) }, (_, idx) => idx + 2);
            allItems.push(...(await fetchPagesInBatches(pageNums)));
          }
        }

        // Prefer English chapters strictly whenever English uploads exist
        const hasEnglish = allItems.some(row => !row?.language || String(row.language).toLowerCase().startsWith('en'));
        const candidateItems = hasEnglish
          ? allItems.filter(row => !row?.language || String(row.language).toLowerCase().startsWith('en'))
          : allItems;

        // Deduplicate by chapter number, preferring English, official releases, and highest votes
        const byNumber = new Map();
        for (const row of candidateItems) {
          const chId = Number(row?.id ?? row?.chapter_id);
          const chNum = Number(row?.number);
          if (!Number.isInteger(chId) || chId <= 0 || !Number.isFinite(chNum) || chNum < 0) continue;
          const prev = byNumber.get(chNum);
          if (!prev) {
            byNumber.set(chNum, row);
            continue;
          }
          const score = item =>
            (item.language === 'en' ? 1000 : 0) +
            (item.isOfficial ? 500 : 0) +
            (Number(item.votes) || 0);
          if (score(row) > score(prev)) {
            byNumber.set(chNum, row);
          }
        }

        const nowMs = Date.now();
        const parsePublishDate = row => {
          const rawTs = row.created_at ?? row.createdAt ?? row.updated_at ?? row.updatedAt;
          if (typeof rawTs === 'number' && Number.isFinite(rawTs) && rawTs > 0) {
            return rawTs > 1e12 ? rawTs : rawTs * 1000;
          }
          if (typeof rawTs === 'string') {
            const parsed = Date.parse(rawTs);
            if (Number.isFinite(parsed) && parsed > 0) return parsed;
          }
          const rel = String(row.createdAtFormatted || row.updatedAtFormatted || '').trim().toLowerCase();
          const m = rel.match(/^(\d+)\s*(s|sec|m|min|h|hr|d|w|mo|y)/);
          if (m) {
            const n = Number(m[1]);
            const unit = m[2];
            const ms =
              unit.startsWith('s') ? 1000 :
              unit === 'mo' ? 30 * 86400000 :
              unit.startsWith('m') ? 60000 :
              unit.startsWith('h') ? 3600000 :
              unit.startsWith('d') ? 86400000 :
              unit.startsWith('w') ? 7 * 86400000 :
              365 * 86400000;
            return Math.max(0, nowMs - n * ms);
          }
          return 0;
        };

        return [...byNumber.values()]
          .map(row => {
            const num = Number(row.number);
            const cid = Number(row.id ?? row.chapter_id);
            const label = row.name ? strip(row.name) : '';
            const title = label
              ? (/^ch(?:apter)?\b/i.test(label) ? label : `Chapter ${num} · ${label}`)
              : `Chapter ${num}`;
            return {
              id: `${p.id}:${hid}~${cid}`,
              mangaId: params.id,
              sourceId: p.id,
              chapterNumber: num,
              ...(Number.isFinite(Number(row.volume)) && Number(row.volume) > 0 ? { volumeNumber: Number(row.volume) } : {}),
              title,
              language: row.language || p.language || 'en',
              publishDate: parsePublishDate(row)
            };
          })
          .sort((a, b) => b.chapterNumber - a.chapterNumber);
      }

      if (action === 'pages') {
        const match = new RegExp('^' + p.id + ':([a-z0-9]{1,24})~(\\d{1,12})$', 'i').exec(params.id || '');
        if (!match) throw sourceError('Invalid Comix chapter identity', 400);
        const [, hid, chapterId] = match;
        const data = await apiGet('/chapters/' + chapterId);
        const rawPages = Array.isArray(data?.pages?.items)
          ? data.pages.items
          : Array.isArray(data?.pages)
            ? data.pages
            : [];
        if (!rawPages.length || rawPages.length > 600) {
          throw sourceError('No public reading manifest');
        }
        const baseUrl = data?.pages?.baseUrl || p.website;
        const pages = rawPages.map((img, index) => {
          const url = httpsURL((typeof img === 'string' ? img : img?.url) || '', baseUrl);
          if (!url) throw sourceError('Invalid Comix page URL');
          return { index, url };
        });
        const credits = [{ name: p.name || 'Comix', url: p.website || 'https://comix.to/' }];
        if (data?.group?.name) {
          credits.push({
            name: strip(data.group.name),
            url: httpsURL(data.url || '/title/' + hid, p.website) || 'https://comix.to/'
          });
        }
        return {
          chapterId: params.id,
          pages,
          credits
        };
      }

      throw sourceError('Unsupported Comix operation', 400);
    }
  };
}
