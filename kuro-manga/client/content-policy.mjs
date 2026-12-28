// Content policy: blocks explicit hentai providers by default while allowing all
// normal, suggestive, and mature manga/manhwa, and letting the user unlock any
// restricted manga or provider on demand.
import {blockedMangaIds,blockedChapterIds,blockedProviderIds} from './content-denylist.mjs';
export const CONTENT_POLICY_VERSION='strict-1';
export const CONTENT_MESSAGE='This title is restricted by default content filters. You can enable restricted manga below to view it.';
export const RATING_TTL_MS=86400000;
export const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const ANILIST_FIELDS='id idMal type isAdult title { english romaji native } description(asHtml:false) coverImage { large } status genres tags { name isAdult } averageScore staff(perPage:3) { edges { role node { name { full } } } }';

const ALLOW_RESTRICTED_KEY='kuro:allow-restricted';
const UNLOCKED_MANGA_KEY='kuro:unlocked-manga';

export function isRestrictedAllowed(){
 try{return typeof localStorage!=='undefined'&&localStorage.getItem(ALLOW_RESTRICTED_KEY)==='true';}catch{return false;}
}
export function setRestrictedAllowed(enabled){
 try{
  if(typeof localStorage!=='undefined'){
   localStorage.setItem(ALLOW_RESTRICTED_KEY,enabled?'true':'false');
   if(typeof window!=='undefined')window.dispatchEvent(new Event('kuro:restricted-policy-changed'));
  }
 }catch{}
}
export function isMangaUnlocked(id){
 if(!id)return false;
 if(isRestrictedAllowed())return true;
 try{
  if(typeof localStorage==='undefined')return false;
  const list=JSON.parse(localStorage.getItem(UNLOCKED_MANGA_KEY)||'[]');
  return Array.isArray(list)&&list.includes(String(id).toLowerCase());
 }catch{return false;}
}
export function unlockManga(id){
 if(!id)return;
 try{
  if(typeof localStorage!=='undefined'){
   const list=new Set(JSON.parse(localStorage.getItem(UNLOCKED_MANGA_KEY)||'[]'));
   list.add(String(id).toLowerCase());
   localStorage.setItem(UNLOCKED_MANGA_KEY,JSON.stringify([...list]));
   if(typeof window!=='undefined')window.dispatchEvent(new Event('kuro:restricted-policy-changed'));
  }
 }catch{}
}

const normalize=value=>String(value||'').normalize('NFKC').replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').toLowerCase().replace(/[_-]/g,' ').replace(/\s+/g,' ').trim();

const ADULT_RATINGS=new Set([
 'erotica',
 'pornographic',
 'pornography',
 'hentai',
 'suggestive',
 'adult',
 '18+',
 'r18',
 'r 18',
 'nsfw',
 'smut',
 'ecchi',
 'mature'
]);

const SAFE_ADULT_PHRASES=/\b(?:adult\s+cast|young\s+adult(?:\s+fiction)?|mature\s+protagonist)\b/i;

export function isAdultGenreLabel(value){
 const text=normalize(value);
 if(!text)return false;
 if(SAFE_ADULT_PHRASES.test(text))return false;
 return /\b(?:hentai|porn(?:ographic|ography)?|erotica|erotic|smut|ecchi|adult|mature|nsfw|sexual\s*violence|nudity|fetish|incest|gore|borderline\s*h|lemon)\b/.test(text)||
  /(?:^|\s)(?:18\s*[+＋]|r\s*[-ー]?\s*18)(?:\s|$)/.test(text)||
  /エロ|成人向け|성인|色情/.test(text);
}

export function isAdultText(value){
 const text=normalize(value);
 if(!text)return false;
 return /\b(?:hentai|nhentai|hitomi|exhentai|porn(?:ographic|ography)?|erotica|smut|nsfw|ecchi|uncensored|sex\s+toy|toy\s+reviews|masochist(?:ic)?|sadistic\s+ceo|bizarre\s+way\s+of\s+loving|aphrodisiac|succubus|brothel|futanari|netorare|cuckold|orgasm|lewd|incest)\b/.test(text)||
  /(?:^|\s)(?:18\s*[+＋]|r\s*[-ー]?\s*18)(?:\s|$)/.test(text)||
  /エロ漫画|成人向け|성인웹툰/.test(text);
}

