import { fetchPublic } from './catalogue/transport.mjs';
import { safeProxyType } from './security.mjs';

const hosts = ['mangaread.org', 'mgeko.cc', 'imgsrv5.com', 'api.mangaupdates.com', 'cdn.mangaupdates.com', 'mangakatana.com', 'mangapill.com', 'cdn.readdetectiveconan.com', 'webtoons.com', 'webtoon-phinf.pstatic.net', 'swebtoon-phinf.pstatic.net', 'kitsu.io', 'media.kitsu.app', 'weebcentral.com', 'planeptune.us', 'compsci88.com', 'uploads.mangadex.org'];

export function permitted(url) {
  return url.protocol === 'https:' && !url.username && !url.password &&
    (!url.port || url.port === '443') &&
    hosts.some(host => url.hostname === host || url.hostname.endsWith(`.${host}`));
}

export async function proxy(req, res, url) {
  const raw = url?.searchParams?.get('url') || '';
  let target;
  try { target = new URL(raw); } catch { target = null; }
  if (!target || !permitted(target) || target.hostname === 'uploads.mangadex.org' || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end('Strict content rules require an approved manga. Use KURO catalogue delivery.');
    return;
  }
  try {
    const refererHost = target.hostname.includes('imgsrv5') || target.hostname.includes('mgeko') ? 'https://www.mgeko.cc/'
      : target.hostname.includes('readdetectiveconan') || target.hostname.includes('mangapill') ? 'https://mangapill.com/'
      : target.hostname.includes('pstatic.net') || target.hostname.includes('webtoons') ? 'https://www.webtoons.com/'
      : target.hostname.includes('planeptune') || target.hostname.includes('compsci88') || target.hostname.includes('weebcentral') ? 'https://weebcentral.com/'
      : target.origin + '/';
    const upstream = await fetchPublic(target.href, { hosts: [target.hostname], referer: refererHost, hxRequest: target.hostname.includes('weebcentral') }, { timeoutMs: 6000 });
    const ctype = String(upstream.headers['content-type'] || 'text/plain; charset=utf-8');
    const outType = /^application\/json/i.test(ctype) ? 'application/json; charset=utf-8' : /^text\/html/i.test(ctype) ? 'text/plain; charset=utf-8' : safeProxyType(ctype);
    res.writeHead(200, { 'Content-Type': outType, 'Cache-Control': 'public, max-age=120', 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : upstream.body);
  } catch (err) {
    res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(err.message || 'Upstream unavailable');
  }
}
