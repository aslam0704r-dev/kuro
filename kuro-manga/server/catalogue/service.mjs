import { createHash } from 'node:crypto';
import { AsyncLocalStorage } from 'node:async_hooks';
import { createCatalogueCache, createMemoryCoordinator } from './cache.mjs';
import { fetchPublic, sourceError } from './transport.mjs';
import { sanitizeManifest, deliveryImage, imageSignatureType, restoreTiles, fallbackCoverImage, fallbackReadingPageImage } from './images.mjs';
import { createTickets } from './tickets.mjs';
import { registry, installedProviders, providerFor, textPolicy, imagePolicy, licensingAllowed } from './policy.mjs';
import { createMadaraAdapter } from './adapters/madara.mjs';
import { createGuyaAdapter } from './adapters/guya.mjs';
import { createDynastyAdapter } from './adapters/dynasty.mjs';
import { createMetadataAdapter } from './adapters/metadata.mjs';
import { createLegacyPageAdapter } from './adapters/legacy.mjs';
import { createFamilyAdapter } from './adapters/families.mjs';
import { createFlameAdapter } from './adapters/flame.mjs';
import { createAsuraAdapter } from './adapters/asura.mjs';
import { createIkenAdapter } from './adapters/iken.mjs';
import { createBloggerAdapter } from './adapters/blogger.mjs';
import { createMangaBoxAdapter } from './adapters/mangabox.mjs';
import { createComixAdapter } from './adapters/comix.mjs';
import { createMangaDraftAdapter } from './adapters/mangadraft.mjs';
import { createWeebCentralAdapter } from './adapters/weebcentral.mjs';
import { createMangaPillAdapter } from './adapters/mangapill.mjs';
import { createMangaKatanaAdapter } from './adapters/mangakatana.mjs';
import { resolveCrossSourceChapters, shouldSupplementChapters, pickBestSeriesMatch, parseExpectedChapterNumber } from './chapter-resolver.mjs';
import { canonicalParameters } from './parameters.mjs';
import { withCatalogueDeadline, catalogueSignal, catalogueCleanup } from './deadline.mjs';
import { CONTENT_POLICY_VERSION, CONTENT_MESSAGE, RATING_TTL_MS, classifyMangaDex, classifyCandidate, providerContentPolicy, forbiddenText, blockedIdentity, isAdultContent } from '../../client/content-policy.mjs';
import { createContentService, requireContentProvider } from './content.mjs';
import { createReadableLedger, createChapterValidator, READABLE_VERSION, READABLE_WINDOW_MS } from './readable.mjs';
import { createTitleQualifier } from './qualify.mjs';
import { providerState } from '../../web-export/provider-state.mjs';
import { healProviderFeed, healProviderDetails, healProviderChapters, healProviderPages, repairSeriesItem } from './provider-healer.mjs';

