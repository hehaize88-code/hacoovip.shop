
;(()=>{
const form=$('search')
if(!form)return
try{
const term=new URLSearchParams(location.search).get('q')
if(term&&term.length<65&&!term.includes('://')&&!/\d{6}/.test(term))localStorage.sbRecent=JSON.stringify([...new Set([term,...JSON.parse(localStorage.sbRecent||'[]')])].slice(0,5))
}catch{}
const field=form.querySelector('input'),panel=document.createElement('dialog'),w=state.palette
const paths={
camera:'M3 6h4l2-3h6l2 3h4q2 0 2 2v11q0 2-2 2H3q-2 0-2-2V8q0-2 2-2M16 13a4 4 0 1 0-8 0 4 4 0 1 0 8 0',
search:'M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
scan:'M2 7V3h5M17 3h5v4M22 17v4h-5M7 21H2v-4M6 9v6m3-6v6m3-6v6m3-6v6m3-6v6',
box:'M2 7l10-5 10 5v11l-10 5-10-5ZM2 7l10 5 10-5M12 12v11M7 4l10 5',
scale:'M12 2v19M5 21h14M3 6l18-2M5 6l-4 9q4 5 8 0ZM19 5l-4 9q4 5 8 0ZM1 15h8m6-1h8',
link:'M9 14l6-6M8 9l-4 4a5 5 0 0 0 7 7l4-4M16 14l4-4a5 5 0 0 0-7-7L9 7',
shoes:'M2 16c0-2 5-2 8-5l3-6 3 2q1 4 5 2l1 10H2ZM2 16h20M9 12l2 2m1-5 2 2',
shirt:'M8 3q4 6 8 0l7 5-3 5-3-2v10H7V11l-3 2-3-5Z',
hood:'M8 7Q8-3 16 7L12 10ZM8 7l-5 3-1 11h4l1-7v8h10v-8l1 7h4l-1-11-5-3M11 10v4m2-4v4M9 19l1-2h4l1 2',
jacket:'M9 2h6l1 3 5 3 2 13h-4l-2-10v11H7V11L5 21H1L3 8l5-3ZM8 5l4 4 4-4m-4 4v13',
pants:'M6 2h12l2 20h-6l-2-13-2 13H4ZM6 5h12',shorts:'M5 5h14l2 14h-7l-2-7-2 7H3ZM5 8h14',
bag:'M4 8h16l2 13H2ZM8 9V6a4 4 0 1 1 8 0v3',watch:'M8 6l1-5h6l1 5m0 12-1 5H9l-1-5M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 8v4l3 2'
}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const popular=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
const find=q=>base+'spreadsheet/?q='+encodeURIComponent(q)
const cats=[['shoes',t.shoes,'spreadsheet/?cat=shoes'],['shirt',t.shirts,'spreadsheet/?cat=t-shirts'],['hood',w[16],'spreadsheet/?cat=hoodies-sweaters'],['jacket',t.jackets,'spreadsheet/?cat=jackets'],['pants',lang==='en'?'Pants':t.pants,'spreadsheet/?cat=pants-shorts'],['shorts',t.shorts,'spreadsheet/?q=shorts'],['bag',t.bags,'spreadsheet/?q=bag'],['watch',w[15],'spreadsheet/?q=watch']]
const key=s=>`<kbd>${s}</kbd>`
window.hipoIcons=icon;panel.id='palette';panel.setAttribute('aria-label',t.search);document.body.append(panel)
panel.innerHTML=`<form id="command" autocomplete="off"><button aria-label="${t.search}">${icon('search')}</button><input id="phrase" type="search" maxlength="512" autofocus aria-label="${w[0]}" placeholder="${w[0]}"><button type=button id="pickImage" aria-label="${w[1]}">${icon('camera')}</button><button type=button id="quit" aria-label="${w[13]}">Esc</button></form><div class="inside"><input id="localPhoto" hidden type=file accept="image/*"><div id="response" aria-live="polite"></div><div id="suggest">
<button id="imageDrop" class="entry" title="${esc(t.photoNote)}"><i>${icon('camera')}</i><span><b>${w[1]}</b><small>${w[2]}</small></span><strong>${w[3]}</strong></button>
<button id="pasteLink" class="entry"><i>${icon('scan')}</i><span><b>${w[4]}</b> ${w[5]}</span></button>
<h4>${w[6]}</h4><div class="popular">${popular.map(q=>`<a href="${find(q)}">${q}</a>`).join('')}</div>
<h4>${t.categories}</h4><div class="fastCat">${cats.map(([i,n,p])=>`<a href="${base+p}">${icon(i)}${esc(n)}</a>`).join('')}</div>
<h4>${w[7]}</h4><div class="shortcuts"><a href="${base}spreadsheet/"><i>${icon('box')}</i>${w[8]}</a><button id="compareAgents"><i>${icon('scale')}</i>${w[9]}</button><a href="${base}tools/"><i>${icon('link')}</i>${w[10]}</a></div></div></div>
<div class="keys"><span>${key('↑')}${key('↓')} ${w[11]}</span><span>${key('↵')} ${w[12]}</span><span>${key('Esc')} ${w[13]}</span><span>${key('Ctrl')}${key('V')} ${w[14]}</span></div>`
const input=$('phrase'),answer=$('response'),file=$('localPhoto'),area=panel.querySelector('.inside')
let sequence=0,index=-1
function mark(n){
 const choices=[...area.querySelectorAll('a,button')].filter(el=>el.getClientRects().length)
 choices.forEach(c=>c.classList.remove('focused'))
 index=n===null||!choices.length?-1:(n+choices.length)%choices.length
 if(index>=0){choices[index].classList.add('focused');choices[index].scrollIntoView({block:'nearest'})}
}
function display(html,hide=false){
 ++sequence;answer.innerHTML=html;$('suggest').hidden=hide;area.scrollTop=0;mark(null)
}
function parse(q){
 if(/^\d{8,13}$/.test(q))return q
 try{let u=new URL(q);if(/(^|\.)weidian\.com$/i.test(u.hostname))return u.searchParams.get('itemID')||u.searchParams.get('itemId')
 if(/(^|\.)superbuy\.com$/i.test(u.hostname)){
 const id=u.pathname.match(/\/product\/weidian\/(\d+)/)?.[1];if(id)return id
 const nested=new URL(u.searchParams.get('url'));if(/(^|\.)weidian\.com$/i.test(nested.hostname))return nested.searchParams.get('itemID')
 }}catch{}return ''
}
function suggest(){
 const q=input.value.trim(),id=parse(q),s=q.toLowerCase()
 if(!q){
 let recent=[]
 try{recent=JSON.parse(localStorage.sbRecent||'[]')}catch{}
 return display(recent.length?'<div class="recent">'+recent.map(v=>'<a href="'+find(v)+'">'+esc(v)+'</a>').join('')+'</div>':'')
 }
 let out=''
 const target=convert(q)
 if(target&&!id)out+='<a href="'+esc(target)+'" target="_blank" rel="noopener">'+icon('link')+esc(t.order)+'</a>'
 if(/^\d{8,13}$/.test(id||''))out+=`<a href="${buy(id)}" target=_blank rel=noopener>${icon('link')} Weidian · ${id} · ${t.order} ↗</a>`
 if(/^(?=.*\d{6})[a-z0-9-]{8,36}$/i.test(q))out+=`<button id="track">${icon('box')} ${w[18]} · ${esc(q)} ↗</button>`
 if(!out&&/^(?:https?:\/\/|www\.)/i.test(q))out=`<div class="responseNote">${t.invalid}</div>`
 if(!out){
 out=`<a href="${find(q.slice(0,90))}">${icon('search')} ${t.search} · ${esc(q)}</a>`
 out+=cats.filter(([,n,p])=>n.toLowerCase().includes(s)||p.startsWith(s)).map(([i,n,p])=>`<a href="${base+p}">${icon(i)}${esc(n)}</a>`).join('')
 out+=results.filter(r=>r.name.toLowerCase().includes(s)||r.id===q).slice(0,4).map(r=>`<a href="${base}product/${r.id}/">${photoURL(r)}${esc(r.name)} · ${money(r.price)}</a>`).join('')
 }
 display(out)
 if(!q.includes('://')&&q.length>=2&&!out.includes('id="track"')){
 const serial=sequence
 setTimeout(async()=>{if(sequence!==serial)return;try{const list=await fetch(base+'suggest/?q='+encodeURIComponent(q)).then(r=>r.json());if(sequence===serial&&list.length)display(out.split('<a href="'+base+'product/')[0]+list.map(r=>`<a href="${base}product/${r.id}/">${photoURL(r)}${esc(r.name)} · ${money(r.price)}</a>`).join(''))}catch{}},280)}
 if($('track'))$('track').onclick=()=>window.open('https://t.17track.net/en#nums='+encodeURIComponent(q),'_blank','noopener,noreferrer')
}
function openPanel(){
 if(panel.open)return
 input.value=field.value;panel.showModal();suggest();input.focus();input.select()
}
form.addEventListener('click',e=>{e.preventDefault();openPanel();if(e.target.closest('#camera'))file.click()})
form.onsubmit=e=>{e.preventDefault();openPanel()}
field.addEventListener('keyup',e=>{if(e.key==='Tab')openPanel()})
field.addEventListener('input',()=>{openPanel();input.value=field.value;suggest()})
$('quit').onclick=()=>panel.close()
panel.addEventListener('close',()=>{++sequence;panel.classList.remove('drag');file.value='';answer.innerHTML=''})
panel.addEventListener('click',e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}})
document.querySelectorAll('[data-search]').forEach(x=>x.onclick=openPanel)
input.oninput=suggest
$('command').onsubmit=e=>{e.preventDefault();if(!input.value.trim())return;const el=answer.querySelector('a');if(el)el.click();else if($('track'))$('track').click();else input.focus()}
panel.addEventListener('keydown',e=>{
 if(e.isComposing)return
 if(e.key==='Escape'){e.preventDefault();panel.close();return}
 if(e.target!==input)return
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();mark(e.key==='ArrowDown'?index+1:index<0?-1:index-1)}
 if(e.key==='Enter'&&index>=0){e.preventDefault();area.querySelector('.focused')?.click()}
})
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!panel.open){e.preventDefault();openPanel()}})
$('pasteLink').onclick=async()=>{
 input.focus();input.select()
 try{const v=await navigator.clipboard.readText();if(!v.trim())throw Error();if(panel.open){input.value=v.trim().slice(0,512);suggest()}}
 catch{display(`<div class=responseNote>${w[20]} · Ctrl+V / ⌘V</div>`);input.focus()}
}
$('pickImage').onclick=$('imageDrop').onclick=()=>file.click()
async function scan(f){
 if(!f)return
 if(!f.type.startsWith('image/'))return display(`<div class=responseNote>${esc(t.imageError)}</div>`)
 const u=URL.createObjectURL(f);input.value=''
 display(`<div class=responseNote>${t.searching}</div>`)
 const serial=sequence
 try{
 const sig=await signature(u),r=await retrieve({sig})
 if(serial!==sequence||!panel.open)return
 const renderMatches=()=>display(`<div class="responseNote">${r.length?t.matches:t.empty}</div>`+`<a href="${base}image-search/?sig=${sig}">${t.imgSearch} ↗</a>`+r.map(v=>`<a href="${base}product/${v.id}/">${photoURL(v)}${esc(v.name)} · ${v.price?money(v.price):""}</a>`).join(''))
 renderMatches()
 const guard=sequence
 const bytes=v=>v.match(/../g).map(h=>parseInt(h,16))
 const left=bytes(sig)
 let next=0,changed=false
 const entries=await fetch('/visual-api/recent?lang='+lang).then(x=>x.json()).catch(()=>[])
 async function lane(){
   while(guard===sequence&&panel.open&&next<entries.length){
    const p=entries[next++]
    try{
     const right=bytes(await signature('/visual-api/thumb?url='+encodeURIComponent(p.image)))
     let score=0
     for(let j=0;j<16;j++)score+=(left[j]^right[j]).toString(2).replaceAll('0','').length*(j<8?.65:.35)
     for(let j=16;j<28;j++)score+=Math.abs(left[j]-right[j])*20/3060
     if(score<=23&&guard===sequence&&!r.some(a=>String(p.id)===String(a.id))){r.push({...p,distance:score});changed=true}
    }catch{}
   }
 }
 await Promise.all([lane(),lane(),lane()])
 if(changed&&guard===sequence&&panel.open){r.sort((a,b)=>a.distance-b.distance);r.splice(20);renderMatches()}
 }catch{if(serial===sequence)display(`<div class=responseNote>${esc(t.imageError)}</div>`)}
 finally{URL.revokeObjectURL(u)}
}
file.onchange=()=>{scan(file.files[0]);file.value=''}
panel.onpaste=e=>{let f=Array.from(e.clipboardData.files).find(v=>v.type.startsWith('image/'));if(f){e.preventDefault();scan(f)}else if(e.target!==input&&!e.target.matches('input')){e.preventDefault();input.value=e.clipboardData.getData('text').slice(0,512);suggest();input.focus()}}
for(const target of [panel,form]){
 target.ondragover=e=>{e.preventDefault();target.classList.add('drag')}
 target.ondragleave=e=>{if(!target.contains(e.relatedTarget))target.classList.remove('drag')}
 target.ondrop=e=>{e.preventDefault();target.classList.remove('drag');openPanel();scan(e.dataTransfer.files[0])}
}
$('compareAgents').onclick=()=>{
 const labels=[w[19],t.subtotal,t.shipping,t.fees]
 display(`<div class="between"><b>${w[9]} · ${curr}</b><button id="returnSearch">${t.back}</button></div><div id="agents">${[0,1].map(i=>`<div>${labels.map((name,j)=>`<label>${esc(name)}<input ${j?'type=number min=0 step=any placeholder=0':`value="${i?'':'Superbuy'}" placeholder="${w[19]} B"`}></label>`).join('')}<b>${t.total} <output></output></b></div>`).join('')}</div>`,true)
 $('returnSearch').onclick=()=>{suggest();input.focus()}
 const totals=()=>panel.querySelectorAll('#agents>div').forEach(box=>{box.querySelector('output').textContent=curr+' '+Array.from(box.querySelectorAll('[type=number]')).reduce((s,x)=>s+Math.max(0,+x.value||0),0).toFixed(2)})
 $('agents').oninput=totals;totals()
}
})()


document.getElementById('palette')?.addEventListener('click',e=>{
 const a=e.target.closest('a[href]')
 if(!a||a.target||a.origin!==location.origin||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 document.getElementById('palette').close()
 notify(t.search+'…')
})
