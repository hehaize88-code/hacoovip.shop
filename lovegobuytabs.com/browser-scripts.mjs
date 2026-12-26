export {visualClient} from './scanner.mjs'
export function bindProduct(){
 const root=document.querySelector('[data-product-view]')
 if(!root)return
 for(const a of root.querySelectorAll('.pd-agent-list a')){
  const button=document.createElement('button')
  button.type='button';button.textContent='⧉';button.title=root.querySelector('.pd-copy').dataset.itemText.replace('Weidian',a.textContent).replace('微店',a.textContent)
  button.setAttribute('aria-label',button.title)
  button.onclick=async()=>{try{await navigator.clipboard.writeText(a.href);button.textContent='✓';setTimeout(()=>button.textContent='⧉',1700)}catch{const input=document.createElement('input');input.value=a.href;input.readOnly=true;status.replaceChildren(input);input.select()}}
  a.after(button)
 }
 document.addEventListener('click',e=>{if(!e.target.closest('.pd-agent'))root.querySelector('.pd-agent')?.removeAttribute('open')})
 
 const model=JSON.parse(root.querySelector('.pd-model').textContent)
 const main=root.querySelector('.pd-main img')
 const mainLink=root.querySelector('.pd-main')
 const copyButton=root.querySelector('[data-copy-item]')
 const status=root.querySelector('.pd-status')
 try{
   const id=location.pathname.split('/').filter(Boolean).at(-1)
   const entries=JSON.parse(localStorage.getItem('lovegobuy-recent')||'{}')
   entries[id]=Date.now()
   localStorage.setItem('lovegobuy-recent',JSON.stringify(Object.fromEntries(Object.entries(entries).sort((a,b)=>b[1]-a[1]).slice(0,16))))
 }catch{}
 const fields=[...root.querySelectorAll('[data-option-field]')]
 const selected=new Map()
 let target=copyButton?.dataset.copyItem
 const setImage=src=>{
   if(!src||!main)return
   main.onerror=()=>{main.onerror=null;main.src=src.includes('.geilicdn.com/')?'/variant-image?url='+encodeURIComponent(src):new URL(src).pathname}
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
     if(b.dataset.picture){
       setImage(b.dataset.picture)
       for(const anchor of document.querySelectorAll('.locale-list a')){
         const next=new URL(anchor.href);next.searchParams.set('photo',b.dataset.picture);anchor.href=next.href
       }
     }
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
  const saved=JSON.parse(sessionStorage.getItem('lovegobuy-rates'))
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
  try{localStorage.setItem('lovegobuy-currency',currency)}catch{}
 }
 let initial='USD'
 try{initial=localStorage.getItem('lovegobuy-currency')||'USD'}catch{}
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
  try{sessionStorage.setItem('lovegobuy-rates',JSON.stringify(data))}catch{}
  apply()
 }).catch(()=>{})
}

export async function translateReading(){
 const story=document.querySelector('[data-story]'),lang=document.documentElement.lang
 if(!story||lang==='en'||lang==='zh-CN')return
 const parts=Array.from(story.querySelectorAll('[data-reading]'))
 let n=0
 async function lane(){
  while(n<parts.length){
   const start=n;n+=3
   for(let tryNum=0;tryNum<2;tryNum++){
    try{
      const target='/read-section?'+new URLSearchParams({lang,part:start,post:story.dataset.story})
      const response=await fetch(target)
      if(!response.ok)continue
      const result=await response.json()
      result.forEach((v,i)=>parts[start+i].textContent=v)
      break
    }catch{}
   }
  }
 }
 await Promise.all([lane(),lane(),lane()])
}

export function bindIssue(){
 const path=location.pathname.split('/').filter(Boolean);if(!document.documentElement.lang.startsWith('en'))path.shift()
 const anchors=document.querySelectorAll('header nav a')
 for(const a of anchors){
   if((new URL(a.href).pathname.split('/').filter(Boolean)[document.documentElement.lang==='en'?0:1]||'')===(path[0]==='product'?'spreadsheet':path[0]||''))a.setAttribute('aria-current','page')
 }
 const slides=[...document.querySelectorAll('.frame')]
 let current=0
 function step(by){
   current=(current+by+slides.length)%slides.length
   slides.forEach((s,i)=>s.dataset.pos=(i-current+slides.length)%slides.length)
   document.querySelector('.flip output').value=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')
 }
 for(const b of document.querySelectorAll('[data-step]'))b.onclick=()=>step(+b.dataset.step)
 const spread=document.querySelector('.spread')
 if(slides.length>1){
   let x,y
   spread.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
   spread.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-y))step(dx>0?-1:1)},{passive:true})
 }
 const rack=document.querySelector('.rack')
 if(!rack)return
 const buttons=[...rack.querySelectorAll('[data-view]')]
 const mode=v=>{rack.classList.toggle('lines',v==='rows');buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===v)))}
 try{mode(localStorage.getItem('lgb-layout')||'grid')}catch{}
 buttons.forEach(b=>b.onclick=()=>{mode(b.dataset.view);try{localStorage.setItem('lgb-layout',b.dataset.view)}catch{}})
}
