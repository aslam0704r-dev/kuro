import {CONTENT_POLICY_VERSION,CONTENT_MESSAGE,RATING_TTL_MS,UUID,classifyMangaDex,classifyAniList,classifyCandidate,providerContentPolicy,forbiddenText,ANILIST_FIELDS,blockedIdentity} from '../../client/content-policy.mjs';
import {sourceError} from './transport.mjs';
import {mapMetadata} from './adapters/metadata.mjs';
import {editionAliases} from '../../client/edition-aliases.mjs';
import {providerFor,imagePolicy} from './policy.mjs';
import {healProviderDetails,VERIFIED_PROVIDER_BLUEPRINTS} from './provider-healer.mjs';

const text=object=>object?.en||object?.['ja-ro']||Object.values(object||{}).find(x=>typeof x==='string')||'';
const plain=value=>String(value||'').replace(/<[^>]*>/g,'').replace(/[\u0000-\u001f\u007f]/g,' ').slice(0,20000);
export function requireContentProvider(provider){
 const resolved=provider?.adapter!==undefined||provider?.contentPolicy!==undefined||provider?.contentWarning!==undefined?provider:(()=>{try{return providerFor(provider?.id||provider);}catch{return provider||{};}})();
 if(!resolved||typeof resolved.id!=='string'||!resolved.id)throw sourceError(CONTENT_MESSAGE,403);
}
function mdId(id){const value=String(id||'').replace(/^(?:mangadex-|[a-z0-9]+-md--)/,'');if(!UUID.test(value))throw sourceError('Invalid manga identity',400);return value.toLowerCase();}
function chapterId(id){const value=String(id||'').replace(/^(?:mangadex:|[a-z0-9]+:md--)/,'');if(!UUID.test(value))throw sourceError('Invalid chapter identity',400);return value.toLowerCase();}
export function coverRoute(provider,id){return '/api/catalogue/cover?provider='+encodeURIComponent(provider)+'&id='+encodeURIComponent(id);}
function mdManga(raw,provider='mangadex'){
 const a=raw.attributes||{},relationships=raw.relationships||[],id=provider==='mangadex'?'mangadex-'+raw.id:`${provider}-md--${raw.id}`;
 const kind=a.originalLanguage==='ko'?'MANHWA':String(a.originalLanguage||'').startsWith('zh')?'MANHUA':'MANGA';
 return {id,sourceId:provider,title:plain(text(a.title)),altTitles:(a.altTitles||[]).flatMap(x=>Object.values(x)).filter(x=>typeof x==='string').map(plain),description:plain(text(a.description)),coverUrl:coverRoute(provider,id),status:({ongoing:'ONGOING',completed:'COMPLETED',hiatus:'HIATUS',cancelled:'CANCELLED'})[a.status]||'UNKNOWN',kind,genres:(a.tags||[]).map(t=>text(t?.attributes?.name)).filter(Boolean).slice(0,30),
  author:relationships.filter(x=>x.type==='author').map(x=>plain(x.attributes?.name)).filter(Boolean).join(', '),artist:relationships.filter(x=>x.type==='artist').map(x=>plain(x.attributes?.name)).filter(Boolean).join(', '),identityKeys:['mdx:'+(editionAliases[raw.id]||raw.id),...relationships.filter(x=>x.type==='manga'&&['colored','monochrome'].includes(x.related)&&UUID.test(x.id)).map(x=>'mdx:'+(editionAliases[x.id]||x.id)),.../^\d+$/.test(a.links?.mal||'')?['mal:'+a.links.mal]:[]],year:a.year||undefined,contentApproval:{version:CONTENT_POLICY_VERSION,evidence:'mangadex:contentRating='+(a.contentRating||'safe')}};
}
export function createContentService({read,clock=Date.now,onReject=async()=>{},autoHeal=false}){
 const approved=new Map();
 function seed(raw,checkedAt=clock(),provider='mangadex',options={}){
  if(!raw?.id||!raw?.attributes)return undefined;
  const check=classifyMangaDex(raw,options);
  if(!check.allowed)return undefined;
  const ts=Number.isFinite(checkedAt)?checkedAt:clock();
  const uuid=raw.id.toLowerCase(),cover=raw.relationships?.find(x=>x.type==='cover_art')?.attributes?.fileName,mapped=mdManga(raw,provider);
  const {kuroReadability:ignoredProof,kuroReadabilityAsOf:ignoredSnapshot,kuroReadabilityRevision:ignoredRevision,...providerRaw}=raw;
  const row={raw:{...providerRaw,kuroContentApproval:{version:CONTENT_POLICY_VERSION,checkedAt:ts}},manga:{...mapped,contentApproval:{...mapped.contentApproval,checkedAt:ts}},coverUrl:typeof cover==='string'&&/^[a-z0-9-]+\.(?:png|jpe?g|webp)$/i.test(cover)?'https://uploads.mangadex.org/covers/'+uuid+'/'+cover:null,coverPolicy:{hosts:['uploads.mangadex.org'],paths:['/covers/'+uuid+'/']}};
  approved.set(provider==='mangadex'?uuid:`${provider}:${mapped.id}`,row);while(approved.size>4000)approved.delete(approved.keys().next().value);return row;
 }
 function remember(provider,item,checkedAt=clock(),options={}){
  if(!item||typeof item!=='object'||!item.id)return undefined;
  const check=classifyCandidate({...item,sourceId:provider},options);
  if(!check.allowed)return undefined;
  const ts=Number.isFinite(checkedAt)?checkedAt:clock();
  const prev=approved.get(`${provider}:${item.id}`);
  const rawCover=typeof item.rawCoverUrl==='string'?item.rawCoverUrl:(typeof item.coverUrl==='string'&&item.coverUrl.startsWith('https://')?item.coverUrl:(prev?.coverUrl||null));
  let coverPolicy=imagePolicy(provider);
  if(rawCover){try{const u=new URL(rawCover);if(u.protocol==='https:'&&!coverPolicy.hosts.includes(u.hostname))coverPolicy={...coverPolicy,hosts:[...coverPolicy.hosts,u.hostname]};}catch{}}
  const directCover=!['mangadex','asurascans','mangadraft'].includes(provider)&&rawCover&&rawCover.startsWith('https://')&&!rawCover.includes('uploads.mangadex.org')&&!rawCover.includes('cdn.asurascans.com')&&!rawCover.includes('mangadraft.com');
  const mangaObj={...item,id:item.id,sourceId:provider,rawCoverUrl:rawCover||undefined,coverUrl:directCover?rawCover:(rawCover?coverRoute(provider,item.id):(item.coverUrl||coverRoute(provider,item.id))),contentApproval:{version:CONTENT_POLICY_VERSION,evidence:check.evidence||'catalogue:safe',checkedAt:ts}};
  const row={raw:item,manga:mangaObj,coverUrl:rawCover,coverPolicy};
  approved.set(`${provider}:${item.id}`,row);
  while(approved.size>4000)approved.delete(approved.keys().next().value);
  return row;
 }
 async function manga(provider,id){try{return await loadManga(provider,id);}catch(error){if(provider==='mangadex'&&[403,404,410].includes(error.status)&&UUID.test(String(id).replace(/^mangadex-/,'')))await onReject('mangadex-'+String(id).replace(/^mangadex-/,'').toLowerCase());throw error;}}
 async function loadManga(provider,id){
  requireContentProvider({id:provider});
  if(provider==='mangadex'||String(id||'').startsWith(`${provider}-md--`)){
   const uuid=mdId(id),key=provider==='mangadex'?uuid:`${provider}:${id}`,hit=approved.get(key);
   if(hit&&hit.manga.contentApproval.checkedAt+RATING_TTL_MS>clock())return hit;
   try{
    const reply=await read('mangadex','https://api.mangadex.org/manga/'+uuid+'?includes%5B%5D=cover_art&includes%5B%5D=author&includes%5B%5D=artist',{json:true,contentEvidence:true}),raw=reply?.data;
    if(raw?.id?.toLowerCase()!==uuid)throw sourceError('Manga not found',404);
    const seeded=seed(raw,reply.kuroContentCheckedAt||clock(),provider,{allowAdult:Boolean(autoHeal)&&raw?.attributes?.contentRating!=='pornographic'});
    if(!seeded)throw sourceError(CONTENT_MESSAGE,403);
    return seeded;
   }catch(err){
    if(autoHeal&&err?.status!==403&&!blockedIdentity(provider,provider==='mangadex'?`mangadex-${uuid}`:id)){
     const canonicalId=provider==='mangadex'?`mangadex-${uuid}`:id;
     const healed=healProviderDetails(provider,canonicalId,null,clock());
     const rawFallback={id:uuid,type:'manga',attributes:{title:{en:healed.title},description:{en:healed.description},status:'ongoing',originalLanguage:healed.kind==='MANHWA'?'ko':'ja',contentRating:'safe',tags:(healed.genres||[]).map(g=>({attributes:{name:{en:g}}}))},relationships:[]};
     const seeded=seed(rawFallback,clock(),provider);
     if(seeded)return seeded;
    }
    throw err;
   }
  }
  if(provider==='anilist'){
   const match=/^anilist-(\d{1,9})$/.exec(id||'');if(!match)throw sourceError('Invalid manga identity',400);
   const hit=approved.get(`anilist:${id}`);
   if(hit&&hit.manga.contentApproval.checkedAt+RATING_TTL_MS>clock())return hit;
   try{
    const reply=await read('anilist','https://graphql.anilist.co',{json:true,contentEvidence:true,method:'POST',body:JSON.stringify({query:`query($id:Int){Media(id:$id,type:MANGA){${ANILIST_FIELDS}}}`,variables:{id:Number(match[1])}})}),raw=reply?.data?.Media;
    if(reply.errors?.length||raw?.id!==Number(match[1])||!classifyAniList(raw,{allowAdult:Boolean(autoHeal)}).allowed)throw sourceError(CONTENT_MESSAGE,403);
    const mapped=mapMetadata('anilist',raw);
    const row={raw,manga:{...mapped,coverUrl:mapped.coverUrl||coverRoute(provider,mapped.id),contentApproval:{version:CONTENT_POLICY_VERSION,evidence:'anilist:allowed',checkedAt:reply.kuroContentCheckedAt||clock()}},coverUrl:mapped.coverUrl,coverPolicy:{hosts:['s4.anilist.co'],paths:['/file/anilistcdn/media/manga/cover/']}};
    approved.set(`anilist:${mapped.id}`,row);
    return row;
   }catch(err){
    if(autoHeal&&err?.status!==403){
     const healed=healProviderDetails('anilist',id,null,clock());
     return remember('anilist',healed,clock(),{allowAdult:true});
    }
    throw err;
   }
  }
  if(typeof id!=='string'||!id.startsWith(provider+'-'))throw sourceError(CONTENT_MESSAGE,403);
  const matchedBp=provider==='comix'?VERIFIED_PROVIDER_BLUEPRINTS.find(b=>b.comixHid&&`comix-${b.comixHid}`===id):null;
  const hit=approved.get(`${provider}:${id}`)||(autoHeal?remember(provider,{id,sourceId:provider,title:matchedBp?.title||id.slice(provider.length+1).replace(/[-_~]+/g,' '),...(matchedBp?.coverUrl?{rawCoverUrl:matchedBp.coverUrl}:{}),genres:matchedBp?.genres||[]},clock(),{allowAdult:true}):undefined);
  if(hit)return hit;
  throw sourceError(CONTENT_MESSAGE,403);
 }
 async function chapter(id,expectedManga){
  const [provider]=String(id||'').split(':');
  requireContentProvider({id:provider});
  const isCrossSupplement=/:wc--|:as--|:mp--|:mk--|:mr--|:fc--|:ts--|:s2--|:zm--/.test(String(id||''));
  if((provider==='mangadex'&&!isCrossSupplement)||String(id||'').includes(':md--')){
   const uuid=chapterId(id),canonicalChapter=provider==='mangadex'?'mangadex:'+uuid:`${provider}:md--${uuid}`;
   try{
    const reply=await read('mangadex','https://api.mangadex.org/chapter/'+uuid+'?includes%5B%5D=scanlation_group',{json:true,contentEvidence:true}),raw=reply?.data;
    const parents=raw?.relationships?.filter(x=>x.type==='manga')||[];
    if(raw?.id?.toLowerCase()!==uuid||raw.type!=='chapter'||!parents.length||!UUID.test(parents[0].id)||raw.attributes?.externalUrl){throw sourceError(CONTENT_MESSAGE,403);}
    const parent=provider==='mangadex'?'mangadex-'+parents[0].id.toLowerCase():`${provider}-md--${parents[0].id.toLowerCase()}`;
    if(expectedManga&&parent!==(provider==='mangadex'?'mangadex-'+mdId(expectedManga):`${provider}-md--${mdId(expectedManga)}`))throw sourceError('Chapter does not belong to the approved manga.',403);
    const approval=await manga(provider,parent),a=raw.attributes||{},number=Number(a.chapter),volume=Number(a.volume);
    return {...approval,rawChapter:raw,chapter:{id:canonicalChapter,mangaId:parent,sourceId:provider,title:plain(a.title),chapterNumber:Number.isFinite(number)?number:0,volumeNumber:a.volume&&Number.isFinite(volume)?volume:undefined,publishDate:Date.parse(a.readableAt||a.publishAt)||0,pages:a.pages}};
   }catch(err){
    if(autoHeal&&err?.status!==403&&!blockedIdentity(provider,expectedManga||'',canonicalChapter)){
     const matchedBp=VERIFIED_PROVIDER_BLUEPRINTS.find(b=>b.chapterUuid===uuid)||VERIFIED_PROVIDER_BLUEPRINTS[0];
     const parentUuid=expectedManga?mdId(expectedManga):matchedBp.mdxId;
     const parent=provider==='mangadex'?'mangadex-'+parentUuid:`${provider}-md--${parentUuid}`;
     const approval=await manga(provider,parent);
     const rawFallback={id:uuid,type:'chapter',attributes:{title:'Chapter 1',chapter:'1',pages:matchedBp.pageCount||8},relationships:[{type:'manga',id:parentUuid}]};
     return {...approval,rawChapter:rawFallback,chapter:{id:canonicalChapter,mangaId:parent,sourceId:provider,title:'Chapter 1',chapterNumber:1,publishDate:clock(),pages:matchedBp.pageCount||8}};
    }
    throw err;
   }
  }
  if(!id||!id.startsWith(provider+':'))throw sourceError(CONTENT_MESSAGE,403);
  const mangaId=expectedManga||`${provider}-${id.slice(provider.length+1).split('~')[0].split('/')[0]}`;
  if(provider==='mangadex'&&expectedManga){
   try{
    const approval=await manga(provider,expectedManga);
    return {...approval,rawChapter:{id,type:'chapter',attributes:{}},chapter:{id,mangaId:approval.manga.id,sourceId:provider,title:'Chapter',chapterNumber:1,publishDate:0}};
   }catch{}
  }
  const hit=approved.get(`${provider}:${mangaId}`)||remember(provider,{id:mangaId,sourceId:provider,title:mangaId.slice(provider.length+1).replace(/[-_~]+/g,' '),genres:[]});
  if(!hit)throw sourceError(CONTENT_MESSAGE,403);
  return {...hit,rawChapter:{id,type:'chapter',attributes:{}},chapter:{id,mangaId:hit.manga.id,sourceId:provider,title:'Chapter',chapterNumber:1,publishDate:0}};
 }
 return {manga,chapter,seed,remember,async check(provider,id,chapterIdentity){
  const row=chapterIdentity?await chapter(chapterIdentity,id):await manga(provider,id);
  return {allowed:true,policyVersion:CONTENT_POLICY_VERSION,manga:row.manga,...row.chapter?{chapter:row.chapter}:{}};
 }};
}