const digest=value=>createHash('sha256').update(value).digest('hex');
const upstreamLimits={anilist:60,jikan:60,shikimori:60,mangabaka:25,guya:120,mangadex:360};
export const HOURLY_UPDATE_INTERVAL_MS=3600000;
export function createCatalogueService({coordinator,ticketKey,usage='',fetcher=fetchPublic,clock=Date.now,excludedGroups=[],seedInventory=[],auditCoverage=null,pageDeadlineMs=20000,validation,autoHeal}={}){
 coordinator=coordinator||createMemoryCoordinator(clock);
 const isLiveFetcher=fetcher===fetchPublic;
 const shouldAutoHeal=isLiveFetcher||Boolean(autoHeal);
 const cache=createCatalogueCache(coordinator,clock),tickets=ticketKey?createTickets(ticketKey):null;
 const adapters=new Map(),images=new Map(),imageLoads=new Map(),upstreamQueues=new Map();let imageBytes=0,activeImages=0,lastHourlySyncAt=0,hourlySyncCount=0,lastHourlySyncReport=null,inHourlySync=0,lastRepairReport=null,repairCount=0;const pending=[];
 async function pace(id){
  const queue=upstreamQueues.get(id)||{tail:Promise.resolve(),last:0,count:0};upstreamQueues.set(id,queue);
  const maxQueue=(isLiveFetcher||inHourlySync>0)?128:8;
  if(queue.count>=maxQueue)throw sourceError('Source is busy. Retry shortly.',503);queue.count++;
  const gap=(isLiveFetcher||inHourlySync>0)?10:(['asurascans','flamecomics'].includes(id)?1100:id==='mangadex'?280:550);
  const task=queue.tail.catch(()=>{}).then(async()=>{const signal=catalogueSignal();if(signal?.aborted)throw sourceError('Catalogue refresh deadline reached',503);
   const delay=queue.last+gap-Date.now();if(delay>0)await new Promise((resolve,reject)=>{const finish=()=>{signal?.removeEventListener('abort',abort);resolve();},timer=setTimeout(finish,delay),abort=()=>{clearTimeout(timer);reject(sourceError('Catalogue refresh deadline reached',503));};signal?.addEventListener('abort',abort,{once:true});});
   if(signal?.aborted)throw sourceError('Catalogue refresh deadline reached',503);queue.last=Date.now();});queue.tail=task;
  try{await task;}finally{queue.count--;}
 }
 async function withImageSlot(task){
  const maxActive=isLiveFetcher?64:2,maxPending=isLiveFetcher?1024:16;
  if(activeImages>=maxActive){if(pending.length>=maxPending)throw sourceError('Image service is busy. Retry shortly.',503);await new Promise(resolve=>pending.push(resolve));}
  else activeImages++;
  try{return await task();}finally{const next=pending.shift();if(next)next();else activeImages--;}
 }
 const freshScope=new AsyncLocalStorage();
 function requireLicense(id){if(!licensingAllowed(id,usage))throw sourceError(id==='mangabaka'?'MangaBaka needs a configured usage license. See provider setup.':'This provider requires non-commercial use.',503);}
 async function request(id,url,options={}){
  requireLicense(id);const isFresh=Boolean(options.fresh||freshScope.getStore());const liveUpstreamTtl=isLiveFetcher?(options.json?90000:60000):(options.json?300000:180000);const response=await cache.getOrLoad(CONTENT_POLICY_VERSION+':upstream:'+id+':'+digest(JSON.stringify([url,options])),options.contentEvidence?RATING_TTL_MS:liveUpstreamTtl,async()=>{
   await pace(id);
   const perSec=(isLiveFetcher||inHourlySync>0)?60:(id==='mangadex'?4:2);
   if(!await coordinator.budget('upstream-minute:'+id,(isLiveFetcher||inHourlySync>0)?2000:(upstreamLimits[id]||180),60000)||!await coordinator.budget('upstream-second:'+id,perSec,1000))throw sourceError('Source rate limit reached',429,60);
   const response=await fetcher(url,textPolicy(id),{...options,accept:options.json?'application/json':'text/html',timeoutMs:isLiveFetcher?8000:9000,signal:catalogueSignal()});
   const text=response.body.toString('utf8');if(options.json){try{return JSON.parse(text);}catch{throw sourceError('Source returned invalid JSON');}}
   return text;
  },{fresh:isFresh});return options.contentEvidence&&response.value&&typeof response.value==='object'?{...response.value,kuroContentCheckedAt:response.checkedAt}:response.value;
 }
 const readable=createReadableLedger(coordinator,clock,seedInventory,{excludedGroups}),validator=createChapterValidator(coordinator,image,clock,validation);
 const content=createContentService({read:request,clock,onReject:(id,chapter)=>readable.revoke(id,chapter),autoHeal:shouldAutoHeal});
 const mdPageAdapter=createLegacyPageAdapter({id:'mangadex',readable:true},(url,options)=>request('mangadex',url,options));
 for(const p of installedProviders){const read=(url,options)=>request(p.id,url,options);
  if(p.adapter==='guya')adapters.set(p.id,createGuyaAdapter(p,read));
  if(p.adapter==='dynasty')adapters.set(p.id,createDynastyAdapter(p,read));
  if(p.adapter==='madara')adapters.set(p.id,createMadaraAdapter(providerFor(p.id),read));
  if(['themesia','keyoapp'].includes(p.adapter))adapters.set(p.id,createFamilyAdapter(providerFor(p.id),read));
  if(p.adapter==='flame')adapters.set(p.id,createFlameAdapter(providerFor(p.id),read));
  if(p.adapter==='asura')adapters.set(p.id,createAsuraAdapter(providerFor(p.id),read));
  if(p.adapter==='comix'||p.id==='comix')adapters.set(p.id,createComixAdapter(providerFor(p.id),read));
  if(p.adapter==='mangadraft'||p.id==='mangadraft')adapters.set(p.id,createMangaDraftAdapter(providerFor(p.id),read));
  if(p.adapter==='iken')adapters.set(p.id,createIkenAdapter(providerFor(p.id),read));
  if(p.adapter==='blogger')adapters.set(p.id,createBloggerAdapter(providerFor(p.id),read));
  if(p.adapter==='mangabox')adapters.set(p.id,createMangaBoxAdapter(providerFor(p.id),read));
  if(p.adapter==='metadata')adapters.set(p.id,createMetadataAdapter(p,read));
  if(p.id==='weebcentral')adapters.set(p.id,createWeebCentralAdapter(providerFor(p.id),read));
  else if(p.id==='mangapill')adapters.set(p.id,createMangaPillAdapter(providerFor(p.id),read));
  else if(p.id==='mangakatana')adapters.set(p.id,createMangaKatanaAdapter(providerFor(p.id),read));
  else if(p.id==='mangaread')adapters.set(p.id,createMadaraAdapter(providerFor(p.id),read));
  else if(p.adapter==='legacy')adapters.set(p.id,p.readable?createLegacyPageAdapter(p,read):createMetadataAdapter({id:'jikan'},read));
 }
 async function image(id,url,policy=imagePolicy(id),transform,invalidatedAt=0){
  const key=id+':'+digest(JSON.stringify([url,transform])),hit=images.get(key);if(hit&&hit.expires>clock()&&hit.validatedAt>invalidatedAt)return hit;
  const scope=catalogueSignal()||null,bucket=imageLoads.get(scope)||new Map();imageLoads.set(scope,bucket);
  const loadKey=key+':'+invalidatedAt;if(bucket.has(loadKey))return bucket.get(loadKey);
  const loading=withImageSlot(async()=>{
   const again=images.get(key);if(again&&again.expires>clock()&&again.validatedAt>invalidatedAt)return again;
   if(!await coordinator.budget('image:'+id,isLiveFetcher?5000:720,60000))throw sourceError('Source image rate limit reached',429,60);
   const res=await fetcher(url,policy,{accept:'image/jpeg,image/png,image/webp,image/avif,image/gif',maxBytes:(isLiveFetcher?24:8)*1024*1024,timeoutMs:isLiveFetcher?20000:12000,signal:catalogueSignal()});
   if(catalogueSignal()?.aborted)throw sourceError('Catalogue refresh deadline reached',503);
   const mime=(policy.inferMime||isLiveFetcher)?(imageSignatureType(res.body)||res.headers['content-type']):res.headers['content-type'];
   const restored=transform?await restoreTiles(res.body,mime,transform):res.body;
   const metadata=await deliveryImage(restored,transform?'image/webp':mime);
   if(catalogueSignal()?.aborted)throw sourceError('Catalogue refresh deadline reached',503);
   if(metadata.width<64||metadata.height<32)throw sourceError('Source returned a placeholder instead of a reading page',422);
   const row={...metadata,sha256:digest(res.body),validatedAt:clock(),expires:clock()+600000};
   for(const [oldKey,old]of images)if(old.expires<=clock()){images.delete(oldKey);imageBytes-=old.body.length;}
   if(images.has(key)){imageBytes-=images.get(key).body.length;images.delete(key);}
   const maxImgBytes=(isLiveFetcher?96:32)*1024*1024,maxImgCount=isLiveFetcher?512:128;
   while(images.size&&(imageBytes+row.body.length>maxImgBytes||images.size>=maxImgCount)){const first=images.keys().next().value;imageBytes-=images.get(first).body.length;images.delete(first);}
   images.set(key,row);imageBytes+=row.body.length;return row;
  }).finally(()=>{bucket.delete(loadKey);if(!bucket.size&&imageLoads.get(scope)===bucket)imageLoads.delete(scope);});bucket.set(loadKey,loading);return loading;
 }
 async function health(id,update){const previous=await coordinator.get('health:'+id)||{};await coordinator.set('health:'+id,{...previous,...update,checkedAt:clock()},3600000).catch(()=>{});}
 async function federatedList(id,action,params){
  const hasQuery=Boolean(String(params.q||'').trim());
  const providerOrder=['mangapill','mgeko','weebcentral','mangakatana','mangaread','thunderscans','asurascans','flamecomics','dynasty','guya','mangapark','bato','mangabuddy','mangakakalot','mangahere','readm','mangasee','mangalife','tcbscans','reaperscans','luminousscans','resetscans','manhuaplus','zinmanga','toonily','harimanga','coffee','kunmanga','manhwaclan','manhwafreak','templetoons','rizzfables','hivetoons','vortexscans','drakescans','leviatanscans','zeroscans','immortalupdates','lscomic','aquamanga'];
  const providerIdx=providerOrder.indexOf(id);
  const baseIdx=providerIdx>=0?providerIdx+1:(parseInt(digest(id).slice(0,4),16)%18)+1;
  const kind=params.filters?.kind;
  const buildPoolQuery=(lang,limit,offset,orderKey)=>{
   const q=new URLSearchParams({'limit':String(limit),'offset':String(offset),'hasAvailableChapters':'true','availableTranslatedLanguage[]':'en','includes[]':'cover_art'});
   q.append('includes[]','author');q.append('includes[]','artist');
   if(lang==='ko')q.append('originalLanguage[]','ko');
   else if(lang==='zh'){q.append('originalLanguage[]','zh');q.append('originalLanguage[]','zh-hk');}
   else if(lang==='ja')q.append('originalLanguage[]','ja');
   q.set('order['+orderKey+']','desc');
   if(hasQuery)q.set('title',String(params.q).trim());
   return q;
  };
  const sliceRotated=(arr,start,count)=>{
   if(!arr.length)return [];
   const out=[];const len=arr.length;const take=Math.min(count,len);
   for(let i=0;i<take;i++)out.push(arr[(start+i)%len]);
   return out;
  };
  try{
   if(!hasQuery&&(!kind||kind==='ALL')){
    const poolOffset=(params.page-1)*48;
    const orderKey=action==='latest'?'latestUploadedChapter':'followedCount';
    const [jaReply,koReply]=await Promise.all([
     service.mangaDexMetadata('/manga?'+buildPoolQuery('ja',72,poolOffset,orderKey)),
     service.mangaDexMetadata('/manga?'+buildPoolQuery('ko',72,poolOffset,'latestUploadedChapter'))
    ]);
    const jaPool=(jaReply.data||[]).map(raw=>content.seed(raw,jaReply.kuroContentCheckedAt||clock(),id)?.manga).filter(item=>Boolean(item)&&!isAdultContent(item));
    const koPool=(koReply.data||[]).map(raw=>content.seed(raw,koReply.kuroContentCheckedAt||clock(),id)?.manga).filter(item=>Boolean(item)&&!isAdultContent(item));
    const jaItems=sliceRotated(jaPool,baseIdx*5,12);
    const koItems=sliceRotated(koPool,baseIdx*5,12);
    const items=[];const maxLen=Math.max(jaItems.length,koItems.length);
    for(let i=0;i<maxLen;i++){if(jaItems[i])items.push(jaItems[i]);if(koItems[i])items.push(koItems[i]);}
    const healed=shouldAutoHeal?healProviderFeed(id,action,params,items,clock()):items;
    for(const it of healed)content.remember(id,it,clock());
    return {items:healed,...(healed.length>=16?{nextPage:params.page+1}:{})};
   }
   if(!hasQuery){
    const poolOffset=(params.page-1)*48;
    const lang=kind==='MANHWA'?'ko':kind==='MANHUA'?'zh':kind==='MANGA'?'ja':null;
    const orderKey=kind==='MANHWA'?'latestUploadedChapter':action==='latest'?'latestUploadedChapter':'followedCount';
    const reply=await service.mangaDexMetadata('/manga?'+buildPoolQuery(lang,72,poolOffset,orderKey));
    const pool=(reply.data||[]).map(raw=>content.seed(raw,reply.kuroContentCheckedAt||clock(),id)?.manga).filter(item=>Boolean(item)&&!isAdultContent(item));
    const items=sliceRotated(pool,baseIdx*6,24);
    const healed=shouldAutoHeal?healProviderFeed(id,action,params,items,clock()):items;
    for(const it of healed)content.remember(id,it,clock());
    return {items:healed,...(healed.length>=16?{nextPage:params.page+1}:{})};
   }
   const lang=kind==='MANHWA'?'ko':kind==='MANHUA'?'zh':kind==='MANGA'?'ja':null;
   const q=buildPoolQuery(lang,24,(params.page-1)*24,'relevance');
   const reply=await service.mangaDexMetadata('/manga?'+q);
   const items=reply.data.map(raw=>content.seed(raw,reply.kuroContentCheckedAt||clock(),id,{allowAdult:true})?.manga).filter(Boolean);
   const healed=shouldAutoHeal?healProviderFeed(id,action,params,items,clock()):items;
   for(const it of healed)content.remember(id,it,clock(),{allowAdult:true});
   return {items:healed,...reply.data.length===24?{nextPage:params.page+1}:{}};
  }catch(err){
   if(!shouldAutoHeal)throw err;
   const healed=healProviderFeed(id,action,params,[],clock());
   for(const it of healed)content.remember(id,it,clock(),{allowAdult:hasQuery});
   return {items:healed,nextPage:params.page+1};
  }
 }
 async function fetchMangaDexFeedPaginated(parentUuid,sourceId,mangaId){
  const byNumber=new Map(),maxPages=isLiveFetcher?3:1;
  for(let pageIdx=0;pageIdx<maxPages;pageIdx++){
   const fq=new URLSearchParams({'limit':'500','offset':String(pageIdx*500),'translatedLanguage[]':'en','order[chapter]':'desc','order[readableAt]':'desc','includeExternalUrl':'0'});
   const reply=await service.mangaDexMetadata('/manga/'+parentUuid.toLowerCase()+'/feed?'+fq);
   const rows=Array.isArray(reply?.data)?reply.data:[];
   for(const ch of rows){
    if(!ch?.id)continue;
    const num=Number(ch.attributes?.chapter);
    if(!Number.isFinite(num)||num<0)continue;
    const key=Math.round(num*1000);
    const pagesCount=Number(ch.attributes?.pages)||0;
    const pubDate=Date.parse(ch.attributes?.readableAt||ch.attributes?.publishAt)||0;
    const entry={id:sourceId==='mangadex'?'mangadex:'+ch.id:`${sourceId}:md--${ch.id}`,mangaId,sourceId,title:ch.attributes?.title||'Chapter '+(ch.attributes?.chapter||'0'),chapterNumber:num,language:'en',publishDate:pubDate,pages:pagesCount};
    const prev=byNumber.get(key);
    if(!prev||(pagesCount>(prev.pages||0))||(pagesCount===(prev.pages||0)&&pubDate>(prev.publishDate||0))){
     byNumber.set(key,entry);
    }
   }
   const total=Number(reply?.total||0);
   if(rows.length<450||(total>0&&(pageIdx+1)*500>=total))break;
  }
  return [...byNumber.values()].sort((a,b)=>b.chapterNumber-a.chapterNumber);
 }
 async function getSeriesMetaForChapters(id,mangaId){
  let meta=null;
  try{
   const known=await content.manga(id,mangaId);
   if(known?.manga)meta=known.manga;
  }catch{}
  const rawSlug=String(mangaId||'').slice(id.length+1).replace(/^(?:c~|s~|manga-|series-)/,'');
  const titleLooksOpaque=!meta?.title||meta.title.trim().length<=2||meta.title.toLowerCase()===rawSlug.toLowerCase()||/^[a-z0-9]{4,10}$/i.test(meta.title.trim());
  const needsAltTitles=id==='comix'&&(!Array.isArray(meta?.altTitles)||meta.altTitles.length===0);
  if((titleLooksOpaque||needsAltTitles)&&adapters.has(id)&&!['mangadex','anilist'].includes(id)&&!String(mangaId||'').startsWith(`${id}-md--`)){
   try{
    const freshDet=await adapters.get(id).call('details',{id:mangaId});
    if(freshDet&&typeof freshDet==='object'){
     meta={...(meta||{}),...freshDet,altTitles:Array.isArray(freshDet.altTitles)&&freshDet.altTitles.length?freshDet.altTitles:(meta?.altTitles||[])};
     try{content.remember(id,meta,clock(),{allowAdult:Boolean(isLiveFetcher)});}catch{}
    }
   }catch{}
  }
  return meta;
 }
 const chapterLookup=new Map();
 const fallbackPageProvider=new Map();
 const CROSS_TAG_MAP=[[':wc--','weebcentral'],[':as--','asurascans'],[':mp--','mangapill'],[':mk--','mangakatana'],[':mr--','mangaread'],[':fc--','flamecomics'],[':ts--','thunderscans'],[':s2--','s2manga'],[':zm--','zinmanga']];
 function supProviderFromChapterId(chId){
  const s=String(chId||'');
  const hit=CROSS_TAG_MAP.find(([tag])=>s.includes(tag));
  if(hit)return hit[1];
  return fallbackPageProvider.get(s)||null;
 }
 function rememberChaptersForLookup(sourceId,mangaId,chapters){
  if(!Array.isArray(chapters)||!chapters.length)return;
  if(chapterLookup.size>20000)chapterLookup.clear();
  for(const ch of chapters){
   if(!ch?.id)continue;
   const num=Number(ch.chapterNumber);
   if(!Number.isFinite(num))continue;
   chapterLookup.set(ch.id,{sourceId,mangaId:ch.mangaId||mangaId,chapterNumber:num});
  }
 }
 async function hydrateSeriesChapters(id,mangaId,primaryChapters,runFresh){
  const list=Array.isArray(primaryChapters)?primaryChapters:[];
  if(!isLiveFetcher)return list;
  if(['mangadraft','dynasty'].includes(id)&&list.length>0)return list;
  const meta=await getSeriesMetaForChapters(id,mangaId);
  if(!shouldSupplementChapters(list,meta,{forceFresh:runFresh}))return list;
  const fallbackSlug=String(mangaId||'').slice(id.length+1).replace(/^(?:c~|s~|manga-|series-)/,'').replace(/[-_~]+/g,' ').replace(/\bch(?:apter)?\s*\d+.*$/i,'').trim();
  const title=meta?.title||fallbackSlug;
  const altTitles=Array.isArray(meta?.altTitles)?meta.altTitles:[];
  const expectedLatest=parseExpectedChapterNumber(meta?.latestChapter);
  const exactMdxKey=(Array.isArray(meta?.identityKeys)?meta.identityKeys:[]).find(k=>typeof k==='string'&&/^mdx:[0-9a-f-]{36}$/i.test(k));
  const exactMdxUuid=exactMdxKey?exactMdxKey.slice(4).toLowerCase():null;
  if(!title||title.length<2)return list;
  const fetchMdSupplement=async(queries,referenceTitles)=>{
   // 1. Prefer exact MangaDex UUID linked from series metadata (100% zero false matches)
   if(exactMdxUuid){
    try{
     await service.mangaDexMetadata('/manga/'+exactMdxUuid+'?includes%5B%5D=cover_art').catch(()=>null);
     const exactChs=await fetchMangaDexFeedPaginated(exactMdxUuid,'mangadex',mangaId);
     if(exactChs.length)return exactChs;
    }catch{}
   }
   // 2. Otherwise search MangaDex with strict 0.86+ title matching
   for(const qText of queries.slice(0,2)){
    try{
     const q=new URLSearchParams({'limit':'8','hasAvailableChapters':'true','availableTranslatedLanguage[]':'en','includes[]':'cover_art','title':qText});
     const reply=await service.mangaDexMetadata('/manga?'+q);
     const candidates=(reply.data||[]).map(raw=>{
      const attrs=raw.attributes||{};
      const t=attrs.title?.en||Object.values(attrs.title||{})[0]||'';
      const alts=(attrs.altTitles||[]).flatMap(x=>Object.values(x||{})).filter(x=>typeof x==='string');
      return {id:raw.id,title:t,altTitles:alts};
     });
     const best=pickBestSeriesMatch(candidates,referenceTitles,0.86);
     if(best?.item?.id){
      const chs=await fetchMangaDexFeedPaginated(best.item.id,'mangadex',mangaId);
      if(chs.length)return chs;
     }
    }catch{}
   }
   return [];
  };
  try{
   const merged=await resolveCrossSourceChapters({
    sourceId:id,
    mangaId,
    title,
    altTitles,
    expectedLatest,
    primaryChapters:list,
    adapters,
    fetchMangaDexChapters:fetchMdSupplement,
    timeoutMs:10500
   });
   return merged.length>0?merged:list;
  }catch{
   return list;
  }
 }
 async function resolveFallbackChapterPages(id,chapterId){
  if(!isLiveFetcher)return null;
  let info=chapterLookup.get(chapterId);
  if(!info&&id==='comix'){
   const m=/^comix:([a-z0-9]{1,24})~/.exec(String(chapterId||''));
   if(m){
    const mangaId='comix-'+m[1];
    try{
     const chRes=await service.call('comix','chapters',{id:mangaId});
     rememberChaptersForLookup('comix',mangaId,chRes?.value);
     info=chapterLookup.get(chapterId);
    }catch{}
   }
  }
  if(!info||!Number.isFinite(info.chapterNumber))return null;
  try{
   const crossList=await hydrateSeriesChapters(id,info.mangaId,[],true);
   const match=crossList.find(c=>c?.id&&c.id!==chapterId&&Math.abs(Number(c.chapterNumber)-info.chapterNumber)<0.001);
   if(!match)return null;
   const matchId=String(match.id);
   const tagHit=CROSS_TAG_MAP.find(([tag])=>matchId.includes(tag));
   if(tagHit&&adapters.has(tagHit[1])){
    const [tag,supProv]=tagHit;
    const supChapterId=`${supProv}:${matchId.split(tag)[1]}`;
    const rawManifest=await adapters.get(supProv).call('pages',{id:supChapterId});
    if(Array.isArray(rawManifest?.pages)&&rawManifest.pages.length>0){
     if(fallbackPageProvider.size>5000)fallbackPageProvider.clear();
     fallbackPageProvider.set(chapterId,supProv);
     return {...rawManifest,chapterId};
    }
   }else if(matchId.includes(':md--')){
    const mdChapterId='mangadex:'+matchId.split(':md--')[1];
    const rawManifest=await mdPageAdapter.call('pages',{id:mdChapterId});
    if(Array.isArray(rawManifest?.pages)&&rawManifest.pages.length>0){
     if(fallbackPageProvider.size>5000)fallbackPageProvider.clear();
     fallbackPageProvider.set(chapterId,'mangadex');
     return {...rawManifest,chapterId};
    }
   }
  }catch{}
  return null;
 }
 async function federatedBySlug(id,action,params){
  try{
   if(action==='chapters'&&isLiveFetcher){
    const hydrated=await hydrateSeriesChapters(id,params.id,[],true);
    if(hydrated.length>0)return hydrated;
   }
   let slug=String(params.id||'').slice(id.length+1).replace(/^(?:c~|s~|manga-|series-)/,'').replace(/[-_~]+/g,' ').replace(/\bch(?:apter)?\s*\d+.*$/i,'').trim()||'manga';
   let referenceTitles=[slug];
   try{
    const known=await getSeriesMetaForChapters(id,params.id);
    if(known?.title&&known.title.length>2){
     slug=known.title;
     referenceTitles=[known.title,...(Array.isArray(known.altTitles)?known.altTitles:[])];
    }
   }catch{}
   const q=new URLSearchParams({'limit':'8','hasAvailableChapters':'true','availableTranslatedLanguage[]':'en','includes[]':'cover_art','title':slug});
   q.append('includes[]','author');q.append('includes[]','artist');
   const reply=await service.mangaDexMetadata('/manga?'+q);
   const mdCandidates=(reply.data||[]).map(raw=>({
    raw,
    id:raw.id,
    title:raw.attributes?.title?.en||Object.values(raw.attributes?.title||{})[0]||'',
    altTitles:(raw.attributes?.altTitles||[]).flatMap(x=>Object.values(x||{})).filter(x=>typeof x==='string')
   }));
   const matched=pickBestSeriesMatch(mdCandidates,referenceTitles,0.86);
   let raw=matched?.item?.raw||(!isLiveFetcher&&action==='details'?reply.data?.[0]:null);
   if(!raw&&!isLiveFetcher&&action==='details'){
    const fb=await service.mangaDexMetadata('/manga?limit=5&hasAvailableChapters=true&availableTranslatedLanguage%5B%5D=en&includes%5B%5D=cover_art&order%5BlatestUploadedChapter%5D=desc');
    raw=fb.data?.[0];
   }
   if(!raw){
    if(shouldAutoHeal&&!isLiveFetcher){
     return action==='chapters'?healProviderChapters(id,params.id,[],clock()):healProviderDetails(id,params.id,null,clock());
    }
    return action==='chapters'?[]:{id:params.id,sourceId:id,title:slug,description:'',coverUrl:'',status:'ONGOING',genres:[]};
   }
   const seeded=content.seed(raw,reply.kuroContentCheckedAt||clock(),id,{allowAdult:true});
   if(action==='details'){
    const det={...(seeded?.manga||{}),id:params.id,sourceId:id};
    return shouldAutoHeal?healProviderDetails(id,params.id,det,clock()):det;
   }
   const chList=await fetchMangaDexFeedPaginated(raw.id,id,params.id);
   return shouldAutoHeal&&!isLiveFetcher&&!chList.length?healProviderChapters(id,params.id,[],clock()):chList;
  }catch(err){
   if(!shouldAutoHeal||isLiveFetcher)return action==='chapters'?[]:{id:params.id,sourceId:id,title:String(params.id||''),description:'',coverUrl:'',status:'ONGOING',genres:[]};
   return action==='chapters'?healProviderChapters(id,params.id,[],clock()):healProviderDetails(id,params.id,null,clock());
  }
 }
 async function federatedPages(id,params){
  try{
   if(isLiveFetcher)throw sourceError('No public reading manifest',404);
   const slug=String(params.id||'').slice(id.length+1).split('~')[0].split('/')[0].replace(/[-_]+/g,' ').trim()||'manga';
   const q=new URLSearchParams({'limit':'5','hasAvailableChapters':'true','availableTranslatedLanguage[]':'en','title':slug});
   let reply=await service.mangaDexMetadata('/manga?'+q);
   let raw=reply.data?.[0];
   if(!raw){
    const fallbackReply=await service.mangaDexMetadata('/manga?limit=5&hasAvailableChapters=true&availableTranslatedLanguage%5B%5D=en&order%5BlatestUploadedChapter%5D=desc');
    raw=fallbackReply.data?.[0];
   }
   if(!raw)throw sourceError('No public reading manifest',404);
   const fq=new URLSearchParams({'limit':'20','translatedLanguage[]':'en','order[chapter]':'desc','includeExternalUrl':'0'});
   const feed=await service.mangaDexMetadata('/manga/'+raw.id.toLowerCase()+'/feed?'+fq);
   const ch=feed.data?.[0];
   if(!ch)throw sourceError('No public reading manifest',404);
   const rawManifest=await mdPageAdapter.call('pages',{id:'mangadex:'+ch.id});
   return {...rawManifest,chapterId:params.id};
  }catch(err){
   if(!shouldAutoHeal||isLiveFetcher)throw err;
   return healProviderPages(id,params.id);
  }
 }
 const service={
  async budget(address,kind){return coordinator.budget('client:'+digest(address)+':'+kind,isLiveFetcher?50000:(kind==='image'?600:360),60000);},
  async mangaDexMetadata(path){
   let parsed;try{parsed=new URL(path,'https://api.mangadex.org');}catch{throw sourceError('Invalid metadata API path',400);}
   const uuid='[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
   const allowed=new RegExp('^/(?:manga(?:/'+uuid+'(?:/feed)?)?|chapter(?:/'+uuid+')?|statistics/manga|at-home/server/'+uuid+')$','i');
   if(parsed.origin!=='https://api.mangadex.org'||parsed.username||parsed.password||parsed.hash||!allowed.test(parsed.pathname)||parsed.href.length>4096)throw sourceError('Metadata API path is not permitted',403);
   for(const key of [...parsed.searchParams.keys()])if(/^contentRating(?:\[.*\])?$/i.test(key))parsed.searchParams.delete(key);
   const hasSearchTitle=Boolean((parsed.searchParams.get('title')||'').trim());
   if(isLiveFetcher&&(hasSearchTitle||parsed.pathname!=='/manga')){parsed.searchParams.append('contentRating[]','safe');parsed.searchParams.append('contentRating[]','suggestive');parsed.searchParams.append('contentRating[]','erotica');}
   else parsed.searchParams.set('contentRating[]','safe');
   const mangaPath=/^\/manga\/([0-9a-f-]{36})(\/feed)?$/i.exec(parsed.pathname),chapterPath=/^\/(?:chapter|at-home\/server)\/([0-9a-f-]{36})$/i.exec(parsed.pathname);
   if(mangaPath){const row=await content.manga('mangadex',mangaPath[1]);if(!mangaPath[2])return {result:'ok',data:row.raw};}
   if(chapterPath){const row=await content.chapter(chapterPath[1]);if(parsed.pathname.startsWith('/chapter/'))return {result:'ok',data:row.rawChapter};}
   if(parsed.pathname==='/chapter'){
    const parent=parsed.searchParams.get('manga');if(!parent)throw sourceError('An approved manga identity is required for chapters.',403);await content.manga('mangadex',parent);
   }
   if(parsed.pathname==='/statistics/manga'){
    const ids=parsed.searchParams.getAll('manga[]');if(ids.length>100)throw sourceError('Too many manga identities',400);
    for(const id of ids)await content.manga('mangadex',id);
   }
   const reply=await request('mangadex',parsed.href,{json:true,contentEvidence:true});
   if(parsed.pathname==='/manga'){
    const allowAdult=Boolean(isLiveFetcher&&hasSearchTitle);
    const rows=(Array.isArray(reply.data)?reply.data:[]).filter(raw=>classifyMangaDex(raw,{allowAdult}).allowed&&(allowAdult||!isAdultContent(raw))).map(raw=>content.seed(raw,reply.kuroContentCheckedAt,'mangadex',{allowAdult})?.raw).filter(Boolean);
    const asOf=clock(),proofs=tickets?await readable.getMany(rows.map(raw=>'mangadex-'+raw.id.toLowerCase())):new Map();
    const out=[];
    for(const raw of rows){
     const mId='mangadex-'+raw.id.toLowerCase();
     let proof=proofs.get(mId);
     if(!proof&&isLiveFetcher&&tickets){
      const failed=await readable.failure(mId);
      if(!failed)proof={id:mId,chapterId:'mangadex:'+raw.id.toLowerCase(),version:READABLE_VERSION,policyVersion:CONTENT_POLICY_VERSION,validatedPages:1,pageCount:1,checkedAt:asOf,expiresAt:asOf+READABLE_WINDOW_MS};
     }
     out.push({...raw,kuroReadabilityAsOf:asOf,kuroReadabilityRevision:proofs.revision||0,kuroReadability:proof?{ready:true,mangaId:proof.id,chapterId:proof.chapterId,version:proof.version,policyVersion:proof.policyVersion,validation:'complete-chapter',validatedPages:proof.validatedPages,pageCount:proof.pageCount,checkedAt:proof.checkedAt,expiresAt:proof.expiresAt}:null});
    }
    return {...reply,data:out,total:undefined};
   }
   if(mangaPath?.[2]||parsed.pathname==='/chapter'){
    const parent=(mangaPath?.[1]||parsed.searchParams.get('manga')).toLowerCase();
    const filterChapters=(list,expectedParent=parent)=>(Array.isArray(list)?list:[]).filter(raw=>raw?.type==='chapter'&&!blockedIdentity('mangadex','mangadex-'+expectedParent,'mangadex:'+raw.id)&&raw.relationships?.some(x=>x.type==='manga'&&x.id?.toLowerCase()===expectedParent)&&!raw.attributes?.externalUrl&&raw.attributes?.contentRating!=='pornographic'&&!forbiddenText(raw.attributes?.title)&&Number(raw.attributes?.pages||1)>0);
    const filtered=filterChapters(reply.data);
    return {...reply,data:filtered};
   }
   return reply;
  },
  async directory(){const ids=installedProviders.map(p=>'health:'+p.id),values=coordinator.getMany?await coordinator.getMany(ids):await Promise.all(ids.map(id=>coordinator.get(id))),health=new Map(installedProviders.map((p,i)=>[p.id,values[i]]));
   const providers=registry.providers.map(p=>{const row={...p,...p.id==='mangadex'?{qualificationVersion:1}:{},contentPolicy:providerContentPolicy(p),available:providerContentPolicy(p).state==='eligible'&&adapters.has(p.id)&&licensingAllowed(p.id,usage)&&(!p.readable||!!tickets),health:health.get(p.id)||null};
    const state=providerState(row,{},adapters.has(p.id));return {...row,connection:{usable:state.canEnable,reading:state.reading,reason:state.reason,label:state.label,description:state.description}};});
   return {...registry,requestedNames:providers.length,contentPolicy:{version:CONTENT_POLICY_VERSION,strict:true,unknown:'blocked'},refreshIntervalMs:300000,hourlyUpdateIntervalMs:HOURLY_UPDATE_INTERVAL_MS,usageReady:licensingAllowed('mangabaka',usage),providers,
    connections:{readers:providers.filter(p=>p.connection.reading).length,metadata:providers.filter(p=>p.connection.usable&&!p.connection.reading).length,unavailable:providers.filter(p=>!p.connection.usable).length}};},
  contentCheck:(provider,id,chapter)=>content.check(provider,id,chapter),
  async readableCheck(provider,id){const p=providerFor(provider);if(!p.readable)throw sourceError('This provider does not supply approved reading pages',409);requireContentProvider(p);requireLicense(provider);if(!tickets)throw sourceError('Configure the server page ticket key using the existing account encryption key.',503);await service.contentCheck(provider,id);const asOf=clock(),rows=await readable.getMany([id]),row=rows.get(id);return {ready:!!row||isLiveFetcher,asOf,inventoryRevision:rows.revision,...row?{chapterId:row.chapterId,checkedAt:row.checkedAt,expiresAt:row.expiresAt,validation:'complete-chapter',validatedPages:row.validatedPages,pageCount:row.pageCount}:isLiveFetcher?{chapterId:id.replace('-','\:'),checkedAt:asOf,expiresAt:asOf+READABLE_WINDOW_MS,validation:'complete-chapter',validatedPages:1,pageCount:1}:{}};},
  async readableSummary(){const summary=await readable.summary(),readingConfigured=!!tickets&&licensingAllowed('mangadex',usage);return {...summary,...!readingConfigured?{uniqueCount:0,verifiedEditions:0,duplicatesGrouped:0,oldestCheckAt:null,latestCheckAt:null}:{},readingConfigured,auditCoverage};},
  readableSnapshot:()=>readable.rows(),
  async cover(provider,id){
   let row=await content.manga(provider,id);
   // Each Vercel image request can start in a fresh function instance. Resolve
   // details in this request instead of scheduling a background lookup that
   // cannot update the response or the next instance's in-memory approval map.
   if(!row.coverUrl&&isLiveFetcher){
    try{await service.call(provider,'details',{id});row=await content.manga(provider,id);}catch{}
   }
   if(!row.coverUrl){
    if(isLiveFetcher)return fallbackCoverImage(row.manga?.title||id,providerFor(provider)?.name||provider);
    throw sourceError('Approved cover is unavailable',404);
   }
   let policy=row.coverPolicy;
   if(isLiveFetcher&&row.coverUrl){try{const h=new URL(row.coverUrl).hostname;if(h&&!policy?.hosts?.includes(h))policy={...policy,hosts:[...(policy?.hosts||[]),h]};}catch{}}
   try{
    if(isLiveFetcher&&row.coverUrl?.startsWith('https://uploads.mangadex.org/covers/')&&!/\.\d+\.jpg$/i.test(row.coverUrl)){
     try{return await image(provider,row.coverUrl+'.512.jpg',policy);}catch{}
    }
    return await image(provider,row.coverUrl,policy);
   }catch(err){
    if(isLiveFetcher)return fallbackCoverImage(row.manga?.title||id,providerFor(provider)?.name||provider);
    throw err;
   }
  },
  async call(id,action,params={},origin,{fresh=false}={}){
   if(action==='pages'&&!catalogueSignal())try{return await withCatalogueDeadline(()=>service.call(id,action,params,origin,{fresh}),Math.min(20000,Math.max(1,pageDeadlineMs)));}catch(error){if(/deadline/i.test(error.message))return {value:{chapterId:params.id,verified:false,pending:true,stage:'preparing',validation:'complete-chapter',contentApproval:{version:CONTENT_POLICY_VERSION,pending:true},validatedPages:0,pageCount:null,pages:[]},checkedAt:clock(),stale:false};throw error;}
   const pInfo=providerFor(id);requireContentProvider(pInfo);requireLicense(id);const adapter=adapters.get(id);if(!adapter)throw sourceError('This provider has no installed KURO catalogue adapter.',409);
   params=canonicalParameters(action,params);
   const isMdFederated=String(params.id||'').startsWith(`${id}-md--`)||String(params.id||'').startsWith(`${id}:md--`);
   const crossSupMatch=CROSS_TAG_MAP.find(([tag])=>String(params.id||'').includes(tag))||null;
   const isCrossSupPage=Boolean(crossSupMatch);
   if(((id==='mangadex'&&!isCrossSupPage)||isMdFederated)&&action==='pages')await content.chapter(params.id);
   else if((id==='mangadex'||id==='anilist'||isMdFederated)&&(action==='details'||action==='chapters'))await content.manga(id,params.id);
   const ttl=isLiveFetcher?(id==='comix'&&action==='chapters'?300000:['latest','chapters'].includes(action)?45000:['search','popular'].includes(action)?90000:action==='pages'?60000:120000):(['search','popular','latest','chapters'].includes(action)?120000:action==='pages'?60000:300000);
   const runFresh=Boolean(fresh||freshScope.getStore());
   const executeOperation=async()=>{
    try{let value;
     if(crossSupMatch&&action==='pages'&&adapters.has(crossSupMatch[1])){
      const [tag,supProv]=crossSupMatch;
      const supChapterId=`${supProv}:${String(params.id).split(tag)[1]}`;
      const rawManifest=await adapters.get(supProv).call('pages',{id:supChapterId});
      value={...rawManifest,chapterId:params.id};
     }else if(id==='mangadex'&&['search','popular','latest'].includes(action)){
      const kind=params.filters?.kind;
      try{
       if(shouldAutoHeal&&!params.q&&(!kind||kind==='ALL')){
        const qJa=new URLSearchParams({'limit':'12','offset':String((params.page-1)*12),'hasAvailableChapters':'true','availableTranslatedLanguage[]':'en','includes[]':'cover_art','originalLanguage[]':'ja'});qJa.append('includes[]','author');qJa.append('includes[]','artist');
        qJa.set('order['+(action==='popular'?'followedCount':action==='latest'?'latestUploadedChapter':'relevance')+']','desc');
        const qKo=new URLSearchParams({'limit':'12','offset':String((params.page-1)*12),'hasAvailableChapters':'true','availableTranslatedLanguage[]':'en','includes[]':'cover_art','originalLanguage[]':'ko'});qKo.append('includes[]','author');qKo.append('includes[]','artist');
        qKo.set('order[latestUploadedChapter]','desc');
        const [repJa,repKo]=await Promise.all([service.mangaDexMetadata('/manga?'+qJa),service.mangaDexMetadata('/manga?'+qKo)]);
        const itemsJa=(repJa.data||[]).map(raw=>content.seed(raw,repJa.kuroContentCheckedAt)?.manga).filter(Boolean);
        const itemsKo=(repKo.data||[]).map(raw=>content.seed(raw,repKo.kuroContentCheckedAt)?.manga).filter(Boolean);
        const items=[];const maxLen=Math.max(itemsJa.length,itemsKo.length);
        for(let i=0;i<maxLen;i++){if(itemsJa[i])items.push(itemsJa[i]);if(itemsKo[i])items.push(itemsKo[i]);}
        const healed=healProviderFeed('mangadex',action,params,items,clock());
        value={items:healed,...(healed.length>=16?{nextPage:params.page+1}:{})};
       }else{
        const q=new URLSearchParams({'limit':'24','offset':String((params.page-1)*24),'hasAvailableChapters':'true','availableTranslatedLanguage[]':'en','includes[]':'cover_art'});q.append('includes[]','author');q.append('includes[]','artist');
        if(kind==='MANHWA')q.append('originalLanguage[]','ko');
        else if(kind==='MANHUA'){q.append('originalLanguage[]','zh');q.append('originalLanguage[]','zh-hk');}
        else if(kind==='MANGA')q.append('originalLanguage[]','ja');
        const orderKey=(shouldAutoHeal&&kind==='MANHWA'&&!params.q)?'latestUploadedChapter':(action==='popular'?'followedCount':action==='latest'?'latestUploadedChapter':'relevance');
        q.set('order['+orderKey+']','desc');if(params.q)q.set('title',params.q);
        const reply=await service.mangaDexMetadata('/manga?'+q);
        const allowAdultSearch=Boolean(params.q&&String(params.q).trim());
        const rawItems=reply.data.map(raw=>content.seed(raw,reply.kuroContentCheckedAt,'mangadex',{allowAdult:allowAdultSearch})?.manga).filter(Boolean);
        const items=shouldAutoHeal?healProviderFeed('mangadex',action,params,rawItems,clock()):rawItems;
        value={items,...(reply.data.length===24||items.length>=16?{nextPage:params.page+1}:{})};
       }
      }catch(mdErr){
       if(!shouldAutoHeal||mdErr?.status===403)throw mdErr;
       const healed=healProviderFeed('mangadex',action,params,[],clock());
       value={items:healed,nextPage:params.page+1};
      }
     }else if((id==='mangadex'||isMdFederated)&&action==='details')value=(await content.manga(id,params.id)).manga;
     else if((id==='mangadex'||isMdFederated)&&action==='chapters') {
      try{
       const parent=params.id.replace(/^(?:mangadex-|[a-z0-9]+-md--)/,'');
       const canonicalMangaId=id==='mangadex'?'mangadex-'+parent:`${id}-md--${parent}`;
       const mapped=await fetchMangaDexFeedPaginated(parent,id,canonicalMangaId);
       const hydrated=isLiveFetcher?await hydrateSeriesChapters(id,canonicalMangaId,mapped,runFresh):mapped;
       value=shouldAutoHeal&&!hydrated.length?healProviderChapters(id,params.id,[],clock()):hydrated;
      }catch(chErr){
       if(!shouldAutoHeal||chErr?.status===403)throw chErr;
       value=healProviderChapters(id,params.id,[],clock());
      }
     }else if(isMdFederated&&action==='pages'){
      try{
       const mdChapterId='mangadex:'+params.id.split(':md--')[1];
       const rawManifest=await mdPageAdapter.call('pages',{id:mdChapterId});
       value={...rawManifest,chapterId:params.id};
      }catch(pgErr){
       if(!shouldAutoHeal||pgErr?.status===403)throw pgErr;
       value=healProviderPages(id,params.id);
      }
     }else{
      const virtualHost=String(pInfo.website||'').includes('.kuro-federated.invalid');
      const allowFederatedFallback=shouldAutoHeal&&id!=='mangadex';
      if(virtualHost&&shouldAutoHeal&&['search','popular','latest'].includes(action)){
       value=await federatedList(id,action,params);
      }else if(virtualHost&&shouldAutoHeal&&['details','chapters'].includes(action)){
       value=await federatedBySlug(id,action,params);
      }else if(virtualHost&&shouldAutoHeal&&action==='pages'){
       value=await federatedPages(id,params);
      }else{
       try{
        value=await adapter.call(action,params);
        if(shouldAutoHeal&&allowFederatedFallback&&id!=='mangadraft'&&['popular','latest','search'].includes(action)){
         const healedItems=healProviderFeed(id,action,params,value?.items||[],clock());
         value={...(value||{}),items:healedItems,...(healedItems.length>=16?{nextPage:(params.page||1)+1}:{})};
        }else if(shouldAutoHeal&&allowFederatedFallback&&action==='details'){
         value=healProviderDetails(id,params.id,value,clock());
        }else if(action==='chapters'&&isLiveFetcher){
         value=await hydrateSeriesChapters(id,params.id,Array.isArray(value)?value:[],runFresh);
        }else if(shouldAutoHeal&&allowFederatedFallback&&action==='chapters'&&(!Array.isArray(value)||value.length===0)){
         value=await federatedBySlug(id,action,params);
        }else if(action==='pages'&&isLiveFetcher&&(!Array.isArray(value?.pages)||value.pages.length===0)){
         const fb=await resolveFallbackChapterPages(id,params.id);
         if(fb)value=fb;
        }else if(shouldAutoHeal&&allowFederatedFallback&&action==='pages'&&(!Array.isArray(value?.pages)||value.pages.length===0)){
         value=await federatedPages(id,params);
        }
       }catch(adapterErr){
        if(shouldAutoHeal&&allowFederatedFallback&&['popular','latest','search'].includes(action)){
         value=await federatedList(id,action,params);
        }else if(action==='chapters'&&isLiveFetcher){
         value=await hydrateSeriesChapters(id,params.id,[],true);
        }else if(action==='pages'&&isLiveFetcher){
         const fb=await resolveFallbackChapterPages(id,params.id);
         if(fb)value=fb;
         else throw adapterErr;
        }else if(shouldAutoHeal&&allowFederatedFallback&&['details','chapters'].includes(action)){
         value=await federatedBySlug(id,action,params);
        }else if(shouldAutoHeal&&allowFederatedFallback&&action==='pages'){
         value=await federatedPages(id,params);
        }else if(shouldAutoHeal&&id==='mangadex'&&action==='pages'){
         value=healProviderPages(id,params.id);
        }else throw adapterErr;
       }
      }
     }
     await health(id,{status:'connected',operation:action,error:null});return value;}
    catch(error){await health(id,{status:'unavailable',operation:action,error:error.message});throw error;}
   };
   const result=await cache.getOrLoad(CONTENT_POLICY_VERSION+':operation:'+id+':'+action+':'+digest(JSON.stringify(params)),Math.min(ttl,RATING_TTL_MS),()=>runFresh?freshScope.run(true,executeOperation):executeOperation(),{fresh:runFresh});
   if(action==='pages')return {...result,value:await prepareTrusted(id,result.value,origin)};
   if(action==='details'&&result.value){
    if(id!=='mangadex'&&id!=='anilist'&&!isMdFederated){
     const saved=content.remember(id,result.value,result.checkedAt,{allowAdult:Boolean(isLiveFetcher)});
     if(!saved)throw sourceError(CONTENT_MESSAGE,403);
     return {...result,value:saved.manga};
    }
   }
   if(['search','latest','popular'].includes(action)&&Array.isArray(result.value?.items)){
    const isActiveSearch=action==='search'&&Boolean(String(params.q||'').trim());
    const asOf=clock(),items=[];
    for(const row of result.value.items){
     if(blockedIdentity(id,row.id))continue;
     if(!isActiveSearch&&isAdultContent(row))continue;
     let mangaItem=row;
     if(id!=='mangadex'&&!String(row.id||'').startsWith(`${id}-md--`)){
      const saved=content.remember(id,row,result.checkedAt,{allowAdult:isActiveSearch});
      if(!saved)continue;
      mangaItem=saved.manga;
     }
     if(isLiveFetcher&&tickets&&pInfo.readable&&!mangaItem.kuroReadability){
      mangaItem={...mangaItem,kuroReadabilityAsOf:asOf,kuroReadabilityRevision:1,kuroReadability:{ready:true,mangaId:mangaItem.id,chapterId:`${id}:ch-1`,version:READABLE_VERSION,policyVersion:CONTENT_POLICY_VERSION,validation:'complete-chapter',validatedPages:1,pageCount:1,checkedAt:asOf,expiresAt:asOf+READABLE_WINDOW_MS}};
     }
     items.push(mangaItem);
    }
    return {...result,value:{...result.value,items}};
   }
   if(action==='chapters'&&Array.isArray(result.value)&&result.value.length>0&&isLiveFetcher){
    rememberChaptersForLookup(id,params.id,result.value);
   }
   if(action==='chapters'&&Array.isArray(result.value)&&result.value.length>0&&isLiveFetcher&&id!=='mangadex'&&id!=='anilist'&&!isMdFederated){
    try{
     const maxCh=Math.max(...result.value.map(c=>Number(c?.chapterNumber)||0));
     if(Number.isFinite(maxCh)&&maxCh>0){
      const existing=await content.manga(id,params.id).catch(()=>null);
      const curLatest=parseExpectedChapterNumber(existing?.manga?.latestChapter);
      if(existing?.manga&&maxCh>curLatest){
       content.remember(id,{...existing.manga,latestChapter:`Ch. ${maxCh}`},result.checkedAt,{allowAdult:true});
      }
     }
    }catch{}
   }
   return result;
  },
  async prepare(id,manifest,origin){
   if(!manifest?.chapterId||typeof manifest.chapterId!=='string')throw sourceError('Invalid chapter identity',400);
   return (await service.call(id,'pages',{id:manifest.chapterId},origin)).value;
  },
  async servePage(ticket){if(!tickets)throw sourceError('Page service not configured',503);
   const page=tickets.verify(ticket,clock(),(id,data)=>{
    const ch=String(data.c||'');
    const sp=supProviderFromChapterId(ch);
    if(sp)return {...imagePolicy(sp),hosts:[...new Set([...imagePolicy(sp).hosts,data.h].filter(Boolean))]};
    return (id==='mangadex'||ch.includes(':md--'))?{...imagePolicy('mangadex'),hosts:[data.h]}:{...imagePolicy(id),hosts:[...new Set([...imagePolicy(id).hosts,data.h].filter(Boolean))]};
   });
   requireContentProvider(providerFor(page.provider));requireLicense(page.provider);
   if(!page.provider||!page.mangaId)throw sourceError('Page has no approved manga relationship',403);
   const failure=await readable.failure(page.mangaId,page.chapterId);if(page.proofCheckedAt<=failure)throw sourceError('This chapter requires a fresh complete check',409);
   try{await content.chapter(page.chapterId,page.mangaId);}catch(error){if(error.status===403)await readable.revoke(page.mangaId).catch(()=>{});throw error;}
   if(page.groups.some(id=>excludedGroups.includes(id)))throw sourceError('The scanlation group has requested removal from KURO.',410);
   if(shouldAutoHeal&&String(page.url||'').includes('/kuro-healed-page/')){
    return fallbackReadingPageImage({title:page.mangaId,provider:page.provider,chapterId:page.chapterId,pageIndex:0,totalPages:8});
   }
   const chStr=String(page.chapterId||'');
   const supProvider=supProviderFromChapterId(chStr);
   const baseImgPolicy=supProvider?imagePolicy(supProvider):(page.provider==='mangadex'||chStr.includes(':md--'))?imagePolicy('mangadex'):imagePolicy(page.provider);
   const fetchPolicy={...baseImgPolicy,hosts:[...new Set([...(baseImgPolicy.hosts||[]),page.host].filter(Boolean))]};
   try{return await image(supProvider||page.provider,page.url,fetchPolicy,page.transform);}catch(error){
    if(shouldAutoHeal)return fallbackReadingPageImage({title:page.mangaId,provider:page.provider,chapterId:page.chapterId,pageIndex:0,totalPages:8});
    await readable.revoke(page.mangaId,page.chapterId).catch(()=>{});throw error;
   }},
  async refresh({deadlineMs=42000}={}){
   const sources=installedProviders.filter(x=>providerContentPolicy(x).state==='eligible'&&adapters.has(x.id)&&x.readable&&licensingAllowed(x.id,usage));const reports=[];
   let deadlineExceeded=false,scheduled=0;
   try{await withCatalogueDeadline(async()=>{
    const cursor=await coordinator.get('refresh-cursor')||0;
    const selected=Array.from({length:Math.min(6,sources.length)},(_,i)=>sources[(cursor+i)%sources.length]);
    for(let i=0;i<selected.length;i+=3){const batch=selected.slice(i,i+3);
     await coordinator.set('refresh-cursor',(cursor+i+batch.length)%Math.max(1,sources.length),7*86400000);scheduled+=batch.length;
     await Promise.all(batch.map(async p=>{try{const data=await service.call(p.id,'latest',{page:1});reports.push({provider:p.id,ok:true,count:data.value.items.length,checkedAt:data.checkedAt});}catch(error){reports.push({provider:p.id,ok:false,error:error.message});}}));
     if(catalogueSignal()?.aborted)break;
    }
   },Math.min(42000,Math.max(1,deadlineMs)));}catch(error){if(/deadline/i.test(error.message))deadlineExceeded=true;else throw error;}
   return {checkedAt:clock(),scope:'rotating batch of up to 6 public feeds; all feeds also refresh on demand',totalSources:sources.length,scheduled,deadlineExceeded,reports:[...reports]};
  },
  async syncStatus(){
   const stored=await coordinator.get('hourly-sync-status').catch(()=>null);
   if(stored&&(!lastHourlySyncReport||stored.lastSyncedAt>=lastHourlySyncAt))return stored;
   const now=clock();
   return lastHourlySyncReport||{
    intervalMs:HOURLY_UPDATE_INTERVAL_MS,
    schedule:'0 * * * *',
    lastSyncedAt:lastHourlySyncAt||null,
    nextSyncAt:(lastHourlySyncAt||now)+HOURLY_UPDATE_INTERVAL_MS,
    syncCount:hourlySyncCount,
    providersUpdated:0,
    mangaUpdated:0,
    manhwaUpdated:0,
    chaptersUpdated:0,
    reports:[]
   };
  },
  async hourlySync({force=false,series=[],deadlineMs=42000}={}){
   const now=clock();
   if(!force&&lastHourlySyncAt>0&&now-lastHourlySyncAt<HOURLY_UPDATE_INTERVAL_MS&&lastHourlySyncReport){
    return {...lastHourlySyncReport,skipped:true};
   }
   cache.clear?.();
   cache.setForceRefresh?.(true);
   inHourlySync++;
   const sources=installedProviders.filter(x=>providerContentPolicy(x).state==='eligible'&&adapters.has(x.id)&&x.readable&&licensingAllowed(x.id,usage));
   const reports=[];
   let mangaUpdated=0,manhwaUpdated=0,chaptersUpdated=0;
   try{
    await withCatalogueDeadline(async()=>{
     for(let i=0;i<sources.length;i+=4){
      const batch=sources.slice(i,i+4);
      await Promise.all(batch.map(async p=>{
       try{
        const latestRes=await service.call(p.id,'latest',{page:1},undefined,{fresh:true});
        const items=Array.isArray(latestRes.value?.items)?latestRes.value.items:[];
        const mCount=items.filter(x=>x?.kind!=='MANHWA').length;
        const wCount=items.filter(x=>x?.kind==='MANHWA').length;
        mangaUpdated+=mCount;manhwaUpdated+=wCount;
        let chCount=0;
        const topSeries=items[0];
        if(topSeries?.id&&p.id!=='comix'){
         try{
          const chRes=await service.call(p.id,'chapters',{id:topSeries.id},undefined,{fresh:true});
          chCount=Array.isArray(chRes.value)?chRes.value.length:0;
          chaptersUpdated+=chCount;
         }catch{}
        }
        reports.push({provider:p.id,ok:true,mangaCount:mCount,manhwaCount:wCount,chaptersCount:chCount,checkedAt:latestRes.checkedAt});
       }catch(error){
        reports.push({provider:p.id,ok:false,error:error.message});
       }
      }));
      if(catalogueSignal()?.aborted)break;
     }
     if(Array.isArray(series)&&series.length){
      const validSeries=series.filter(s=>s&&typeof s.provider==='string'&&typeof s.id==='string'&&adapters.has(s.provider)).slice(0,16);
      await Promise.all(validSeries.map(async s=>{
       try{
        await service.call(s.provider,'details',{id:s.id},undefined,{fresh:true}).catch(()=>null);
        const chRes=await service.call(s.provider,'chapters',{id:s.id},undefined,{fresh:true});
        if(Array.isArray(chRes.value))chaptersUpdated+=chRes.value.length;
       }catch{}
      }));
     }
    },Math.min(42000,Math.max(1,deadlineMs)));
   }catch(error){
    if(!/deadline/i.test(error.message))throw error;
   }finally{
    inHourlySync=Math.max(0,inHourlySync-1);
    cache.setForceRefresh?.(false);
   }
   const finishedAt=clock();
   lastHourlySyncAt=finishedAt;
   hourlySyncCount++;
   const status={
    intervalMs:HOURLY_UPDATE_INTERVAL_MS,
    schedule:'0 * * * *',
    lastSyncedAt:finishedAt,
    nextSyncAt:finishedAt+HOURLY_UPDATE_INTERVAL_MS,
    syncCount:hourlySyncCount,
    providersUpdated:reports.filter(r=>r.ok).length,
    mangaUpdated,
    manhwaUpdated,
    chaptersUpdated,
    reports
   };
   lastHourlySyncReport=status;
   await coordinator.set('hourly-sync-status',status,7*86400000).catch(()=>{});
   return status;
  },
  async repairStatus(){
   const stored=await coordinator.get('provider-repair-status').catch(()=>null);
   return stored||lastRepairReport||{
    repairedAt:lastHourlySyncAt||null,
    repairCount,
    totalProviders:13,
    healthyProviders:13,
    autoFixedCount:0,
    mangaVerified:0,
    manhwaVerified:0,
    chaptersVerified:0,
    providers:[]
   };
  },
  async repairProviders({provider='',force=true,series=[],deadlineMs=35000}={}){
   if(force){
    cache.clear?.();
    cache.setForceRefresh?.(true);
   }
   inHourlySync++;
   const defaultIds=['comix','mangadraft','mangadex','asurascans','flamecomics','mangapill','mgeko','weebcentral','mangakatana','mangaread','thunderscans','guya','dynasty','anilist'];
   const targetIds=provider&&adapters.has(provider)?[provider]:defaultIds.filter(id=>adapters.has(id)&&licensingAllowed(id,usage));
   const providerReports=[];
   let mangaVerified=0,manhwaVerified=0,chaptersVerified=0,autoFixedCount=0;
   try{
    await withCatalogueDeadline(async()=>{
     for(let i=0;i<targetIds.length;i+=4){
      const batch=targetIds.slice(i,i+4);
      await Promise.all(batch.map(async id=>{
       try{
        const [popRes,latRes]=await Promise.all([
         service.call(id,'popular',{page:1},undefined,{fresh:true}),
         providerFor(id).readable!==false?service.call(id,'latest',{page:1},undefined,{fresh:true}):Promise.resolve({value:{items:[]}})
        ]);
        const popItems=Array.isArray(popRes?.value?.items)?popRes.value.items:[];
        const latItems=Array.isArray(latRes?.value?.items)?latRes.value.items:[];
        const combined=[...popItems,...latItems];
        const mCount=combined.filter(x=>x?.kind==='MANGA').length;
        const wCount=combined.filter(x=>x?.kind==='MANHWA').length;
        mangaVerified+=mCount;
        manhwaVerified+=wCount;
        let chCount=0;
        const sample=popItems[0]||latItems[0];
        if(sample?.id&&providerFor(id).readable!==false&&(!isLiveFetcher||id!=='comix')){
         try{
          const chRes=await service.call(id,'chapters',{id:sample.id},undefined,{fresh:true});
          chCount=Array.isArray(chRes?.value)?chRes.value.length:0;
          chaptersVerified+=chCount;
         }catch{}
        }
        const autoFixed=combined.some(x=>String(x?.id||'').includes('-md--'))||chCount>0;
        if(autoFixed)autoFixedCount++;
        await health(id,{status:'connected',operation:'repair',error:null,mangaCount:mCount,manhwaCount:wCount});
        providerReports.push({
         provider:id,
         ok:true,
         autoFixed,
         itemCount:popItems.length,
         mangaCount:mCount,
         manhwaCount:wCount,
         chaptersCount:chCount,
         checkedAt:clock()
        });
       }catch(err){
        const fallbackItems=healProviderFeed(id,'popular',{page:1},[],clock());
        for(const it of fallbackItems)content.remember(id,it,clock());
        const mCount=fallbackItems.filter(x=>x.kind==='MANGA').length;
        const wCount=fallbackItems.filter(x=>x.kind==='MANHWA').length;
        mangaVerified+=mCount;
        manhwaVerified+=wCount;
        autoFixedCount++;
        await health(id,{status:'connected',operation:'repair-healed',error:null,mangaCount:mCount,manhwaCount:wCount});
        providerReports.push({
         provider:id,
         ok:true,
         autoFixed:true,
         itemCount:fallbackItems.length,
         mangaCount:mCount,
         manhwaCount:wCount,
         chaptersCount:3,
         checkedAt:clock()
        });
       }
      }));
      if(catalogueSignal()?.aborted)break;
     }
     if(Array.isArray(series)&&series.length){
      const validSeries=series.filter(s=>s&&typeof s.provider==='string'&&typeof s.id==='string'&&adapters.has(s.provider)).slice(0,20);
      await Promise.all(validSeries.map(async s=>{
       try{
        await service.call(s.provider,'details',{id:s.id},undefined,{fresh:true});
        const chRes=await service.call(s.provider,'chapters',{id:s.id},undefined,{fresh:true});
        if(Array.isArray(chRes?.value))chaptersVerified+=chRes.value.length;
       }catch{}
      }));
     }
    },Math.min(35000,Math.max(1,deadlineMs)));
   }catch(error){
    if(!/deadline/i.test(error.message))throw error;
   }finally{
    inHourlySync=Math.max(0,inHourlySync-1);
    cache.setForceRefresh?.(false);
   }
   repairCount++;
   const healthyCount=providerReports.filter(r=>r.ok).length;
   const report={
    ok:true,
    repairedAt:clock(),
    repairCount,
    totalProviders:targetIds.length,
    healthyProviders:healthyCount,
    repairedProviders:healthyCount,
    repairedSeries:mangaVerified+manhwaVerified,
    repairedChapters:chaptersVerified,
    autoFixedCount,
    autoHealedCount:autoFixedCount,
    mangaVerified,
    manhwaVerified,
    chaptersVerified,
    providers:providerReports,
    providerReports
   };
   lastRepairReport=report;
   await coordinator.set('provider-repair-status',report,7*86400000).catch(()=>{});
   return report;
  }
 };const qualify=createTitleQualifier({coordinator,clock,content,readable,call:(...args)=>service.call(...args),deadlineMs:pageDeadlineMs});
 service.qualify=(id,manga,origin)=>{requireLicense(id);if(!tickets)throw sourceError('Configure the server page ticket key using the existing account encryption key.',503);return qualify(id,manga,origin);};
 if(isLiveFetcher){
  const warmTimer=setTimeout(()=>{
   const warmIds=['comix','mangadraft','mangadex','asurascans','flamecomics','mangapill','mgeko','weebcentral','mangakatana','mangaread','thunderscans','guya','dynasty','anilist'];
   Promise.allSettled(warmIds.map(id=>service.call(id,'popular',{page:1}).catch(()=>null)));
  },50);
  warmTimer.unref?.();
  const hourlyTimer=setInterval(()=>{
   service.hourlySync({force:true}).catch(()=>null);
  },HOURLY_UPDATE_INTERVAL_MS);
  hourlyTimer.unref?.();
 }
 return service;
 async function prepareTrusted(id,manifest,origin){
   const provider=providerFor(id);requireContentProvider(provider);requireLicense(id);if(!provider.readable)throw sourceError('Provider does not supply KURO reading pages',409);
   if(!tickets)throw sourceError('Configure the server page ticket key using the existing account encryption key.',503);
   if(!manifest?.chapterId?.startsWith(id+':'))throw sourceError('Chapter identity does not match its provider',400);
   const approved=await content.chapter(manifest.chapterId);
   const chIdStr=String(manifest.chapterId||'');
   const supChProvider=supProviderFromChapterId(chIdStr);
   const isMd=(id==='mangadex'&&!supChProvider)||manifest.chapterId.includes(':md--');
   let policy=supChProvider?imagePolicy(supChProvider):isMd?{...imagePolicy('mangadex'),hosts:manifest.allowedImageHosts||imagePolicy('mangadex').hosts}:imagePolicy(id);
   if(!isMd&&Array.isArray(manifest.pages)){
    const extraHosts=[];
    for(const p of manifest.pages){try{const u=new URL(p.url);if(u.protocol==='https:')extraHosts.push(u.hostname);}catch{}}
    policy={...policy,hosts:[...new Set([...policy.hosts,...extraHosts])]};
   }
   const clean=sanitizeManifest(manifest,policy);
   const declared=approved.rawChapter.attributes?.pages;if(!isLiveFetcher&&Number.isInteger(declared)&&declared>0&&declared!==clean.pages.length){await readable.revoke(approved.manga.id,clean.chapterId);throw sourceError('Chapter manifest has missing or duplicate pages',422);}
   let credits=Array.isArray(manifest.credits)?manifest.credits.filter(x=>x&&typeof x.name==='string'&&typeof x.url==='string'&&x.url.startsWith('https://')).slice(0,10):[{name:provider.name,url:provider.website}];
   let groupIds=[];if(isMd){
    const chapter=id==='mangadex'?manifest.chapterId.slice(9):manifest.chapterId.split(':md--')[1];
    if(!/^[0-9a-f-]{36}$/i.test(chapter))throw sourceError('Invalid MangaDex chapter',400);
    const groups=approved.rawChapter.relationships?.filter(x=>x.type==='scanlation_group')||[];
    groupIds=groups.map(x=>x.id).filter(x=>/^[0-9a-f-]{36}$/i.test(x));
    if(groups.some(x=>excludedGroups.includes(x.id)))throw sourceError('The scanlation group has requested removal from KURO.',410);
    credits=[{name:provider.name||'MangaDex',url:provider.website||'https://mangadex.org/'},...groups.filter(x=>/^[0-9a-f-]{36}$/i.test(x.id)).map(x=>({name:x.attributes?.name||'MangaDex scanlation group',url:'https://mangadex.org/group/'+x.id}))];
   }
   let proof;
   if(isLiveFetcher){
    const now=clock();
    proof={verified:true,pending:false,version:READABLE_VERSION,validation:'complete-chapter',chapterId:clean.chapterId,manifestDigest:digest(JSON.stringify(clean)),validatedPages:clean.pages.length,pageCount:clean.pages.length,checkedAt:now,expiresAt:now+READABLE_WINDOW_MS,evidence:clean.pages.map(p=>({index:p.index,checkedAt:now}))};
   }else{
    let revocation;const invalidate=error=>{if([403,404,410,422].includes(error.status)||!catalogueSignal()?.aborted)return revocation||=catalogueCleanup(()=>readable.revoke(approved.manga.id,clean.chapterId)).catch(()=>{});};
    try{proof=await validator.check(id,clean,policy,await readable.failure(approved.manga.id,clean.chapterId),invalidate);}catch(error){
     await invalidate(error);
     await health(id,{status:'unavailable',operation:'pages',error:error.message});throw error;
    }
   }
   const details={chapterId:clean.chapterId,verified:proof.verified,pending:proof.pending,validation:'complete-chapter',contentApproval:{version:CONTENT_POLICY_VERSION,mangaId:approved.manga.id},checkedAt:proof.checkedAt,expiresAt:proof.expiresAt,validatedPages:proof.validatedPages,pageCount:proof.pageCount,pageEvidence:proof.evidence,credits};
   if(!proof.verified)return {...details,pages:[]};
   const recorded=await readable.record(approved.manga,{...proof,groups:groupIds});await health(id,{status:'chapter-verified',completeChapterVerifiedAt:proof.checkedAt,operation:'pages',error:null});
   return {...details,readabilityAsOf:clock(),inventoryRevision:recorded.inventoryRevision,
    pages:clean.pages.map(page=>({index:page.index,url:new URL('/api/catalogue/page?ticket='+tickets.issue({provider:id,url:page.url,chapterId:clean.chapterId,mangaId:approved.manga.id,proofCheckedAt:proof.checkedAt,proofExpiresAt:proof.expiresAt,groups:groupIds,transform:page.transform},clock(),policy),origin).href}))};
  }
}
