import {prepareImport} from './importer.mjs';
import {importError,cleanTitle} from './model.mjs';
const accept='.cbz,.zip,.cbr,.rar,.cb7,.7z,.cbt,.tar,.tgz,.tar.gz,.tar.bz2,.tar.xz,.epub,.pdf,.jpg,.jpeg,.png,.webp,.gif,.bmp,.avif';
export function libraryExtension(React,Original,runtime,offline,core){
 const h=React.createElement;
 const size=n=>n<1024*1024?Math.max(1,Math.round(n/1024))+' KiB':(n/1024/1024).toFixed(1)+' MiB';
 function ImportDialog({onClose}){
  React.useSyncExternalStore(runtime.subscribe,runtime.getSnapshot);
  const ref=React.useRef(),fileRef=React.useRef(),folderRef=React.useRef(),controller=React.useRef();
  const [draft,setDraft]=React.useState(),[title,setTitle]=React.useState(''),[busy,setBusy]=React.useState(''),[progress,setProgress]=React.useState(''),[error,setError]=React.useState(''),[result,setResult]=React.useState(),[confirm,setConfirm]=React.useState(''),[drag,setDrag]=React.useState(false),[reverse,setReverse]=React.useState(false),[cover,setCover]=React.useState('');
  React.useEffect(()=>{const previous=document.activeElement;ref.current.showModal?.();if(!ref.current.open)ref.current.setAttribute('open','');fileRef.current?.parentElement.querySelector('button')?.focus();
   return()=>{controller.current?.abort();if(previous?.isConnected)previous.focus({preventScroll:true});};},[]);
  React.useEffect(()=>{if(!draft)return;const url=URL.createObjectURL(reverse?draft.pages[draft.pages.length-1].blob:draft.cover);setCover(url);return()=>URL.revokeObjectURL(url);},[draft,reverse]);
  const close=()=>{if(busy==='save')return;controller.current?.abort();onClose();};
  async function choose(files){
   if(busy||!files?.length)return;const current=new AbortController();controller.current?.abort();controller.current=current;
   setBusy('prepare');setProgress('Opening your comic…');setError('');setDraft(undefined);setResult(undefined);setReverse(false);
   try{const prepared=await prepareImport(files,{signal:current.signal,onProgress:setProgress});if(current.signal.aborted)return;setDraft(prepared);setTitle(prepared.title);}
   catch(e){if(!current.signal.aborted)setError(importError(e));}finally{if(controller.current===current)setBusy('');}
  }
  async function save(){
   if(!draft||busy)return;setBusy('save');setError('');setProgress('Saving to this device…');const current=new AbortController();controller.current=current;
   try{const prepared=reverse?{...draft,pages:[...draft.pages].reverse(),cover:await (await import('./images.mjs')).coverFor(draft.pages[draft.pages.length-1],current.signal)}:draft;
    const saved=await runtime.save(prepared,{title,signal:current.signal});setResult(saved);setDraft(undefined);setProgress('');}
   catch(e){setError(importError(e));}finally{setBusy('');}
  }
  async function action(fn){setError('');try{await fn();}catch(e){setError(importError(e));}}
  const button=(text,props={})=>h('button',{type:'button',...props},text);
  const bookRows=runtime.books.map(book=>h('li',{key:book.id,className:'kuro-local-book'},
   h('img',{src:runtime.cover(book),alt:'',width:42,height:60}),
   h('div',{className:'kuro-local-book-info'},h('strong',{},book.title),h('small',{},book.pageCount+' pages · '+book.format+' · '+size(book.size))),
   h('div',{className:'kuro-local-book-actions'},confirm===book.id?h(React.Fragment,{},h('span',{},'Delete browser copy and progress?'),button('Delete copy',{className:'kuro-local-danger',onClick:()=>action(async()=>{await runtime.delete(book.id);setConfirm('');})}),button('Keep',{onClick:()=>setConfirm('')})):
    h(React.Fragment,{},button('Read',{disabled:!!busy,onClick:()=>action(async()=>{await runtime.read(book.id);onClose();})}),!runtime.inLibrary(book.id)?button('Add to library',{disabled:!!busy,'aria-label':'Add '+book.title+' to library',onClick:()=>action(()=>runtime.add(book.id))}):null,button('Delete files',{disabled:!!busy,'aria-label':'Delete device files for '+book.title,onClick:()=>setConfirm(book.id)})))
  ));
  return h('dialog',{ref,id:'kuro-local-dialog','aria-labelledby':'kuro-local-dialog-title','aria-describedby':'kuro-local-note',className:'kuro-local-dialog',onCancel:e=>{e.preventDefault();close();},onClose:close},
   h('header',{className:'kuro-local-dialog-header'},h('div',{},h('p',{className:'kuro-local-eyebrow'},'YOUR FILES / YOUR STORIES'),h('h2',{id:'kuro-local-dialog-title'},'Import manga')),button('×',{className:'kuro-local-close','aria-label':'Close import',disabled:busy==='save',onClick:close})),
   h('p',{id:'kuro-local-note',className:'kuro-local-note'},'Only reviewed comics can be imported under KURO’s strict content rules. Unreviewed files are refused before preview. Files stay on this browser/device and are never uploaded.'),
   h('section',{className:'kuro-local-drop'+(drag?' is-dragging':''),'aria-label':'Choose manga files',onDragOver:e=>{e.preventDefault();if(!busy)setDrag(true);},onDragLeave:()=>setDrag(false),onDrop:e=>{e.preventDefault();setDrag(false);choose(e.dataTransfer.files);}},
    h('span',{className:'kuro-local-file-icon','aria-hidden':true},'↥'),h('strong',{},'A new story, from your device.'),h('p',{},'Drop one comic or PDF here, or choose image pages.'),
    h('input',{ref:fileRef,id:'kuro-local-files',type:'file',accept,multiple:true,hidden:true,onChange:e=>{choose(e.target.files);e.target.value='';},'aria-label':'Manga files'}),
    h('input',{ref:folderRef,id:'kuro-local-folder',type:'file',accept,multiple:true,webkitdirectory:'',hidden:true,onChange:e=>{const files=Array.from(e.target.files).filter(f=>/\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name)&&!(f.webkitRelativePath||f.name).split('/').some(s=>s.startsWith('.')||s==='__MACOSX'));choose(files);e.target.value='';},'aria-label':'Manga image folder'}),
    h('div',{className:'kuro-local-choices'},button('Choose files',{className:'kuro-local-primary',disabled:!!busy||runtime.loading||!!runtime.error,onClick:()=>fileRef.current.click()}),button('Choose image folder',{disabled:!!busy||runtime.loading||!!runtime.error,onClick:()=>folderRef.current.click()})),
    h('small',{},'CBZ / ZIP · CBR / RAR · CB7 / 7z · CBT / TAR · PDF · image EPUB · image pages'),
    h('small',{},'150 MiB input · 600 pages · 12 MiB per image. One comic per import.')
   ),
   busy?h('div',{className:'kuro-local-progress',role:'status','aria-live':'polite'},h('span',{className:'kuro-local-spinner','aria-hidden':true}),h('span',{},progress),busy==='prepare'?button('Cancel import',{onClick:()=>{controller.current?.abort();setBusy('');setProgress('');setError('Import cancelled. No book was added.');}}):null):null,
   (error||runtime.error)?h('p',{className:'kuro-local-error',role:'alert'},error||runtime.error):null,
   draft?h('section',{className:'kuro-local-draft','aria-label':'Comic preview'},h('img',{src:cover,alt:'First page preview'}),
    h('div',{},h('label',{htmlFor:'kuro-local-title'},'Manga title'),h('input',{id:'kuro-local-title',value:title,maxLength:120,disabled:!!busy,onChange:e=>setTitle(e.target.value),'aria-label':'Manga title'}),h('p',{},draft.pages.length+' pages · '+draft.format+' · '+size(draft.size)),
     h('label',{className:'kuro-local-order'},h('input',{type:'checkbox',checked:reverse,disabled:!!busy,onChange:e=>setReverse(e.target.checked)}),'Reverse page order'),
     h('small',{},'Page order: '+(reverse?[...draft.pages].reverse():draft.pages).slice(0,3).map(p=>p.name).join(' → ')),
     button('Add to library',{className:'kuro-local-primary',disabled:!!busy||!title.trim(),onClick:save}))) :null,
   result?h('section',{id:'kuro-local-result',className:'kuro-local-result',role:'status'},h('strong',{},result.duplicate?'Already imported — ready in your library.':'Added to your library.'),h('p',{},result.book.title+' · '+result.book.pageCount+' pages. Your progress is saved on this device.'),h('div',{className:'kuro-local-choices'},button('Read now',{className:'kuro-local-primary',onClick:()=>action(async()=>{await runtime.read(result.book.id);onClose();})}),button('Back to library',{onClick:close}))) :null,
   h('section',{className:'kuro-local-device-files','aria-label':'Manga stored on this device'},h('div',{className:'kuro-local-section-heading'},h('h3',{},'On this device'),h('span',{},runtime.books.length+' comics')),
    runtime.loading?h('p',{role:'status'},'Opening device storage…'):bookRows.length?h('ul',{},bookRows):h('p',{},'Approved device manga will appear here and in your Library.'),
    runtime.hiddenCount?h('p',{className:'kuro-content-notice'},runtime.hiddenCount+' unverified device comic'+(runtime.hiddenCount===1?' is':'s are')+' hidden. Stored files are preserved.'):null,
    h('small',{},'Deleting files removes KURO’s browser copy and reading progress. Your original file on the device stays intact. Clearing website data also deletes these copies.'))
  );
 }
 function Controls(){
  React.useSyncExternalStore(runtime.subscribe,runtime.getSnapshot);
  if(offline)React.useSyncExternalStore(offline.subscribe,offline.getSnapshot);
  const [open,setOpen]=React.useState(false);
  const [showOffline,setShowOffline]=React.useState(true);
  const [downloadingSample,setDownloadingSample]=React.useState(false);
  const [sampleError,setSampleError]=React.useState('');
  const [repairState,setRepairState]=React.useState(()=>core?.getProviderRepairState?.()||{repairing:false,repairedProviders:13,repairedSeries:0,lastRepairedAt:0});
  const stats=offline?offline.getStats():{chapterCount:0,seriesCount:0,formattedSize:'0 KiB',isOffline:false,manualOfflineMode:false};
  const downloadedChapters=offline?offline.listDownloadedChapters():[];

  React.useEffect(()=>{
   if(typeof window==='undefined')return;
   const onRepairUpdate=e=>{
    setRepairState(e?.detail||core?.getProviderRepairState?.()||{repairing:false,repairedProviders:13,repairedSeries:0,lastRepairedAt:Date.now()});
   };
   window.addEventListener('kuro:provider-repair-updated',onRepairUpdate);
   return()=>window.removeEventListener('kuro:provider-repair-updated',onRepairUpdate);
  },[]);

  const handleToggleOffline=()=>{
   if(!offline)return;
   offline.setOfflineMode(!stats.manualOfflineMode);
  };

  const handleRefreshFix=async()=>{
   if(!core?.repairAndRefreshProviders||repairState.repairing)return;
   setRepairState(prev=>({...prev,repairing:true}));
   try{
    const next=await core.repairAndRefreshProviders({reason:'library-button'});
    setRepairState(next);
   }catch{
    setRepairState(prev=>({...prev,repairing:false}));
   }
  };

  const handleQuickDownload=async()=>{
   if(!core?.downloadQuickOfflineChapter||downloadingSample)return;
   setDownloadingSample(true);
   setSampleError('');
   try{
    await core.downloadQuickOfflineChapter();
    setShowOffline(true);
   }catch(e){
    setSampleError(e?.message||'Could not download chapter right now.');
   }finally{
    setDownloadingSample(false);
   }
  };

  return h('div',{style:{display:'flex',flexDirection:'column',gap:'12px',width:'100%'}},
   h('div',{className:'kuro-local-toolbar',id:'kuro-local-toolbar',style:{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'8px'}},
    h('button',{type:'button',className:'kuro-local-import-button',onClick:()=>setOpen(true)},h('span',{'aria-hidden':true},'＋'),'Import manga'),
    runtime.books.length?h('button',{type:'button',className:'kuro-local-files-button',onClick:()=>setOpen(true)},'Device files · '+runtime.books.length):null,
    h('button',{
     type:'button',
     'data-testid':'kuro-library-refresh-fix-btn',
     disabled:Boolean(repairState.repairing),
     onClick:handleRefreshFix,
     style:{
      minHeight:'38px',
      padding:'6px 14px',
      borderRadius:'10px',
      border:'1px solid #F0B77B',
      background:repairState.repairing?'rgba(240, 183, 123, 0.2)':'linear-gradient(135deg, rgba(240, 183, 123, 0.24), rgba(240, 183, 123, 0.08))',
      color:'#F4EFE6',
      fontSize:'12px',
      fontWeight:800,
      cursor:repairState.repairing?'wait':'pointer',
      whiteSpace:'nowrap'
     }
    },repairState.repairing?'Fixing Missing Provider Data…':`Refresh & Fix Missing Data · ${repairState.repairedProviders||13}/13 Ready`),
    offline?h('button',{
     type:'button',
     'data-testid':'kuro-offline-mode-toggle',
     'aria-pressed':String(Boolean(stats.isOffline)),
     onClick:handleToggleOffline,
     style:{
      minHeight:'38px',
      padding:'6px 14px',
      borderRadius:'10px',
      border:stats.isOffline?'1px solid #34D399':'1px solid rgba(240, 183, 123, 0.3)',
      background:stats.isOffline?'rgba(16, 66, 58, 0.72)':'rgba(24, 21, 18, 0.9)',
      color:stats.isOffline?'#6EE7B7':'#F4EFE6',
      fontSize:'12px',
      fontWeight:700,
      cursor:'pointer',
      whiteSpace:'nowrap'
     }
    },stats.isOffline?'Offline Mode: ON':'Offline Mode: OFF'):null,
    offline?h('button',{
     type:'button',
     'data-testid':'kuro-library-offline-btn',
     onClick:()=>setShowOffline(v=>!v),
     style:{
      minHeight:'38px',
      padding:'6px 14px',
      borderRadius:'10px',
      border:'1px solid rgba(240, 183, 123, 0.28)',
      background:'rgba(24, 21, 18, 0.85)',
      color:'#F0B77B',
      fontSize:'12px',
      fontWeight:700,
      cursor:'pointer',
      whiteSpace:'nowrap'
     }
    },`Offline Cache · ${stats.chapterCount} ch (${stats.formattedSize})`):null,
    open?h(ImportDialog,{onClose:()=>setOpen(false)}):null
   ),
   offline&&showOffline?h('section',{
    'data-testid':'kuro-library-offline-section',
    'aria-label':'Offline chapters cached in IndexedDB',
    style:{
     padding:'16px',
     borderRadius:'16px',
     background:'linear-gradient(145deg, rgba(24, 20, 17, 0.96) 0%, rgba(15, 13, 11, 0.98) 100%)',
     border:stats.isOffline?'1px solid rgba(52, 211, 153, 0.45)':'1px solid rgba(240, 183, 123, 0.24)',
     display:'flex',
     flexDirection:'column',
     gap:'12px'
    }
   },
    h('div',{style:{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',gap:'10px'}},
     h('div',{style:{display:'flex',flexDirection:'column',gap:'3px'}},
      h('span',{style:{fontSize:'11px',fontWeight:800,letterSpacing:'1.2px',color:stats.isOffline?'#34D399':'#F0B77B',textTransform:'uppercase'}},
       stats.isOffline?'OFFLINE MODE ACTIVE · SERVING FROM INDEXEDDB':'OFFLINE CHAPTER CACHE · INDEXEDDB STORAGE'
      ),
      h('span',{style:{fontSize:'12px',color:'#B6A997'}},
       `${stats.chapterCount} downloaded ${stats.chapterCount===1?'chapter':'chapters'} across ${stats.seriesCount} ${stats.seriesCount===1?'series':'series'} · ${stats.formattedSize} stored in IndexedDB`
      )
     ),
     h('div',{style:{display:'flex',alignItems:'center',gap:'8px',flexWrap:'wrap'}},
      h('button',{
       type:'button',
       'data-testid':'kuro-offline-quick-download',
       disabled:downloadingSample,
       onClick:handleQuickDownload,
       style:{
        minHeight:'36px',
        padding:'6px 14px',
        borderRadius:'9px',
        border:'1px solid #F0B77B',
        background:downloadingSample?'rgba(240,183,123,0.18)':'#F0B77B',
        color:downloadingSample?'#F0B77B':'#17130E',
        fontSize:'12px',
        fontWeight:800,
        cursor:downloadingSample?'wait':'pointer',
        whiteSpace:'nowrap'
       }
      },downloadingSample?'Caching to IndexedDB…':'Download Next Chapter Offline'),
      downloadedChapters.length>0?h('button',{
       type:'button',
       'data-testid':'kuro-offline-clear-all',
       onClick:()=>offline.clearAll(),
       style:{
        minHeight:'36px',
        padding:'6px 12px',
        borderRadius:'9px',
        border:'1px solid rgba(244, 63, 94, 0.35)',
        background:'rgba(244, 63, 94, 0.1)',
        color:'#FDA4AF',
        fontSize:'11px',
        fontWeight:700,
        cursor:'pointer',
        whiteSpace:'nowrap'
       }
      },'Clear Offline Cache'):null
     )
    ),
    sampleError?h('p',{role:'alert',style:{margin:0,fontSize:'12px',color:'#FDA4AF'}},sampleError):null,
    downloadedChapters.length===0?h('p',{
     'data-testid':'kuro-offline-empty-state',
     style:{margin:0,fontSize:'12px',color:'#9F9383',lineHeight:1.5}
    },'No chapters cached in IndexedDB yet. Open any series and tap "Download" next to a chapter, or click "Download Next Chapter Offline" above to cache a chapter for reading without internet.'):
    h('div',{
     'data-testid':'kuro-offline-chapter-list',
     style:{display:'flex',flexDirection:'column',gap:'8px'}
    },
     ...downloadedChapters.map(ch=>h('div',{
      key:ch.id,
      'data-testid':'kuro-offline-chapter-item',
      style:{
       display:'flex',
       alignItems:'center',
       justifyContent:'space-between',
       gap:'12px',
       padding:'10px 14px',
       borderRadius:'12px',
       background:'rgba(255,255,255,0.03)',
       border:'1px solid rgba(255,255,255,0.08)',
       flexWrap:'wrap'
      }
     },
      h('div',{style:{display:'flex',flexDirection:'column',gap:'2px',minWidth:'180px',flex:1}},
       h('span',{style:{fontSize:'13px',fontWeight:700,color:'#F4EFE6'}},ch.mangaTitle||'Series'),
       h('span',{style:{fontSize:'11px',color:'#B6A997'}},
        `${ch.title||'Chapter '+ch.chapterNumber} · ${ch.pageCount} pages · ${size(ch.sizeBytes||0)} · IndexedDB`
       )
      ),
      h('div',{style:{display:'flex',alignItems:'center',gap:'8px'}},
       h('button',{
        type:'button',
        'data-testid':'kuro-offline-read-btn',
        'aria-label':`Read ${ch.mangaTitle||'Series'} ${ch.title||'Chapter '+ch.chapterNumber} offline`,
        onClick:()=>core?.openOfflineChapter?.(ch),
        style:{
         minHeight:'34px',
         padding:'5px 12px',
         borderRadius:'8px',
         border:'1px solid rgba(52, 211, 153, 0.5)',
         background:'rgba(16, 66, 58, 0.65)',
         color:'#6EE7B7',
         fontSize:'11px',
         fontWeight:800,
         cursor:'pointer',
         whiteSpace:'nowrap'
        }
       },'Read Offline'),
       h('button',{
        type:'button',
        'data-testid':'kuro-offline-remove-btn',
        'aria-label':`Remove offline copy of ${ch.mangaTitle||'Series'} ${ch.title||'Chapter '+ch.chapterNumber}`,
        onClick:()=>offline.removeChapter(ch.id),
        style:{
         minHeight:'34px',
         padding:'5px 10px',
         borderRadius:'8px',
         border:'1px solid rgba(255,255,255,0.14)',
         background:'rgba(255,255,255,0.04)',
         color:'#D6C7B2',
         fontSize:'11px',
         fontWeight:600,
         cursor:'pointer',
         whiteSpace:'nowrap'
        }
       },'Remove')
      )
     ))
    )
   ):null
  );
 }
 return function LibraryWithImport(props){
  const tree=Original(props);if(!React.isValidElement(tree))return tree;
  const children=React.Children.toArray(tree.props.children),header=children[0];if(!React.isValidElement(header))return tree;
  const inside=React.Children.toArray(header.props.children);inside.splice(2,0,h(Controls,{key:'kuro-local-controls'}));
  inside.push(h('p',{key:'strict-content-rule',className:'kuro-content-notice'},'Strict content rules: adult, suggestive and unverified titles are hidden. Saved entries and files are preserved.'));
  children[0]=React.cloneElement(header,{},inside);return React.cloneElement(tree,{},children);
 };
}
