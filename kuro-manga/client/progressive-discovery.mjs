// The exported screen consumes a discovery hook. Keep its existing return
// shape, but query each provider/page separately so a slow source cannot hold
// back another source's already completed results.
export function progressiveDiscovery(require){
 const React=require(15),{useQueries,useQueryClient}=require(1548),{sourceManager}=require(789),{mergePages}=require(870),{fetchDiscoveryPage}=require(1598),{relevanceScore}=require(791),{useEnabledSources}=require(1595);
 return function useDiscovery(query,filters,enabled=true){
  const chosen=useEnabledSources(),baseIds=filters.sourceId&&sourceManager.get(filters.sourceId)?[...new Set([...chosen,filters.sourceId])]:chosen,client=useQueryClient(),allIds=baseIds.filter(id=>{const source=sourceManager.get(id);return !!source&&(!filters.sourceId||filters.sourceId===id)&&(!filters.readableOnly||source.capabilities.readable!==false)&&(!filters.publisherOnly||source.capabilities.publisher)&&(!filters.kind||filters.kind==='ALL'||source.capabilities.originFilter!==false)&&(!filters.kind||filters.kind==='ALL'||!source.capabilities.supportedKinds||source.capabilities.supportedKinds.includes(filters.kind));});
  if(typeof window!=='undefined'&&client)window.__kuroQueryClient=client;
  const text=query.trim();
  const isMobileBrowse=typeof window!=='undefined'&&typeof document!=='undefined'&&window.innerWidth>0&&window.innerWidth<=768&&!text&&!filters.sourceId;
  const ids=isMobileBrowse&&allIds.length>6?allIds.slice(0,6):allIds;
  const filterKey=JSON.stringify(filters),key=JSON.stringify([text,ids,filterKey]),initial=ids.map(sourceId=>({sourceId,page:1}));
  const [state,setState]=React.useState(()=>({key,cursors:initial})),cursors=state.key===key?state.cursors:initial;
  const queries=useQueries({queries:cursors.map(cursor=>({queryKey:['discovery-v2',text,filterKey,cursor.sourceId,cursor.page,cursor.token||''],enabled:enabled&&ids.length>0,staleTime:300000,retry:false,queryFn:()=>fetchDiscoveryPage(query,filters,[cursor])}))});
  const fingerprint=queries.map(row=>row.dataUpdatedAt||0).join('|');
  const pages=React.useMemo(()=>queries.flatMap(row=>row.data?[row.data]:[]),[fingerprint,key]);
  const items=React.useMemo(()=>{
   const rows=mergePages(pages,Boolean(text));
   if(text){
    const norm=v=>String(v||'').toLowerCase().replace(/['’`]/g,'').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
    const qNorm=norm(text);
    const titleScore=(title,isPrimary)=>{
     const tNorm=norm(title);
     if(!tNorm||!qNorm)return relevanceScore(text,title);
     const base=Math.max(relevanceScore(text,title),relevanceScore(qNorm,tNorm));
     if(tNorm===qNorm)return (isPrimary?10500:10000)+base;
     if(tNorm.startsWith(qNorm+' ')||tNorm.startsWith(qNorm))return (isPrimary?6500:6000)+base;
     if(tNorm.includes(qNorm))return (isPrimary?4500:4000)+base;
     return base;
    };
    const scoreMap=new Map();
    for(const row of rows){
     const primary=titleScore(row.title,true);
     const alts=Array.isArray(row.altTitles)?row.altTitles.slice(0,12):[];
     let best=primary;
     for(const t of alts){
      const s=titleScore(t,false);
      if(s>best)best=s;
     }
     scoreMap.set(row,{best,primary});
    }
    rows.sort((a,b)=>{
     const sa=scoreMap.get(a),sb=scoreMap.get(b);
     return (sb.best-sa.best)||Number(!!a.catalogueOnly)-Number(!!b.catalogueOnly)||(sb.primary-sa.primary);
    });
   }
   return rows;
  },[pages,key]);
  const reports=React.useMemo(()=>[...new Map(pages.flatMap(page=>page.reports||[]).map(row=>[row.sourceId,row])).values()],[pages]);
  const planned=new Set(cursors.map(cursor=>cursor.sourceId+'|'+cursor.page+'|'+(cursor.token||''))),latest=new Map();
  cursors.forEach((cursor,index)=>{if(queries[index]?.data)latest.set(cursor.sourceId,queries[index].data);});
  const next=[...latest.values()].flatMap(page=>page.next||[]).filter(cursor=>cursor.page<=25&&!planned.has(cursor.sourceId+'|'+cursor.page+'|'+(cursor.token||'')));
  const isFetching=queries.some(row=>row.isFetching),isPending=enabled&&queries.some(row=>row.isPending),isError=queries.length>0&&queries.every(row=>row.isError);
  const refetch=()=>Promise.all(queries.map(row=>row.refetch()));
  if(typeof window!=='undefined'&&React?.useEffect){
   React.useEffect(()=>{
    const onRepair=()=>{
     setState({key,cursors:initial});
     client.invalidateQueries?.({queryKey:['discovery-v2']});
     refetch().catch(()=>{});
    };
    window.addEventListener('kuro:provider-repair-updated',onRepair);
    return()=>window.removeEventListener('kuro:provider-repair-updated',onRepair);
   },[key]);
  }
  return {items,reports,sourceCount:ids.length,data:pages.length?{pages,pageParams:cursors}:undefined,isLoading:!items.length&&(isPending||isFetching),isPending:!items.length&&(isPending||isFetching),isFetching,isRefetching:isFetching&&pages.length>0,isError,error:queries.find(row=>row.error)?.error,isSuccess:pages.length>0,status:pages.length?'success':isError?'error':'pending',hasNextPage:next.length>0,isFetchingNextPage:queries.some((row,index)=>cursors[index].page>1&&row.isFetching),
   fetchNextPage:()=>{setState(previous=>{const current=previous.key===key?previous.cursors:initial;const seen=new Set(current.map(cursor=>cursor.sourceId+'|'+cursor.page+'|'+(cursor.token||'')));return {key,cursors:[...current,...next.filter(cursor=>!seen.has(cursor.sourceId+'|'+cursor.page+'|'+(cursor.token||'')))]};});return Promise.resolve();},
   refetch,retrySources:()=>{setState({key,cursors:initial});return client.resetQueries({queryKey:['discovery-v2',text,filterKey]});}};
 };
}
