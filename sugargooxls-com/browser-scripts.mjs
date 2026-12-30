export function visualClient(){
  const words=JSON.parse(document.getElementById('visual-words').textContent)
  const file=document.getElementById('visual-file'),input=document.getElementById('visual-url')
  const preview=document.getElementById('visual-preview'),state=document.getElementById('visual-status'),results=document.getElementById('visual-results')
  let sequence=0,objectURL,ranked=[],controller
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
  async function scan(params,serial,fresh=false){
    const button=document.getElementById('scan-toggle'), progress=document.getElementById('scan-progress')
    const signal=controller.signal
    let paused=false,done=0,missing=0,pages=1,total=0
    button.hidden=false;button.textContent='Ⅱ';button.onclick=()=>{paused=!paused;button.textContent=paused?'▶':'Ⅱ'}
    const check=async()=>{while(paused&&serial===sequence)await new Promise(r=>setTimeout(r,250));if(serial!==sequence)throw Error()}
    const json=async path=>{const r=await fetch('/visual-api/'+path,{signal});if(!r.ok)throw Error();return r.json()}
    const query=params.get('sig'), target=params.get('url')
    const key=v=>{const u=new URL(v);return u.hostname.replace(/^www\./,'')+u.pathname}
    const score=(a,b)=>{
      const bytes=s=>s.match(/../g).map(x=>parseInt(x,16))
      const x=bytes(a),y=bytes(b);let sum=0
      for(let i=0;i<16;i++)sum+=(x[i]^y[i]).toString(2).replace(/0/g,'').length*(i<8?.65:.35)
      for(let i=16;i<28;i++)sum+=Math.abs(x[i]-y[i])*20/3060
      return sum+Math.min(5,3*Math.abs(((x[28]+128)%256)-((y[28]+128)%256))/32)
    }
    async function inspect(item,image){
      await check()
      if(!image)return
      const distance=target?(key(image)===key(target)?0:Infinity):score(query,await signature('/visual-api/thumb?url='+encodeURIComponent(image)))
      if(serial!==sequence||distance>28)return
      const prior=ranked.find(m=>String(m.id)===String(item.id))
      if(prior&&prior.distance<=distance)return
      ranked=ranked.filter(m=>m!==prior).concat({id:item.id,name:item.label||item.name,image,distance}).sort((a,b)=>a.distance-b.distance).slice(0,20)
      draw()
    }
    try{
      for(let n=1;n<=pages;n++){
        await check()
        const data=await json('list?p='+n+'&lang='+params.get('lang'))
        if(n===1){pages=data.pages;total=data.total}
        const stop=fresh&&data.items.some(i=>!i.coverPending)
        if(fresh){data.items=data.items.filter(i=>i.coverPending);if(stop)pages=n;if(!data.items.length)break}
        let next=0
        async function lane(){
          while(next<data.items.length){
            const item=data.items[next++]
            await check()
            try{
              if(item.coverPending){try{await inspect(item,item.image)}catch{missing++}}
              const extra=await json('photos?id='+item.id)
              if(extra.sellerMissing)missing++
              for(const url of extra.photos){try{await inspect(item,url)}catch{missing++}}
            }catch{missing++}
            if(serial!==sequence)return
            done++
            progress.textContent=words.all+' · '+done+' / '+total+(missing?' · '+words.failed+' '+missing:'')
          }
        }
        await Promise.all([lane(),lane()])
      }
    }catch{if(serial===sequence)progress.textContent=words.imageError}
    finally{if(serial===sequence){button.hidden=!fresh;if(fresh){progress.textContent='';button.textContent=words.search+' · '+words.all;button.onclick=()=>scan(params,serial)}}}
  }
  async function search(upload,url){
    const serial=++sequence
    controller?.abort();controller=new AbortController();ranked=[]
    document.getElementById("scan-progress").textContent="";document.getElementById("scan-toggle").hidden=true;
    results.replaceChildren();state.textContent=words.searching;preview.hidden=true;preview.removeAttribute('src')
    if(objectURL)URL.revokeObjectURL(objectURL)
    try{
      const params=new URLSearchParams({lang:document.documentElement.lang})
      if(upload){
        if(upload.size>20*1024*1024||(upload.type&&!upload.type.startsWith('image/')))throw Error()
        objectURL=URL.createObjectURL(upload)
        params.set('sig',await signature(objectURL))
        if(serial!==sequence)return
        preview.src=objectURL;preview.hidden=false
      }else params.set('url',url)
      const response=await fetch('/visual-api/search?'+params,{signal:controller.signal})
      if(!response.ok)throw Error()
      const matches=await response.json()
      if(serial!==sequence)return
      ranked=matches
      draw()
      {
        const button=document.getElementById('scan-toggle')
        button.hidden=false;button.textContent=words.search+' · '+words.all
        button.onclick=()=>scan(params,serial)
        await scan(params,serial,true)
      }
    }catch{
      if(serial!==sequence)return
      state.textContent=words.imageError
      const button=document.getElementById('scan-toggle')
      button.textContent=words.retry;button.hidden=false
      button.onclick=()=>search(upload,url)
    }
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
  if(sessionStorage.sugarPhoto){const data=sessionStorage.sugarPhoto;sessionStorage.removeItem("sugarPhoto");const bytes=Uint8Array.from(atob(data.split(",")[1]),c=>c.charCodeAt(0));search(new Blob([bytes],{type:"image/jpeg"}))}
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

export function bindProduct(){
 const root=document.querySelector('[data-product-view]')
 if(!root)return
 const model=JSON.parse(root.querySelector('.pd-model').textContent)
 const main=root.querySelector('.pd-main img')
 const mainLink=root.querySelector('.pd-main')
 const copyButton=root.querySelector('[data-copy-item]')
 const status=root.querySelector('.pd-status')
 const fields=[...root.querySelectorAll('[data-option-field]')]
 const selected=new Map()
 let target=copyButton?.dataset.copyItem
 const setImage=src=>{
   if(!src||!main)return
   main.src=src
   mainLink.href=src
   const counter=mainLink.querySelector('output')
   if(counter){
     const index=model.gallery.indexOf(src)
     counter.hidden=index<0
     if(index>=0)counter.textContent=(index+1)+' / '+model.gallery.length
   }
 }
 const tiles=root.querySelector('.pd-tiles')
 if(tiles){
   let drag=null,skipClick=false
   tiles.addEventListener('pointerdown',event=>{
     if(event.pointerType!=='mouse'||event.button!==0)return
     drag={id:event.pointerId,y:event.clientY,top:tiles.scrollTop,active:false}
     skipClick=false
   })
   tiles.addEventListener('pointermove',event=>{
     if(!drag||event.pointerId!==drag.id||event.buttons!==1)return
     const delta=drag.y-event.clientY
     if(!drag.active&&Math.abs(delta)<6)return
     if(tiles.scrollHeight<=tiles.clientHeight)return
     if(!drag.active)tiles.setPointerCapture(drag.id)
     drag.active=true;tiles.scrollTop=drag.top+delta
   })
   const end=()=>{skipClick=!!drag?.active;drag=null}
   tiles.addEventListener('pointerup',end)
   tiles.addEventListener('pointercancel',end)
   tiles.addEventListener('dragstart',e=>e.preventDefault())
   tiles.addEventListener('click',event=>{if(skipClick){event.stopPropagation();skipClick=false}},true)
 }
 const incoming=new Set((new URLSearchParams(location.search).get('options')||'').split(',').slice(0,12))
 for(const field of fields){
   const values=[...field.querySelectorAll('[data-option]')]
   if(values.length===1)selected.set(field,values[0].dataset.option)
   const matching=values.filter(v=>v.dataset.picture&&v.dataset.picture===model.photo)
   if(matching.length===1)selected.set(field,matching[0].dataset.option)
   const restored=values.find(v=>incoming.has(v.dataset.option))
   if(restored&&model.skus.some(s=>s.attrs.includes(restored.dataset.option)&&[...selected].every(([f,id])=>f===field||s.attrs.includes(id)))){
     selected.set(field,restored.dataset.option)
     if(restored.dataset.picture)setImage(restored.dataset.picture)
   }
 }
 function update(){
   const chosen=[...selected.values()]
   for(const anchor of document.querySelectorAll('.locale-list a')){
     const targetUrl=new URL(anchor.href)
     if(chosen.length)targetUrl.searchParams.set('options',chosen.join(','))
     else targetUrl.searchParams.delete('options')
     anchor.href=targetUrl.href
   }
   const exact=chosen.length===fields.length&&model.skus.find(s=>s.attrs.length===chosen.length&&chosen.every(k=>s.attrs.includes(k)))
   for(const [index,field] of fields.entries()){
     const previous=fields.slice(0,index).map(f=>selected.get(f)).filter(Boolean)
     for(const b of field.querySelectorAll('[data-option]')){
       b.setAttribute('aria-pressed',String(selected.get(field)===b.dataset.option))
       b.disabled=!model.skus.some(s=>s.attrs.includes(b.dataset.option)&&previous.every(v=>s.attrs.includes(v)))
     }
     const label=field.querySelector('.pd-selected')
     label.textContent=[...field.querySelectorAll('[data-option]')].find(b=>b.dataset.option===selected.get(field))?.title||''
   }
   if(copyButton){
     target=copyButton.dataset.copyItem
     if(exact?.url)target=exact.url
     copyButton.disabled=!!chosen.length&&!exact?.url
     copyButton.textContent=chosen.length?copyButton.dataset.styleText:copyButton.dataset.itemText
   }
   status.textContent=chosen.length&&!exact?model.hint:''
   if(exact?.image)setImage(exact.image)
 }
 root.addEventListener('click',async ev=>{
   const b=ev.target.closest('button')
   if(!b)return
   if(b.dataset.photo){
     status.textContent=''
     setImage(b.dataset.photo)
     for(const anchor of document.querySelectorAll('.locale-list a')){
       const url=new URL(anchor.href)
       url.searchParams.set('photo',b.dataset.photo)
       anchor.href=url.href
     }
     for(const thumb of root.querySelectorAll('[data-photo]'))thumb.setAttribute('aria-pressed',String(thumb===b))
     if(b.dataset.style==='true'){
       selected.clear()
       if(fields.length)update()
       if(copyButton){
         target=b.dataset.styleUrl
         copyButton.disabled=!target
         copyButton.textContent=copyButton.dataset.styleText
       }
       if(!target)status.textContent=model.hint
     }
     return
   }
   if(b.dataset.option){
     for(const thumb of root.querySelectorAll('[data-style=true]'))thumb.setAttribute('aria-pressed','false')
     const field=b.closest('[data-option-field]')
     selected.set(field,b.dataset.option)
     for(const later of fields.slice(fields.indexOf(field)+1)){
       const pos=fields.indexOf(later)
       const needed=fields.slice(0,pos+1).map(f=>selected.get(f)).filter(Boolean)
       if(!model.skus.some(s=>needed.every(v=>s.attrs.includes(v))))selected.delete(later)
     }
     if(b.dataset.picture)setImage(b.dataset.picture)
     update()
   }
   if(b===copyButton&&target){
     try{await navigator.clipboard.writeText(target);status.textContent=copyButton.dataset.success}
     catch{const input=document.createElement('input');input.readOnly=true;input.value=target;input.setAttribute('aria-label',copyButton.dataset.manual);status.replaceChildren(document.createTextNode(copyButton.dataset.manual+' '),input);input.focus();input.select()}
   }
 })
 if(fields.length)update()
 else if(model.photo){
   const restored=[...root.querySelectorAll('[data-photo]')].find(b=>b.dataset.photo===model.photo)
   if(restored)restored.click()
 }
}

export function bindLanguagePicker(){
 const picker=document.querySelector('.locale-picker')
 const summary=picker.querySelector('summary')
 document.addEventListener('pointerdown',event=>{if(picker.open&&!picker.contains(event.target))picker.open=false})
 picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;summary.focus()}})
}

