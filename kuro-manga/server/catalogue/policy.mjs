import '../ensure-dist.mjs';
import { existsSync, readFileSync } from 'node:fs';
import connections from './connections.mjs';
const distRegistryUrl=new URL('../../dist/provider-registry.json',import.meta.url);
const fallbackRegistryUrl=new URL('../../web-export/provider-registry.json',import.meta.url);
export const registry=JSON.parse(readFileSync(existsSync(distRegistryUrl)?distRegistryUrl:fallbackRegistryUrl,'utf8'));
const COMMON_IMAGE_HOSTS=[
 'uploads.mangadex.org','imgsrv5.com','cdn.readdetectiveconan.com','planeptune.us','compsci88.com',
 'scans.lastation.us','temp.compsci88.com','hot.planeptune.us','official.lowee.us','gg.asuracomic.net',
 'cdn.asurascans.com','storage.asurascans.com','s4.anilist.co','cdn.myanimelist.net',
 'media.kitsu.app','cdn.mangaupdates.com','i0.wp.com','i1.wp.com','i2.wp.com','i3.wp.com',
 'blogger.googleusercontent.com','files.catbox.moe','c.mng1.lol'
];
const extraImages={
 guya:['guya.cubari.moe'],dynasty:['dynasty-scans.com'],manhuaplus:['cdn.manhuaplus.com'],galaxydegenscans:['gdscans.com'],
 lhtranslation:['lhtranslation.net'],madarascans:['madarascans.net'],tritiniascans:['tritinia.org','files.catbox.moe'],ksgroup:['ksgroupscans.com'],
 '3asq':['3asq.online'],tortuga:['c.mng1.lol','tortugaceviri.com'],
 asurascans:['gg.asuracomic.net','cdn.asurascans.com','storage.asurascans.com','asurascans.com'],
 mangaread:['www.mangaread.org','mangaread.org'],mgeko:['imgsrv5.com'],mangapill:['cdn.readdetectiveconan.com'],
 mangakatana:Array.from({length:99},(_,i)=>'i'+(i+1)+'.mangakatana.com'),
 weebcentral:['scans.lastation.us','temp.compsci88.com','hot.planeptune.us','official.lowee.us','compsci88.com','planeptune.us'],
 mangadex:['uploads.mangadex.org'],mangadraft:['www.mangadraft.com','mangadraft.com','img.mangadraft.com'],anilist:['s4.anilist.co'],jikan:['cdn.myanimelist.net'],kitsu:['media.kitsu.app'],mangaupdates:['cdn.mangaupdates.com']
};
const apis={guya:['guya.cubari.moe'],anilist:['graphql.anilist.co'],jikan:['api.jikan.moe'],shikimori:['shikimori.io','shikimori.one'],kitsu:['kitsu.io'],mangaupdates:['api.mangaupdates.com'],mangabaka:['api.mangabaka.org'],mangadex:['api.mangadex.org'],mangadraft:['www.mangadraft.com','mangadraft.com'],mangaread:['www.mangaread.org','mangaread.org'],mgeko:['www.mgeko.cc','mgeko.cc'],mangapill:['mangapill.com','www.mangapill.com'],mangakatana:['mangakatana.com','www.mangakatana.com'],weebcentral:['weebcentral.com','www.weebcentral.com'],webtoon:['www.webtoons.com','m.webtoons.com','webtoons.com']};
export const installedProviders=registry.providers.filter(x=>x.adapter);
function safeUrl(website){
 if(!website||typeof website!=='string')return null;
 try{const u=new URL(website);return u.protocol==='https:'?u:null;}catch{return null;}
}
export function providerFor(id){
 const found=registry.providers.find(x=>x.id===id);
 if(!found)throw Object.assign(new Error('Unknown provider'),{status:404});
 const conn=connections[id]||{};
 const website=conn.website||found.website||`https://${id}.kuro-federated.invalid/`;
 return {...found,website,seriesPath:id==='madarascans'?'/series/':'/manga/',chapterPattern:id==='madarascans'?'^/[a-z0-9-]+-chapter-[0-9.-]+/$':undefined,...conn};
}
export function textPolicy(id){
 const p=providerFor(id),u=safeUrl(p.website),host=u?u.hostname:null,bare=host?host.replace(/^www\./,''):null;
 const dynamicHosts=bare?[host,bare,'www.'+bare,'api.'+bare,'cdn.'+bare]:[];
 const hosts=[...new Set([...(apis[id]||[]),...(p.textHosts||[]),...dynamicHosts,'api.mangadex.org'])];
 return {hosts,referer:p.adapter==='metadata'||!u?undefined:u.origin+'/',hxRequest:id==='weebcentral',preferIPv6:id==='comix'};
}
export function imagePolicy(id){
 const p=providerFor(id),u=safeUrl(p.website),host=u?u.hostname:null,bare=host?host.replace(/^www\./,''):null;
 const dynamicHosts=bare?[host,bare,'www.'+bare,'cdn.'+bare,'img.'+bare,'media.'+bare,'storage.'+bare,'s1.'+bare,'s2.'+bare,'s3.'+bare]:[];
 return {hosts:[...new Set([...(extraImages[id]||[]),...(p.imageHosts||[]),...dynamicHosts,...COMMON_IMAGE_HOSTS])],allowPublicHost:id==='comix',referer:(u&&id!=='comix')?u.href:undefined,inferMime:['weebcentral','mangakatana','comix'].includes(id)||p.inferMime===true};
}
export function licensingAllowed(id,usage=process.env.CATALOG_USAGE||''){
 return id==='mangabaka'?usage!=='commercial':id==='mangadex'?!['commercial','licensed'].includes(usage):true;
}
