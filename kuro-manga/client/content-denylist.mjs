// Deployment-owner moderation only. Add canonical IDs here to quarantine a
// mislabelled title/chapter/provider, then build and redeploy the whole source.
// Entries can only deny content; they never relax required rating evidence.
export const blockedMangaIds=Object.freeze([]); // e.g. mangadex-<UUID>, anilist-<number>
export const blockedChapterIds=Object.freeze([]); // e.g. mangadex:<UUID>
export const blockedProviderIds=Object.freeze([
  'toonily','toonilyme','apcomics','apollcomics','arbxcomix','bymichiscan',
  'cafecomyaoi','chochox','cucumbermanga','darkroomfansub','dojingnet',
  'euphoriascan','gedecomix','hipercool','hm2d','inkapk','kanzenin',
  'komiktap','kumapoi','kumopoi','lilymanga','mangacrazy','mangaforfreecom',
  'mangaforfreenet','mangago','mangagofun','mangasusu','manhwadesu',
  'manhwahub','manhwahubto','manytooncom','mimi','moondaisyscans',
  'octopusmanga','orchisasia','otascans','paritehaber','petrotechsociety',
  'portalyaoi','sektekomik','seraphicdeviltry','yaoihub','yaoiscan',
  'yurimoonsub','yurionline','nhentai','hitomi','exhentai','e-hentai',
  'hentairead','manhwa18','manga18','18comic','jmcomic','wnacg','luscious',
  'pururin','tsumino','imhentai','asmhentai','rule34',
  'bakai','crotpedia','cutiecomics','damconuong','ghostoon','hanamiheaven',
  'kingcomix','kombatch','lxmangaorgunoriginal','mitaku','newmanhwa',
  'ortegascans','revistasequadrinhos','sasangeyou','thienthaitruyen',
  'tooncubus','toonztoonx','xlecx','xyzcomics','zettahq'
]);

