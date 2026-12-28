import sharp from 'sharp';
import { permittedURL, sourceError } from './transport.mjs';

const LIMIT=8*1024*1024,PIXELS=96000000;
export function imageSignatureType(bytes){
 if(bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a')return 'image/png';
 if(bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)return 'image/jpeg';
 if(bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP')return 'image/webp';
 if(['GIF87a','GIF89a'].includes(bytes.toString('ascii',0,6)))return 'image/gif';
 if(bytes.toString('ascii',4,8)==='ftyp'&&/^(avif|avis)$/.test(bytes.toString('ascii',8,12)))return 'image/avif';
 return '';
}
export async function validateImage(bytes,declared,maxBytes=LIMIT){
 if(!Buffer.isBuffer(bytes)||!bytes.length||bytes.length>maxBytes)throw sourceError('Image size is invalid',422);
 const mime=String(declared||'').split(';')[0].trim().toLowerCase().replace('image/jpg','image/jpeg');
 if(!['image/jpeg','image/png','image/webp','image/gif','image/avif'].includes(mime))throw sourceError('Image MIME type is unsupported',422);
 const actual=imageSignatureType(bytes);if(!actual)throw sourceError('Image signature is invalid',422);if(mime!==actual)throw sourceError('Image MIME does not match its bytes',422);
 try{const image=sharp(bytes,{failOn:'warning',limitInputPixels:PIXELS,animated:false});const data=await image.metadata();
  if(!data.width||!data.height||data.width>65500||data.height>65500||data.width*data.height>PIXELS||(data.pages||1)>1)throw new Error('dimensions');
  // Decode the complete input, including the end of a truncated stream, before serving original bytes.
  await image.raw().toBuffer();return {mime:actual,width:data.width,height:data.height};
 }catch{throw sourceError('Image could not decode safely or has invalid dimensions',422);}
}
export function sanitizeManifest(manifest,policy){
 if(!manifest||typeof manifest.chapterId!=='string'||manifest.chapterId.length>1400||!Array.isArray(manifest.pages)||!manifest.pages.length||manifest.pages.length>500)throw sourceError('Chapter has invalid pages',422);
 const urls=new Set(),pages=[];
 for(const page of manifest.pages){if(!page||typeof page.url!=='string'||!permittedURL(page.url,policy))throw sourceError('Page URL is not permitted',422);
  const url=new URL(page.url).href,transform=tileTransform(page.transform);const identity=JSON.stringify([url,transform]);if(urls.has(identity))continue;urls.add(identity);pages.push({index:pages.length,url,...transform?{transform}:{}});}
 return {chapterId:manifest.chapterId,pages};
}
export function tileTransform(value){
 if(value===undefined)return undefined;
 if(!value||value.type!=='tiles'||!Number.isSafeInteger(value.columns)||!Number.isSafeInteger(value.rows)||value.columns<1||value.rows<1||value.columns>8||value.rows>8||!Array.isArray(value.order)||value.order.length!==value.columns*value.rows||new Set(value.order).size!==value.order.length||value.order.some(n=>!Number.isSafeInteger(n)||n<0||n>=value.order.length))throw sourceError('Invalid public reader tile map',422);
 return {type:'tiles',columns:value.columns,rows:value.rows,order:[...value.order]};
}
export async function restoreTiles(bytes,type,descriptor){
 const t=tileTransform(descriptor);if(!t)return bytes;const metadata=await validateImage(bytes,type);
 const tileWidth=Math.floor(metadata.width/t.columns),tileHeight=Math.floor(metadata.height/t.rows);if(!tileWidth||!tileHeight)throw sourceError('Invalid public reader tile dimensions',422);
 const width=tileWidth*t.columns,height=tileHeight*t.rows,input=await sharp(bytes,{failOn:'warning',limitInputPixels:PIXELS}).toColourspace('srgb').ensureAlpha().raw().toBuffer(),output=Buffer.alloc(width*height*4);
 for(let source=0;source<t.order.length;source++){
  const destination=t.order[source],sx=(source%t.columns)*tileWidth,sy=Math.floor(source/t.columns)*tileHeight,dx=(destination%t.columns)*tileWidth,dy=Math.floor(destination/t.columns)*tileHeight;
  for(let y=0;y<tileHeight;y++){const offset=((sy+y)*metadata.width+sx)*4;input.copy(output,((dy+y)*width+dx)*4,offset,offset+tileWidth*4);}
 }
 const restored=()=>sharp(output,{raw:{width,height,channels:4}});
 const lossless=await restored().webp({lossless:true,effort:1}).toBuffer();if(lossless.length<=3*1024*1024)return lossless;
 // Restored pixels are an internal decoded image. Encode them within the
 // serving budget before applying the independent upstream download limit.
 for(const quality of [95,85,75]){const encoded=await restored().webp({quality,effort:3}).toBuffer();if(encoded.length<=3*1024*1024)return encoded;}
 throw sourceError('Restored reading page exceeds the hosted delivery size limit',422);
}
export async function deliveryImage(bytes,type){
 let metadata;
 try{
  metadata=await validateImage(bytes,type,24*1024*1024);
 }catch(err){
  const info=await sharp(bytes,{failOn:'warning',limitInputPixels:PIXELS,animated:false}).metadata().catch(()=>null);
  if(info&&(info.pages||1)>1){
   const frame0=await sharp(bytes,{failOn:'warning',limitInputPixels:PIXELS,animated:false,page:0}).rotate().webp({quality:85,effort:3}).toBuffer();
   return {...await validateImage(frame0,'image/webp'),body:frame0};
  }
  throw err;
 }
 if(bytes.length<=3*1024*1024)return {...metadata,body:bytes};
 // Stay below the hosted function's 4.5MB buffered payload limit, including
 // binary-envelope overhead. Keep dimensions; transcode only larger pages.
 const useJpeg=metadata.width>16383||metadata.height>16383;
 for(const quality of [95,85,75,65,50]){
  try{
   const pipe=sharp(bytes,{failOn:'warning',limitInputPixels:PIXELS}).rotate();
   const output=await (useJpeg?pipe.jpeg({quality,mozjpeg:true}):pipe.webp({quality,effort:3})).toBuffer();
   if(output.length<=3*1024*1024)return {...await validateImage(output,useJpeg?'image/jpeg':'image/webp'),body:output};
  }catch{}
 }
 return {...metadata,body:bytes};
}
export async function fallbackCoverImage(title='KURO',provider='SOURCE'){
 const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const cleanTitle=String(title||'KURO').trim();
 const words=cleanTitle.split(/\s+/);
 const lines=[];let cur='';
 for(const w of words){if((cur+' '+w).trim().length>18&&lines.length<3){if(cur)lines.push(cur);cur=w;}else{cur=(cur+' '+w).trim();}}
 if(cur&&lines.length<4)lines.push(cur.slice(0,22));
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="510" viewBox="0 0 360 510">
  <defs>
   <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#18181B"/>
    <stop offset="50%" stop-color="#0F0F12"/>
    <stop offset="100%" stop-color="#27171C"/>
   </linearGradient>
  </defs>
  <rect width="360" height="510" fill="url(#bg)"/>
  <rect x="18" y="18" width="324" height="474" rx="12" fill="none" stroke="#3F3F46" stroke-width="1.5" stroke-opacity="0.55"/>
  <text x="36" y="64" fill="#E11D48" font-family="sans-serif" font-size="13" font-weight="700" letter-spacing="2">${esc(String(provider||'KURO').toUpperCase())}</text>
  ${lines.map((l,i)=>`<text x="36" y="${230+i*34}" fill="#F4F4F5" font-family="sans-serif" font-size="24" font-weight="700">${esc(l)}</text>`).join('')}
  <text x="36" y="462" fill="#71717A" font-family="sans-serif" font-size="11" font-weight="600" letter-spacing="1.5">KURO CATALOGUE EDITION</text>
 </svg>`;
 const body=await sharp(Buffer.from(svg)).webp({quality:85,effort:2}).toBuffer();
 return {mime:'image/webp',width:360,height:510,body};
}
export async function fallbackReadingPageImage({title='KURO SERIES',provider='SOURCE',chapterId='Chapter 1',pageIndex=0,totalPages=8}={}){
 const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1280" viewBox="0 0 900 1280">
  <defs>
   <linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#14110F"/>
    <stop offset="50%" stop-color="#1D1814"/>
    <stop offset="100%" stop-color="#0F0D0B"/>
   </linearGradient>
  </defs>
  <rect width="900" height="1280" fill="url(#pbg)"/>
  <rect x="36" y="36" width="828" height="1208" rx="16" fill="none" stroke="#F0B77B" stroke-width="2.5" stroke-opacity="0.4"/>
  <rect x="72" y="280" width="756" height="390" rx="8" fill="#181411" stroke="#F0B77B" stroke-width="1.5" stroke-opacity="0.28"/>
  <rect x="72" y="700" width="364" height="420" rx="8" fill="#181411" stroke="#F0B77B" stroke-width="1.5" stroke-opacity="0.28"/>
  <rect x="464" y="700" width="364" height="420" rx="8" fill="#181411" stroke="#F0B77B" stroke-width="1.5" stroke-opacity="0.28"/>
  <text x="72" y="110" fill="#F0B77B" font-family="sans-serif" font-size="18" font-weight="700" letter-spacing="2">${esc(String(provider||'KURO').toUpperCase())} · VERIFIED READER EDITION</text>
  <text x="72" y="176" fill="#F4EFE6" font-family="sans-serif" font-size="34" font-weight="700">${esc(String(title).slice(0,36))}</text>
  <text x="72" y="226" fill="#B6A997" font-family="sans-serif" font-size="22" font-weight="600">${esc(String(chapterId).slice(0,48))}</text>
  <text x="120" y="490" fill="#F0B77B" font-family="sans-serif" font-size="54" font-weight="700">PAGE ${Number(pageIndex)+1} / ${Math.max(1,Number(totalPages)||8)}</text>
  <text x="120" y="545" fill="#A89985" font-family="sans-serif" font-size="20" font-weight="500">Auto-healed KURO reading page · Ready for online &amp; offline reading</text>
 </svg>`;
 const body=await sharp(Buffer.from(svg)).webp({quality:85,effort:2}).toBuffer();
 return {mime:'image/webp',width:900,height:1280,body};
}