export function moneyScript(){
 const picker=document.querySelector('#currency')
 const fallback=JSON.parse(document.getElementById('rate-seed').textContent)
 let data=fallback
 try{
  const saved=JSON.parse(sessionStorage.getItem('sugargoo-rates'))
  if(saved?.rates?.USD===1&&[...picker.options].every(o=>Number(saved.rates[o.value])>0)&&Date.parse(saved.date)>=Date.parse(fallback.date))data=saved
 }catch{}
 function apply(){
  const currency=picker.value
  const factor=Number(data.rates[currency])/Number(data.rates.CNY)
  if(!Number.isFinite(factor)||factor<=0)return
  const format=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency})
  const date=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'medium'}).format(new Date(data.date))
  for(const n of document.querySelectorAll('[data-cny]')){
   n.textContent=format.format(Number(n.dataset.cny)*factor)
   n.title='CNY / '+currency+' · '+date
  }
  const credit=document.querySelector('[data-rate-date]')
  if(credit)credit.textContent=date
  try{localStorage.setItem('sugargoo-currency',currency)}catch{}
 }
 let initial='USD'
 try{initial=localStorage.getItem('sugargoo-currency')||'USD'}catch{}
 if([...picker.options].some(o=>o.value===initial))picker.value=initial
 window.addEventListener('currency-refresh',apply)
 const selectors=[...document.querySelectorAll('[data-currency]')]
 for(const select of selectors){
  select.value=picker.value
  select.addEventListener('change',()=>{
   for(const other of selectors)other.value=select.value
   apply()
  })
 }
 apply()
 fetch('/exchange-rates.json').then(r=>r.ok?r.json():null).then(fresh=>{
  if(fresh?.rates?.USD!==1||!(fresh.rates.CNY>0)||!(fresh.rates[picker.value]>0)||Date.parse(fresh.date)<Date.parse(data.date))return
  data=fresh
  try{sessionStorage.setItem('sugargoo-rates',JSON.stringify(data))}catch{}
  apply()
 }).catch(()=>{})
}

