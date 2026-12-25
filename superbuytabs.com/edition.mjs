export function edition({items,t,lang,name,link,price,img,search,sheet,cats,emptyPhoto,home,cat,q,view,e}){
 const number=n=>String(n).padStart(2,'0')
 const nav=[{id:'',label:t.all},...cats.map(c=>({id:c.id,label:name(c)}))]
 const index=nav.map((c,i)=>`<a class="${c.id===cat&&!q?'chosen':''}" href="${sheet(c.id?{cat:c.id}:{})}"><small>${number(i)}</small><span>${c.label}</span><span aria-hidden="true">↗</span></a>`).join('')
 const categories=`<section class="rail"><h2>${t.categories}</h2><div>${index}</div></section>`
 const chosen=[],pick=re=>{const found=items.find(x=>x.image&&re.test(x.name)&&!chosen.includes(x));if(found)chosen.push(found)}
 for(const re of [/shoe|sneaker/i,/jacket|sweat|hoodie/i,/pants|short/i,/accessories|bag|electronic/i,/./])pick(re)
 const recent=items.filter(x=>x.image&&!chosen.includes(x)).slice(0,4)
 const cover=chosen.length?`<section class="cover"><div class="spreads" aria-live="polite">${chosen.map((x,i)=>`<a href="${link(x)}" ${i?'hidden':''}>${img(x.image,name(x),i>0)}<span class="caption"><strong>${name(x)}</strong>${price(x.price)}<span aria-hidden="true">↗</span></span></a>`).join('')}</div><div class="controls"><button data-shift="-1" aria-label="${e(t.prev)}">←</button><output>01 / ${number(chosen.length)}</output><button data-shift="1" aria-label="${e(t.next)}">→</button></div></section>`:''
 const latest=recent.length?`<section class="news"><h2>${t.latest}<span class="live"></span></h2>${recent.map(x=>`<a href="${link(x)}">${img(x.image,name(x))}<div><h3>${name(x)}</h3>${price(x.price)}</div><span>↗</span></a>`).join('')}<a class="browse" href="${sheet()}">${t.browse} <span>↗</span></a></section>`:''
 const heading=view==='cats'?t.categories:home?t.hero:t.sheet
 const mast=`<div class="mast"><h1>${e(heading).replace('Superbuy','<strong>Superbuy</strong>')}</h1>${search}</div>`
 if(view==='cats')return mast+'<div class="directory">'+index+'</div>'
 const layouts={en:['Grid','List'],de:['Raster','Liste'],es:['Cuadrícula','Lista'],fr:['Grille','Liste'],it:['Griglia','Elenco'],pl:['Siatka','Lista'],pt:['Grade','Lista'],'zh-CN':['网格','列表'],nl:['Raster','Lijst'],ro:['Grilă','Listă'],sv:['Rutnät','Lista'],da:['Gitter','Liste'],fi:['Ruudukko','Luettelo'],el:['Πλέγμα','Λίστα'],cs:['Mřížka','Seznam'],hu:['Rács','Lista'],bg:['Мрежа','Списък'],sk:['Mriežka','Zoznam'],hr:['Mreža','Popis'],ja:['グリッド','リスト'],ko:['격자','목록'],vi:['Lưới','Danh sách'],th:['ตาราง','รายการ'],id:['Kisi','Daftar']}
 const toggles=layouts[lang].map((x,i)=>`<button title="${x}" aria-label="${x}" aria-pressed="${i===0}" data-mode="${i?'list':'grid'}"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="${i?'M1 2h16v3H1zM1 8h16v3H1zM1 14h16v3H1z':'M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z'}"/></svg></button>`).join('')
 const group=q?e(q):nav.find(c=>c.id===cat)?.label||t.all
 const list=home?[...items.filter(x=>!chosen.includes(x)&&!recent.includes(x)),...chosen,...recent].slice(0,8):items
 const gallery=`<section class="collection"><div class="collection-title"><h2>${group}</h2><div class="toggle">${toggles}</div></div>${items.length?`<div class="inventory" data-layout="grid">${list.map(x=>`<a href="${link(x)}"><div class="shot">${x.image?img(x.image,name(x),true):emptyPhoto}</div><h3>${name(x)}</h3>${price(x.price)}<span>↗</span></a>`).join('')}</div>`:`<p>${t.empty}</p>`}</section>`
 return mast+(home?`<div class="issue">${categories}${cover}${latest}</div>${gallery}`:`<div class="catalogue">${categories}${gallery}</div>`)
}
export function bindEdition(){
 const slides=[...document.querySelectorAll('.spreads>a')]
 let current=0
 function change(d){
 if(!slides.length)return
 slides[current].hidden=true
 current=(current+d+slides.length)%slides.length
 slides[current].hidden=false
 document.querySelector('.controls output').textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')
 }
 for(const b of document.querySelectorAll('[data-shift]'))b.onclick=()=>change(+b.dataset.shift)
 const stage=document.querySelector('.spreads')
 if(stage){
 let start
 stage.addEventListener('touchstart',ev=>{start=ev.touches[0]},{passive:true})
 stage.addEventListener('touchend',ev=>{if(!start)return;const t=ev.changedTouches[0],dx=t.pageX-start.pageX;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.pageY-start.pageY))change(dx<0?1:-1);start=null})
 }
 const grid=document.querySelector('.inventory')
 if(!grid)return
 const set=layout=>{
 grid.dataset.layout=layout
 for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(layout===b.dataset.mode))
 }
 try{if(localStorage.getItem('sb-layout')==='list')set('list')}catch{}
 for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{set(b.dataset.mode);try{localStorage.setItem('sb-layout',b.dataset.mode)}catch{}}
}