export function isAdultContent(item){
 if(!item||typeof item!=='object')return false;
 if(item.isAdult===true||item.nsfw===true||item.is_nsfw===true)return true;
 const a=item.attributes||{};
 if(a.isAdult===true||a.nsfw===true)return true;
 const provider=String(item.sourceId||'').toLowerCase();
 const id=String(item.id||'');
 if(provider&&id&&blockedProviderIds.includes(provider))return true;
 if(id&&blockedMangaIds.includes(id.toLowerCase()))return true;
 const rating=normalize(item.contentRating??item.content_rating??a.contentRating??a.content_rating??'');
 if(rating&&rating!=='safe'&&ADULT_RATINGS.has(rating))return true;
 const tagList=[
  ...(Array.isArray(item.genres)?item.genres:[]),
  ...(Array.isArray(item.tags)?item.tags:[]),
  ...(Array.isArray(item.themes)?item.themes:[]),
  ...(Array.isArray(item.demographics)?item.demographics:[]),
  ...(Array.isArray(a.tags)?a.tags:[])
 ];
 for(const t of tagList){
  if(!t)continue;
  if(typeof t==='string'){
   if(isAdultGenreLabel(t))return true;
  }else if(typeof t==='object'){
   if(t.isAdult===true||t.attributes?.isAdult===true)return true;
   const label=t.name||t.title||t.slug;
   if(typeof label==='string'&&isAdultGenreLabel(label))return true;
   if(t.attributes?.name&&typeof t.attributes.name==='object'){
    if(Object.values(t.attributes.name).some(v=>typeof v==='string'&&isAdultGenreLabel(v)))return true;
   }
  }
 }
 const titles=[
  item.title,
  ...(Array.isArray(item.altTitles)?item.altTitles:[]),
  ...(Array.isArray(item.alt_titles)?item.alt_titles:[]),
  ...(a.title&&typeof a.title==='object'?Object.values(a.title):[]),
  ...(Array.isArray(a.altTitles)?a.altTitles.flatMap(x=>x&&typeof x==='object'?Object.values(x):[]):[])
 ].filter(v=>typeof v==='string');
 if(titles.some(isAdultText))return true;
 const desc=typeof item.description==='string'?item.description:typeof item.synopsis==='string'?item.synopsis:a.description&&typeof a.description==='object'?Object.values(a.description).find(v=>typeof v==='string'):'';
 if(desc&&isAdultText(desc))return true;
 return false;
}

export function forbiddenLabel(value){
 if(isRestrictedAllowed())return false;
 return isAdultGenreLabel(value);
}
const labelDenied=value=>forbiddenLabel(value);
export function forbiddenText(value){
 if(isRestrictedAllowed())return false;
 return isAdultText(value);
}
const decision=(allowed,reason,evidence)=>({allowed,reason,version:CONTENT_POLICY_VERSION,...evidence?{evidence}:{}});
const names=value=>value&&typeof value==='object'&&!Array.isArray(value)?Object.values(value).filter(v=>typeof v==='string'):[];
export const blockedIdentity=(provider,id,chapter)=>{
 if(isRestrictedAllowed()||isMangaUnlocked(id))return false;
 return blockedProviderIds.includes(provider)||blockedMangaIds.includes(String(id).toLowerCase())||!!chapter&&blockedChapterIds.includes(String(chapter).toLowerCase());
};
export function classifyMangaDex(raw,options={}){
 const a=raw?.attributes;
 if(!raw?.id||!a)return decision(false,'missing-attributes');
 if(options?.allowAdult||isRestrictedAllowed()||isMangaUnlocked('mangadex-'+String(raw.id).toLowerCase()))return decision(true,'user-enabled-restricted','mangadex:user-enabled');
 if(normalize(a.contentRating||'safe')!=='safe')return decision(false,'adult-rating');
 if(Array.isArray(a.tags)&&a.tags.some(tag=>names(tag?.attributes?.name).some(labelDenied)))return decision(false,'adult-tag');
 if(names(a.title).some(forbiddenText))return decision(false,'adult-title');
 if(isAdultContent(raw))return decision(false,'adult-content');
 return decision(true,'safe-rating','mangadex:contentRating='+(a.contentRating||'safe'));
}
export function classifyAniList(raw,options={}){
 if(!raw?.id)return decision(false,'missing-id');
 if(options?.allowAdult||isRestrictedAllowed()||isMangaUnlocked('anilist-'+raw.id))return decision(true,'user-enabled-restricted','anilist:user-enabled');
 if(raw.isAdult===true)return decision(false,'adult-flag');
 if(Array.isArray(raw.genres)&&raw.genres.some(x=>typeof x==='string'&&labelDenied(x)))return decision(false,'adult-genre');
 if(Array.isArray(raw.tags)&&raw.tags.some(t=>t?.isAdult===true||(typeof t?.name==='string'&&labelDenied(t.name))))return decision(false,'adult-tag');
 if(names(raw.title).some(forbiddenText))return decision(false,'adult-title');
 if(isAdultContent(raw))return decision(false,'adult-content');
 return decision(true,'non-hentai-rating','anilist:allowed');
}
export function classifyCandidate(item,options={}){
 if(!item||typeof item!=='object')return decision(false,'missing-item');
 const provider=String(item.sourceId||'').toLowerCase(),id=String(item.id||'');
 if(options?.allowAdult||isRestrictedAllowed()||isMangaUnlocked(id))return decision(true,'user-enabled-restricted',`${provider||'catalogue'}:user-enabled`);
 if(blockedIdentity(provider,id))return decision(false,'moderation-block');
 if(isAdultContent(item))return decision(false,'adult-content');
 return decision(true,'safe-rating',`${provider||'catalogue'}:allowed`);
}
export function providerContentPolicy(provider){
 if(!provider||typeof provider.id!=='string'||!provider.id)return {state:'blocked',reason:'adult-source',version:CONTENT_POLICY_VERSION};
 if(isRestrictedAllowed())return {state:'eligible',reason:'supported-rating-contract',version:CONTENT_POLICY_VERSION};
 if(blockedProviderIds.includes(provider.id))return {state:'blocked',reason:'moderation-block',version:CONTENT_POLICY_VERSION};
 if(forbiddenText(provider.name)||forbiddenText(provider.id))return {state:'blocked',reason:'adult-source',version:CONTENT_POLICY_VERSION};
 return {state:'eligible',reason:'supported-rating-contract',version:CONTENT_POLICY_VERSION};
}
export function policyProvider(provider){
 const contentPolicy=providerContentPolicy(provider);
 return {...provider,contentPolicy,available:provider.available!==false&&contentPolicy.state==='eligible'};
}
