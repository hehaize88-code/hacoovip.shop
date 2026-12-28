
const {t,l,base,results,product,mine}=state
const $=id=>document.getElementById(id),all=selector=>Array.from(document.querySelectorAll(selector))
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let saved=JSON.parse(localStorage.getItem('kxls-list')||'{}'),rates={CNY:1},curr='CNY',mineRows=[]
const dialog=document.querySelector('dialog')
function pop(content){$('content').innerHTML=content;dialog.showModal()}
let timer
function notify(msg){clearTimeout(timer);$('toast').textContent=msg;$('toast').style.display='block';timer=setTimeout(()=>$('toast').style.display='none',3200)}
$('menu').onclick=()=>document.querySelector('nav').classList.toggle('active')
$('language').onchange=e=>{location.href='/'+e.target.value+'/'+location.pathname.split('/').slice(2).join('/')+location.search}
const amount=v=>Number(v)*rates[curr]/rates.CNY
const money=v=>new Intl.NumberFormat(l,{style:'currency',currency:curr}).format(amount(v))
function format(){
 all('[data-price]').forEach(x=>x.innerHTML=money(x.dataset.price)+(curr==='CNY'?'':'<small>¥'+Number(x.dataset.price).toFixed(2)+'</small>'))
 updateSum()
}
$('currency').onchange=()=>{if(!rates[$('currency').value]){$('currency').value=curr;return notify(t.fxError)}curr=localStorage.xlsCurrency=$('currency').value;format()}
fetch('/rates').then(r=>r.json()).then(r=>{if(!r.rates?.CNY)throw Error();rates=r.rates;curr=rates[localStorage.xlsCurrency]?localStorage.xlsCurrency:'USD';$('currency').value=curr;$('fx').title=r.date;format()}).catch(()=>{$('fx').textContent=t.fxError})
function sync(){
 localStorage.setItem('kxls-list',JSON.stringify(saved))
 $('count').textContent=Object.keys(saved).length
 const inputs=all('[data-pick]')
 for(let el of inputs)el.checked=!!saved[el.dataset.pick]
 const count=inputs.filter(el=>el.checked).length
 if($('pickAll')){$('pickAll').checked=count===inputs.length;$('pickAll').indeterminate=!!count&&count<inputs.length}
}
function bindRows(){
all('[data-pick]').forEach(el=>el.onchange=()=>{if(el.checked)saved[el.dataset.pick]=1;else delete saved[el.dataset.pick];sync()})
if($('pickAll'))$('pickAll').onchange=e=>{for(let r of results){if(e.target.checked)saved[r.id]||=1;else delete saved[r.id]}sync()}
sync()
}
bindRows()
if($('grid')){
 function setView(mode){$('tableBox')?.classList.toggle('cards',mode==='grid');for(let k of ['list','grid'])$(k).classList.toggle('on',mode===k);localStorage.xlsView=mode}
 for(let k of ['grid','list'])$(k).onclick=()=>setView(k)
 setView(localStorage.xlsView||'list')
 $('sort').onchange=e=>{let u=new URL(location.href);u.searchParams.set('sort',e.target.value);u.searchParams.delete('page');u.hash='sheet';location.href=u.href}
 const tag=document.querySelector('.cats .on');if(tag)tag.parentNode.scrollLeft=tag.offsetLeft-tag.parentNode.offsetLeft
}
const buy=id=>'https://item3.kakobuy.com/weidian/product/'+id
function convert(e){
 let s=e.target.querySelector('input').value.trim()
 let id=s.match(/^\d{8,13}$/)?.[0]
 try{let u=new URL(s);if(/(^|\.)weidian\.com$/.test(u.hostname))id=u.searchParams.get('itemID');if(/(^|\.)kakobuy\.com$/.test(u.hostname))id=u.pathname.match(/\/weidian\/product\/(\d+)/)?.[1]}catch{}
 if(!/^\d{8,13}$/.test(id||'')){if(e.target.id==='convert'){e.preventDefault();notify(t.invalid)}return}
 e.preventDefault();pop(`<h2>Weidian · ${id}</h2><p>${buy(id)}</p><a class="btn" rel=noopener target=_blank href="${buy(id)}">${t.order} ↗</a> <button class=outline data-link="${buy(id)}">${t.copy}</button>`)
}
for(let id of ['search','convert'])if($(id))$(id).onsubmit=convert
document.addEventListener('click',async e=>{
 const x=e.target.closest('[data-link]');if(x){try{await navigator.clipboard.writeText(x.dataset.link);x.textContent=t.copied}catch{prompt(t.copyManually,x.dataset.link)}}
 const b=e.target.closest('[data-thumb]');if(b&&$('mainPic'))$('mainPic').innerHTML=`<img src="${esc(b.dataset.thumb)}">`
})
const photoURL=v=>v.image?`<img loading=lazy src="${esc(new URL(v.image).pathname)}" alt="${esc(v.name)}">`:''
async function retrieve(p){let r=await fetch(base+'rows/?'+new URLSearchParams(p));if(!r.ok)throw Error();return (await r.json()).rows}
function updateSum(){
 if(!$('estimate'))return
 const val=k=>Math.max(0,+$(k).value||0)
 if(mine){
 const total=mineRows.reduce((a,x)=>a+Number(x.price)*saved[x.id],0)
 $('subtotal').value=amount(total).toFixed(2);$('subtotal').readOnly=true
 $('mineTotal').innerHTML=`<b>${t.subtotal}</b><strong>${money(total)}</strong>`
 }
 $('estimate').textContent=curr+' '+(val('subtotal')+val('weight')*val('rate')+val('base')+val('fees')).toFixed(2)
}
all('.inputs input').forEach(e=>e.oninput=updateSum)
function drawList(){
 $('mine').innerHTML=mineRows.length?'<div class=mineBox>'+mineRows.map(v=>`<div class=mineRow>${photoURL(v)}<a href="${base}product/${v.id}/">${esc(v.name)}</a><b class=money data-price="${+v.price}"></b><input type=number min=1 max=999 aria-label="${t.qty}" data-qty="${v.id}" value="${saved[v.id]}"><button title="${t.remove}" data-delete="${v.id}">×</button></div>`).join('')+'</div>':`<p>${t.zero}</p><a class=btn href="${base}finds/">${t.sheet}</a>`
 all('[data-delete]').forEach(b=>b.onclick=()=>{delete saved[b.dataset.delete];mineRows=mineRows.filter(v=>saved[v.id]);sync();drawList()})
 all('[data-qty]').forEach(b=>b.onchange=()=>{b.value=saved[b.dataset.qty]=Math.max(1,Math.min(999,parseInt(b.value)||1));sync();updateSum()})
 format()
}
if(mine)(async()=>{
 $('mine').textContent='…'
 const ids=Object.keys(saved)
 for(let i=0;i<ids.length;i+=10){try{mineRows.push(...await retrieve({ids:ids.slice(i,i+10).join(',')}))}catch{notify(t.error)}}
 drawList();if(mineRows.length!==ids.length)notify(t.skipped)
})()
format()
function download(format){
 const checked=results.filter(v=>saved[v.id]),data=mine?mineRows:checked.length?checked:results
 if(!data.length)return notify(t.empty)
 const cells=[[t.productId,t.product,'CNY',curr+' · '+t.price,t.qty,t.subtotal, t.listing, t.photo],...data.map(v=>[+v.id,v.name,+v.price,+amount(v.price).toFixed(2),saved[v.id]||1,+(amount(v.price)*(saved[v.id]||1)).toFixed(2),location.origin+base+'product/'+v.id+'/',v.image])]
 const csv=s=>'"'+String(s).replace(/^\s*[=+\-@]/,"'$&").replaceAll('"','""')+'"'
 let blob=format==='csv'?new Blob(['\ufeff'+cells.map(row=>row.map(csv).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}):book(cells)
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Kakobuy-XLS-'+l+'.'+format;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000)
 document.querySelector('.export').open=false;notify(data.length+' · '+t.products)
}
all('[data-format]').forEach(el=>el.onclick=()=>download(el.dataset.format))


function resultUrl(href){
 const u=new URL(href,location.href)
 u.hash=''
 u.searchParams.set('_rows','1')
 return u.href
}
async function refreshSheet(attempt=0){
 const box=$('sheetData')
 if(!box)return
 let data
 try{
  const r=await (window.sheetRequest||fetch(resultUrl(location.href),{signal:AbortSignal.timeout(32000)}))
  window.sheetRequest=null
  if(!r.ok)throw Error()
  data=await r.json()
  if(!Array.isArray(data.rows)||!data.body)throw Error()
 }catch{
  if(attempt===0)return setTimeout(()=>refreshSheet(1),800)
  if(results.length)return
  box.innerHTML='<p role="status">'+esc(t.error)+' <button class="outline">'+esc(t.retry)+'</button></p>'
  box.querySelector('button').onclick=()=>{box.innerHTML='<p><progress></progress> '+esc(t.search)+'…'+'</p>';refreshSheet()}
  return
 }
 if(results.length&&box.contains(document.activeElement))return
 results.splice(0,results.length,...data.rows)
 $('total').textContent=data.n.toLocaleString(l)
 box.innerHTML=data.body
 const art=document.querySelector('.hero .art')
 if(art){art.outerHTML=data.art;document.querySelector('.hero .badge').lastChild.textContent=data.n.toLocaleString(l)+' '+t.products}
 $('tableBox')?.classList.toggle('cards',!!$('grid')?.classList.contains('on'))
 bindRows();format()
}
if(state.pending)refreshSheet()