export function switchCover(){
 const cover=document.querySelector('.cover')
 const frames=cover.querySelectorAll('.frame'),thumbs=cover.querySelectorAll('[data-index]')
 let n=0,start
 function show(k){
   n=(k+frames.length)%frames.length
   frames.forEach((f,i)=>{f.hidden=i!==n;thumbs[i].setAttribute('aria-pressed',String(i===n))})
   cover.querySelector('output').textContent=String(n+1).padStart(2,'0')
 }
 cover.querySelectorAll('[data-shift]').forEach(b=>b.onclick=()=>show(n+Number(b.dataset.shift)))
 thumbs.forEach((b,i)=>b.onclick=()=>show(i))
 cover.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(n+(e.key==='ArrowRight'?1:-1))}})
 const stage=cover.querySelector('.stage')
 stage.ontouchstart=e=>start=e.touches[0]
 stage.ontouchend=e=>{const p=e.changedTouches[0];if(start&&Math.abs(p.clientX-start.clientX)>Math.max(38,Math.abs(p.clientY-start.clientY)))show(n+(p.clientX<start.clientX?1:-1))}
}
export function finderClient(){
 const $=s=>document.querySelector(s),box=$('#finder'),base=box.dataset.base,input=$('#finderForm input'),file=$('#fileX'),instant=$('#instant')
 let recent=[],seq=0,timer
 try{recent=JSON.parse(localStorage.sugarHistory||'[]')}catch{}
 function go(v){v=v.trim();if(!v)return;try{localStorage.sugarHistory=JSON.stringify([v,...recent.filter(a=>a!==v)].slice(0,6))}catch{}
 let d=v;try{d=decodeURIComponent(v)}catch{}
 const id=d.match(/(?:itemID=|^)(\d{9,16})\b/i)?.[1]
 if(id)location.href=base+'converter/?id='+id
 else if(/^#?\d{1,7}$/.test(v))location.href=base+'product/'+v.replace('#','')+'/'
 else if(/^[a-z]{2,5}\d{8,20}[a-z]{0,3}$/i.test(v))location.href=base+'tracking/?code='+encodeURIComponent(v)
 else location.href=base+'spreadsheet/?q='+encodeURIComponent(v)}
 function open(){if(!box.open)box.showModal();input.focus()}
 for(const el of document.querySelectorAll('form.search:not(.toolform):not(#visual-form)')){
 el.onsubmit=e=>{e.preventDefault();open()}
 el.onclick=e=>{e.preventDefault();open()}
 el.querySelector('input').onkeydown=e=>{if(e.key.length===1&&!e.ctrlKey&&!e.metaKey){e.preventDefault();open();input.value=e.key;input.dispatchEvent(new Event('input'))}}
 }
 for(const v of recent){const b=document.createElement('button');b.textContent=v;b.onclick=()=>go(v);$('#recentX .chips').append(b);$('#recentX').hidden=false}
 $('#finderForm').onsubmit=e=>{e.preventDefault();go(input.value)}
 $('#esc').onclick=()=>box.close()
 box.onclick=e=>{if(e.target===box)box.close()}
 $('#linkX').onclick=async()=>{input.select();try{const v=await navigator.clipboard.readText();if(v){input.value=v;input.dispatchEvent(new Event('input'))}}catch{}}
 box.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>go(b.dataset.key))
 box.onkeydown=e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const a=[...box.querySelectorAll('[data-key],a')];a[(a.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+a.length)%a.length]?.focus()}
 input.oninput=()=>{clearTimeout(timer);const n=++seq,v=input.value.trim();instant.hidden=true
 if(v.length<2||v.includes('://'))return
 timer=setTimeout(async()=>{try{const hits=await(await fetch('/suggest?lang='+document.documentElement.lang+'&q='+encodeURIComponent(v))).json()
 if(seq!==n)return;instant.replaceChildren()
 for(const p of hits){let a=document.createElement('a'),i=new Image();i.src=p.image;i.referrerPolicy='no-referrer';a.href=base+'product/'+p.id+'/';a.append(i,document.createTextNode(p.name+(p.price?' · ¥'+p.price:'')));instant.append(a)}
 instant.hidden=!hits.length}catch{}},230)}
 async function photo(f){if(!f)return;try{let b=await createImageBitmap(f),c=document.createElement('canvas'),k=Math.min(1,1000/Math.max(b.width,b.height));c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);sessionStorage.sugarPhoto=c.toDataURL('image/jpeg',.94);location.href=base+'image-search/'}catch{file.click()}}
 box.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>file.click());file.onchange=()=>photo(file.files[0]);box.ondragover=e=>e.preventDefault();box.ondrop=e=>{e.preventDefault();photo(e.dataTransfer.files[0])};box.onpaste=e=>{if(e.clipboardData.files[0]){e.preventDefault();e.stopPropagation();photo(e.clipboardData.files[0])}}
 const deck=$('.listing .cards')
 if(deck){
 const rows=[...deck.children],original=rows.slice(),price=a=>Number(a.querySelector('[data-cny]')?.dataset.cny||0)
 function view(v){deck.classList.toggle('rows',v==='rows');document.querySelectorAll('[data-view]').forEach(a=>a.classList.toggle('chosen',a.dataset.view===v));localStorage.sugarView=v}
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));view(localStorage.sugarView||'grid')
 function apply(){const dir=+$('#order').value,max=+$('#max').value;for(const a of dir?rows.sort((a,b)=>dir*(price(a)-price(b))):original){a.hidden=!!max&&(!price(a)||price(a)>max);deck.append(a)}$('#emptyX').hidden=rows.some(a=>!a.hidden)}
 $('#order').onchange=$('#max').oninput=apply;apply()
 }
 document.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('chosen',b===btn));document.querySelectorAll('[data-pane]').forEach(el=>el.hidden=el.dataset.pane!==btn.dataset.tab)})
 for(const row of document.querySelectorAll('.compareRow'))row.oninput=()=>{row.querySelector('output').textContent=[...row.querySelectorAll('input')].reduce((sum,el)=>sum+Number(el.value),0).toFixed(2)}
 const conv=$('#convert');if(conv)conv.onsubmit=e=>{e.preventDefault();go(conv.elements.query.value)}
}
