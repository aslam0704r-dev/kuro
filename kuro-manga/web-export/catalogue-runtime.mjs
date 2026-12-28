import { validNewIdentity } from './catalogue-model.mjs';
const wrapped=new WeakSet();
export function checkedManifest(manifest,id,origin){
 if(!manifest?.verified||manifest.validation!=='complete-chapter'||manifest.validatedPages!==manifest.pages?.length||manifest.pageCount!==manifest.pages?.length||manifest.chapterId!==id||!Array.isArray(manifest.pages)||!manifest.pages.length||manifest.pages.some(page=>{
  try{const url=new URL(page.url,origin);if(url.pathname!=='/api/catalogue/page'||!url.searchParams.get('ticket'))return true;if(origin&&url.origin!==origin&&(url.hostname==='localhost'||url.hostname==='127.0.0.1'||url.hostname.endsWith('.run.app')))page.url=origin+url.pathname+url.search;return url.origin!==origin&&!page.url.startsWith(origin+'/');}catch{return true;}
 }))throw new Error('Chapter did not return a server verified page manifest. Retry later.');return manifest;
}
export function installAdapters(manager,registry,{request,origin}){
 const registered=[];
 for(const p of registry.providers.filter(p=>p.adapter&&p.adapter!=='legacy')){
  if(manager.get(p.id))continue;
  const call=(action,params={})=>request(p.id,action,params);
  manager.register({id:p.id,name:p.name+(p.readable?'':' · Catalogue'),version:'1.0.0',color:'#E7B978',
   capabilities:{search:true,readable:p.readable,popular:true,latest:p.readable,trending:false,genres:false,requiresReferer:false,
    languages:[p.language||'en'],originFilter:true,supportedKinds:['ALL','MANGA','MANHWA','MANHUA']},getBaseUrl:()=>p.website,getSortOptions:()=>['RELEVANCE','LATEST','POPULAR'],
   search:async(q,page,filters)=>(await call('search',{q,page,filters})).items,
   searchPage:(q,page,filters)=>call('search',{q,page,filters}),getPopular:async(page,filters)=>(await call('popular',{page,...(filters?{filters}:{})})).items,
   getLatestUpdates:async(page,filters)=>(await call('latest',{page,...(filters?{filters}:{})})).items,getTrending:async(page,filters)=>(await call('popular',{page:page||1,...(filters?{filters}:{})})).items,getMangaDetails:id=>call('details',{id}),
   getChapterList:id=>p.readable?call('chapters',{id}):Promise.resolve([]),
   getChapterPages:async id=>checkedManifest(await call('pages',{id}),id,origin),
  });registered.push(p.id);
 }
 for(const adapter of manager.all()){
  if(wrapped.has(adapter)||adapter.capabilities.readable===false)continue;
  adapter.capabilities={...adapter.capabilities,originFilter:true,supportedKinds:['ALL','MANGA','MANHWA','MANHUA']};
  if(registry.providers.some(p=>p.id===adapter.id&&p.adapter&&p.adapter!=='legacy')){wrapped.add(adapter);continue;}
  adapter.getChapterPages=async id=>checkedManifest(await request(adapter.id,'pages',{id}),id,origin);wrapped.add(adapter);
 }
 return registered;
}
export function installIdentity(runtime,registered){const module=runtime(1706),original=module.validIdentity;module.validIdentity=(id,provider)=>original(id,provider)||validNewIdentity(id,provider,registered);}
export const isPublicQuery=key=>Array.isArray(key)&&['home-ranked-v1','discovery-v2','manga','chapters','feed','search'].includes(key[0]);
export function createRefreshController({onRefresh,isVisible,clock=Date.now,intervalMs=300000,minMs=60000}){
 let last=-Infinity,running=false;
 return {async run(force=false){const now=clock();if(running||!isVisible()||now-last<(force?minMs:intervalMs))return false;last=now;running=true;
  try{await onRefresh();return true;}finally{running=false;}
 }};
}
