import {imageNames,imageMeta,imageReferences,imageSignatures} from './visual-data.mjs'
import {pageNames,localName,languages} from './i18n.mjs'
import {detail} from './source.mjs'

let signatures, urlPositions
const sourceUrl=path=>path.startsWith('/')?'https://www.cnfanshp.com'+path:path
const bitCounts=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length)
const stride=29

// A resized seller duplicate can differ by less than half a distance point from the source photo.
function compareMatches(left,right){
  const gap=Math.floor(left.distance*2)-Math.floor(right.distance*2)
  if(gap)return gap
  const firstOrigin=left.image.startsWith('https://www.cnfanshp.com/')
  const secondOrigin=right.image.startsWith('https://www.cnfanshp.com/')
  return Number(secondOrigin)-Number(firstOrigin)||left.distance-right.distance||left.id-right.id
}
function matchesForSignature(descriptor) {
  if(!signatures) signatures=Uint8Array.from(atob(imageSignatures),value=>value.charCodeAt(0))
  const results=new Map()
  for(let i=0,offset=0;i<imageReferences.length;i++,offset+=stride) {
    let ph=0,dh=0
    for(let k=0;k<8;k++) {
      ph+=bitCounts[descriptor[k]^signatures[offset+k]]
      dh+=bitCounts[descriptor[k+8]^signatures[offset+8+k]]
    }
    const hashDistance=.65*ph+.35*dh
    if(hashDistance>28)continue
    let rgb=0
    for(let k=16;k<28;k++)rgb+=Math.abs(descriptor[k]-signatures[offset+k])
    const aspect=signatures[offset+28]
    const distance=hashDistance+rgb*20/(12*255)+Math.min(5,3*Math.abs(descriptor[28]-(aspect>127?aspect-256:aspect))/32)
    if(distance>28)continue
    const ref=imageReferences[i]
    for(let k=1;k<ref.length;k++){
      const previous=results.get(ref[k])
      const candidate={id:ref[k],image:sourceUrl(ref[0]),distance}
      if(!previous||compareMatches(candidate,previous)<0)results.set(ref[k],candidate)
    }
  }
  return [...results.values()].sort(compareMatches).slice(0,20)
}

function matchesForUrl(value) {
  let u
  try{u=new URL(value)}catch{return []}
  if(!['http:','https:'].includes(u.protocol))return []
  const source=['cnfanshp.com','www.cnfanshp.com'].includes(u.hostname)?u.pathname:'https://'+u.hostname+u.pathname
  if(!urlPositions){
    urlPositions=new Map()
    for(const row of imageReferences)urlPositions.set(row[0].split('?')[0],row)
  }
  const row=urlPositions.get(source)
  return row?row.slice(1).map(id=>({id,image:sourceUrl(row[0])})):[]
}

export async function visualApi(request) {
  const u=new URL(request.url)
  if(request.method!=='GET')return new Response(null,{status:405})
  if(u.pathname==='/visual-api/coverage')return Response.json(imageMeta)
  if(u.pathname!=='/visual-api/search')return new Response(null,{status:404})
  const requested=u.searchParams.get('lang');const lang=Object.hasOwn(languages,requested)?requested:'en'
  let result
  if(u.searchParams.has('url'))result=matchesForUrl(u.searchParams.get('url').slice(0,2048))
  else {
    const value=u.searchParams.get('sig')||''
    if(!/^[0-9a-f]{58}$/i.test(value))return new Response(null,{status:400})
    const q=Array.from(value.match(/../g),n=>parseInt(n,16))
    if(q[28]>127)q[28]-=256
    result=matchesForSignature(q)
  }
  const labels=await pageNames(result.map(hit=>imageNames[hit.id]),lang);
  return Response.json(result.map(hit=>({...hit,name:labels.get(imageNames[hit.id])})));

}

