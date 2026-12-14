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
  async function scan(params,serial){
    const button=document.getElementById('scan-toggle'), progress=document.getElementById('scan-progress')
    const signal=controller.signal
    let paused=false,done=0,missing=0,pages=1,total=0
    button.hidden=false;button.textContent='Ⅱ';button.onclick=()=>{paused=!paused;button.textContent=paused?'▶':'Ⅱ'}
    const check=async()=>{while(paused&&serial===sequence)await new Promise(r=>setTimeout(r,250));if(serial!==sequence)throw Error()}
    const json=async path=>{const r=await fetch('/visual-api/'+path,{signal});if(!r.ok)throw Error();return r.json()}
    const query=params.get('sig'), target=params.get('url')
    const key=v=>{const u=new URL(v);return u.hostname.replace(/^www\./,'')+u.pathname.replace(/\.(jpg|jpeg|png)\.webp$/i,'.$1')}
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
    if(!ranked.length)state.textContent=words.searching
    try{
      for(let n=1;n<=pages;n++){
        await check()
        let data;try{data=await json('list?p='+n+'&lang='+params.get('lang'))}catch{if(n===1||serial!==sequence)throw Error();missing++;continue}
        if(n===1){pages=data.pages;total=data.total}
        if(!data.items.length){missing++;continue}
        let next=0
        async function lane(){
          while(next<data.items.length){
            const item=data.items[next++]
            await check()
            try{
              if(item.coverPending){try{await inspect(item,item.image)}catch{missing++}}
              const extra=await json('photos?id='+item.id)
              if(extra.sellerMissing)missing++
              const photos=extra.photos.filter(u=>!item.coverPending||u!==item.image)
              for(let pos=0;pos<photos.length;pos+=3)await Promise.all(photos.slice(pos,pos+3).map(u=>inspect(item,u).catch(()=>missing++)))
            }catch{missing++}
            if(serial!==sequence)return
            done++
            progress.textContent=words.all+' · '+done+' / '+total+(missing?' · '+words.failed+' '+missing:'')
          }
        }
        await Promise.all([lane(),lane()])
      }
      if(serial===sequence){draw();if(missing&&!ranked.length)state.textContent=words.imageError}
    }catch{if(serial===sequence){progress.textContent=words.imageError;if(!ranked.length)state.textContent=words.imageError}}
    finally{if(serial===sequence)button.hidden=true}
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
      if(!response.ok && response.status<500)throw Error()
      const matches=response.ok?await response.json():[]
      if(serial!==sequence)return
      if(upload&&matches.length>1&&matches[0].distance>0){
        // Compare normalized pixels on the closest candidates to break hash ties.
        const raster=async src=>{
          const im=new Image();im.src=src;await im.decode()
          const canvas=document.createElement('canvas');canvas.width=canvas.height=32
          const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,32,32)
          ctx.imageSmoothingQuality='high';ctx.drawImage(im,0,0,32,32)
          return ctx.getImageData(0,0,32,32).data
        }
        const ref=await raster(objectURL)
        await Promise.race([Promise.allSettled(matches.slice(0,6).map(async m=>{
          const test=await raster('/visual-api/thumb?url='+encodeURIComponent(m.image))
          let delta=0
          for(let i=0;i<ref.length;i+=4)for(let c=0;c<3;c++)delta+=Math.abs(test[i+c]-ref[i+c])
          m.error=delta/3072
        })),new Promise(resolve=>setTimeout(resolve,2300))])
        const weight=m=>m.error<16?m.error*.6+m.distance*.12:m.distance+12
        matches.sort((a,b)=>weight(a)-weight(b))
      }
      if(serial!==sequence)return
      ranked=matches
      draw()
      // Re-encoded photos can score a few points above zero. Search newly added images
      // automatically for ambiguous results, or on demand after a close match.
      if(!matches.length||(matches[0].distance>5&&!(matches[0].error<12)))void scan(params,serial)
      else{
        const button=document.getElementById('scan-toggle')
        button.hidden=false;button.textContent=words.all
        button.onclick=()=>scan(params,serial)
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
 const buy=root.querySelector('[data-item-buy]')
 const originalBuy=buy?.href
 const agents=root.querySelector('.pd-agent')
 function syncItem(url){
   if(!buy)return
   const item=url&&(new URL(url).searchParams.get('itemID')||new URL(url).searchParams.get('itemId'))
   if(copyButton)copyButton.dataset.resolved=url||''
   buy.href=item&&/^\d+$/.test(item)?'https://www.cssbuy.com/shop/goodsDetail?type=micro&id='+item:originalBuy
   if(agents)for(const a of agents.querySelectorAll('a')){
     a.dataset.original ||= a.href
     a.href=a.dataset.original.replaceAll(new URL(originalBuy).searchParams.get('id'),new URL(buy.href).searchParams.get('id'))
   }
 }
 document.addEventListener('pointerdown',e=>{if(agents&&!agents.contains(e.target))agents.open=false})
 root.addEventListener('keydown',e=>{if(agents&&e.key==='Escape')agents.open=false})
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
 for(const tiles of root.querySelectorAll('.pd-tiles')){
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
       b.disabled=!!model.skus.length&&!model.skus.some(s=>s.attrs.includes(b.dataset.option)&&previous.every(v=>s.attrs.includes(v)))
     }
     const label=field.querySelector('.pd-selected')
     label.textContent=[...field.querySelectorAll('[data-option]')].find(b=>b.dataset.option===selected.get(field))?.title||''
   }
   if(copyButton){
     target=copyButton.dataset.copyItem
     if(exact?.url){target=exact.url;if(exact.image)setImage(exact.image)}
     else if(chosen.length)target=''
     syncItem(target)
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
         target=b.dataset.styleUrl;syncItem(target)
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
     if(b.dataset.picture){
       if(main)main.alt=b.getAttribute('aria-label')
       setImage(b.dataset.picture)
       for(const a of document.querySelectorAll('.locale-list a')){const u=new URL(a.href);u.searchParams.set('photo',b.dataset.picture);a.href=u.href}
     }
     update()
   }
   if(b===copyButton&&target){
     try{await navigator.clipboard.writeText(target);status.textContent=copyButton.dataset.success
       const sku=new URL(target).searchParams.get('skuId')||new URL(target).searchParams.get('sku_id')
       if(sku)status.textContent+=' · SKU '+sku}
     catch{const input=document.createElement('input');input.readOnly=true;input.value=target;input.setAttribute('aria-label',copyButton.dataset.manual);status.replaceChildren(document.createTextNode(copyButton.dataset.manual+' '),input);input.focus();input.select()}
   }
 })
 if(fields.length)update()
 const filter=root.querySelector('[data-agent-search]')
 filter?.addEventListener('input',()=>{for(const a of agents.querySelectorAll('a'))a.hidden=!a.textContent.toLowerCase().includes(filter.value.trim().toLowerCase())})
 if(model.photo){
   const restored=[...root.querySelectorAll('[data-photo]')].find(b=>b.dataset.photo===model.photo)
   if(restored&&!incoming.size)restored.click()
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
  const saved=JSON.parse(sessionStorage.getItem('CSSBuy-rates'))
  if(saved?.rates?.USD===1&&[...picker.options].every(o=>Number(saved.rates[o.value])>0)&&Date.parse(saved.date)>=Date.parse(fallback.date))data=saved
 }catch{}
 function apply(){
  const currency=picker.value
  const factor=Number(data.rates[currency])
  if(!Number.isFinite(factor)||factor<=0)return
  const format=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency})
  const date=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'medium'}).format(new Date(data.date))
  for(const n of document.querySelectorAll('[data-amount]')){
   n.textContent=format.format(Number(n.dataset.amount)*factor/data.rates[n.dataset.unit])
   n.title=n.dataset.unit+' / '+currency+' · '+date
  }
  for(const el of document.querySelectorAll('[data-fx]')){
   const unit=el.dataset.fx
   el.textContent=unit===currency?date:'1 '+unit+' ≈ '+new Intl.NumberFormat(document.documentElement.lang,{maximumSignificantDigits:5}).format(factor/data.rates[unit])+' '+currency+' · '+date
  }
  const credit=document.querySelector('[data-rate-date]')
  if(credit)credit.textContent=date
  try{localStorage.setItem('CSSBuy-currency',currency)}catch{}
 }
 let initial='USD'
 try{initial=localStorage.getItem('CSSBuy-currency')||'USD'}catch{}
 const supported=[...picker.options].map(option=>option.value)
 if(supported.includes(initial))picker.value=initial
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
  if(fresh?.rates?.USD!==1||!supported.every(code=>Number.isFinite(fresh.rates[code])&&fresh.rates[code]>0)||!Number.isFinite(Date.parse(fresh.date))||Date.parse(fresh.date)<Date.parse(data.date))return
  data=fresh
  try{sessionStorage.setItem('CSSBuy-rates',JSON.stringify(data))}catch{}
  apply()
 }).catch(()=>{})
}