// Only the comparison signature or the pasted catalog URL leaves the browser.
function visualClient(){
  const words=JSON.parse(document.getElementById('visual-words').textContent)
  const file=document.getElementById('visual-file'),input=document.getElementById('visual-url')
  const preview=document.getElementById('visual-preview'),state=document.getElementById('visual-status'),results=document.getElementById('visual-results')
  let sequence=0,objectURL,ranked=[]
  const hex=v=>(v&255).toString(16).padStart(2,'0')
  const bits=values=>{
    let s=''
    for(let i=0;i<values.length;i+=8){let byte=0;for(let j=0;j<8;j++)byte=byte*2+Number(values[i+j]);s+=hex(byte)}
    return s
  }
  async function signature(src){
    const image=new Image();image.src=src;await image.decode()
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
    function pixels(w,h) {
      canvas.width=w;canvas.height=h;ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)
      ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,w,h)
      return ctx.getImageData(0,0,w,h).data
    }
    const gray=data=>Array.from({length:data.length/4},(_,i)=>Math.round(.299*data[4*i]+.587*data[4*i+1]+.114*data[4*i+2]))
    const lum=gray(pixels(32,32)),dct=[],cos=Array.from({length:8},(_,k)=>Array.from({length:32},(_,n)=>Math.cos(Math.PI*(2*n+1)*k/64)))
    for(let y=0;y<8;y++)for(let x=0;x<8;x++){
      let sum=0
      for(let i=0;i<32;i++)for(let j=0;j<32;j++)sum+=lum[i*32+j]*cos[y][i]*cos[x][j]
      dct.push(sum)
    }
    const median=dct.slice(1).sort((a,b)=>a-b)[31],gradient=gray(pixels(9,8)),diff=[]
    for(let y=0;y<8;y++)for(let x=0;x<8;x++)diff.push(gradient[y*9+x+1]>gradient[y*9+x])
    const color=pixels(4,4),channels=[]
    for(let y=0;y<4;y+=2)for(let x=0;x<4;x+=2)for(let k=0;k<3;k++){
      let sum=0
      for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++)sum+=color[((y+dy)*4+x+dx)*4+k]
      channels.push(hex(Math.round(sum/4)))
    }
    return bits(dct.map(v=>v>median))+bits(diff)+channels.join('')+hex(Math.max(-127,Math.min(127,Math.round(Math.log(image.naturalWidth/image.naturalHeight)*32))))
  }
  async function search(upload,url){
    const serial=++sequence
    results.replaceChildren();state.textContent=words.searching;preview.hidden=true;preview.removeAttribute('src')
    if(objectURL)URL.revokeObjectURL(objectURL)
    try{
      const params=new URLSearchParams({lang:document.documentElement.lang})
      if(upload){
        if(upload.size>20*1024*1024||!upload.type.startsWith('image/'))throw Error()
        objectURL=URL.createObjectURL(upload)
        params.set('sig',await signature(objectURL))
        if(serial!==sequence)return
        preview.src=objectURL;preview.hidden=false
      }else params.set('url',url)
      const response=await fetch('/visual-api/search?'+params)
      if(!response.ok)throw Error()
      const matches=await response.json()
      if(serial!==sequence)return
      ranked=matches
      draw()

    }catch{if(serial===sequence)state.textContent=words.imageError}
  }
  function draw(){
    state.textContent=ranked.length?words.matches+' · '+ranked.length:words.empty
    const links=ranked.map(m=>{
      const a=document.createElement('a');a.className='card';a.href=words.base+'product/'+m.id+'/?photo='+encodeURIComponent(m.image)
      const div=document.createElement('div');div.className='photo';const im=document.createElement('img');im.src=m.image;im.loading='lazy';im.alt=m.name;im.referrerPolicy='no-referrer';div.append(im)
      const name=document.createElement('h3');name.textContent=m.name;a.append(div,name);return a
    })
    results.replaceChildren(...links)
  }
  file.addEventListener('change',()=>{if(file.files[0])search(file.files[0]);file.value=''})
  document.getElementById('visual-form').addEventListener('submit',e=>{e.preventDefault();if(input.value.trim())search(null,input.value.trim())})
  document.addEventListener('paste',e=>{
    const pasted=[...(e.clipboardData?.items||[])].find(item=>item.kind==='file'&&item.type.startsWith('image/'))?.getAsFile()
    if(pasted){e.preventDefault();search(pasted)}
  })
  const zone=document.getElementById('visual-drop')
  zone.addEventListener('dragover',event=>{event.preventDefault();zone.classList.add('over')})
  zone.addEventListener('dragleave',()=>zone.classList.remove('over'))
  zone.addEventListener('drop',event=>{event.preventDefault();zone.classList.remove('over');if(event.dataTransfer.files[0])search(event.dataTransfer.files[0])})
}
export function visualView({lang,t,escape,base}){
  const words=Object.fromEntries(['matches','searching','imageError','empty'].map(k=>[k,t[k]]));words.base=base;words.version=imageMeta.sourceImages
  return '<section class="visual"><h1>'+escape(t.imgSearch)+'</h1><p>'+escape(t.imageHint)+'</p><div id="visual-drop" class="visual-drop"><label class="btn" for="visual-file">'+escape(t.uploadImage)+'</label><input type="file" accept="image/*" id="visual-file"><small>JPG · PNG · WebP</small><img id="visual-preview" alt="" hidden></div><form id="visual-form" class="search"><input type="url" id="visual-url" required placeholder="'+escape(t.imageUrl)+'" aria-label="'+escape(t.imageUrl)+'"><button>'+escape(t.search)+'</button></form><p id="visual-status" role="status" aria-live="polite"></p><div id="visual-results" class="cards"></div></section><script type="application/json" id="visual-words">'+JSON.stringify(words).replace(/</g,'\\u003c')+'</script><script>('+visualClient.toString()+')()</script>'
}
