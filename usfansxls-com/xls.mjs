const navWords={
en:'Saved|Shipping|Guides|Popular|Shortcuts|Recent|Link Converter|Agent Comparison|Budget finds|How to buy|Tracking|Brands|Paste a link or tracking number|Paste an image or drag it here',
'zh-CN':'收藏|运费|指南|热门搜索|快捷入口|最近搜索|链接转换|平台比较|低价好物|购买流程|物流查询|品牌|粘贴商品链接或运单号|粘贴或拖入图片',
de:'Favoriten|Versand|Ratgeber|Beliebt|Direktzugriff|Zuletzt|Link umwandeln|Agenten vergleichen|Günstige Funde|Kaufanleitung|Sendung|Marken|Link oder Sendungsnummer einfügen|Bild einfügen oder ablegen',
fr:'Favoris|Livraison|Guides|Populaire|Raccourcis|Historique|Convertir un lien|Comparer les agents|Petits prix|Comment acheter|Suivi|Marques|Coller un lien ou un numéro de suivi|Coller ou déposer une image',
es:'Guardados|Envío|Guías|Popular|Accesos|Recientes|Convertir enlace|Comparar agentes|Ofertas|Cómo comprar|Seguimiento|Marcas|Pega un enlace o número de seguimiento|Pega o arrastra una imagen',
it:'Preferiti|Spedizione|Guide|Popolari|Scorciatoie|Recenti|Converti link|Confronta agenti|Prezzi bassi|Come acquistare|Traccia|Marchi|Incolla link o numero di spedizione|Incolla o trascina una foto',
pl:'Ulubione|Wysyłka|Poradniki|Popularne|Skróty|Ostatnie|Konwertuj link|Porównaj agentów|Okazje|Jak kupić|Śledzenie|Marki|Wklej link lub numer przesyłki|Wklej lub upuść zdjęcie',
pt:'Salvos|Frete|Guias|Popular|Atalhos|Recentes|Converter link|Comparar agentes|Achados baratos|Como comprar|Rastrear|Marcas|Cole o link ou código de rastreio|Cole ou arraste uma imagem'}
function ui(l){return (navWords[l]||navWords.en).split('|')}
function itemNumber(s){return s.trim().match(/(?:^|itemid=|usfans\.com\/product\/3\/)(\d{9,16})(?:[/?&#]|$)/i)?.[1]}
const cats=['shoes','t-shirts','hoodies-sweaters','jackets','pants-shorts','headwear','accessories','jersey']
const catNames=['Shoes','T-Shirts','Sweatshirts','Jackets','Pants/Shorts','Headwear','Accessories','Jersey']
const brands=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
const paths=['M2 16l2-9 6 5 10 2 2 5H2zM2 16l20 1','M8 4L2 8l3 5 2-2v10h10V11l2 2 3-5-6-4q-4 6-8 0z','M7 8q0-7 5-6 5 0 5 6l4 3v10H3V11zM8 8l4 3 4-3M8 19l2-4h4l2 4','M7 4h10l5 6-2 10-3-1v2H7v-2l-3 1-2-10zM12 5v16M9 3l3 6 3-6','M6 3h12l2 18h-6l-2-11-2 11H4zM6 6h12','M3 16Q3 4 12 4t9 12zM3 16l18 3v-3','M4 8h16l2 13H2zM8 9V6a4 4 0 0 1 8 0v3','M8 3l4 4 4-4 4 2-2 5v11H6V10L4 5z']
const ico=p=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+p+'"/></svg>'
const cam=ico('M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0')
function specialRoute(u){
 const xml=(type,links)=>new Response('<?xml version="1.0" encoding="UTF-8"?><'+type+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+links.map(path=>'<'+(type==='urlset'?'url':'sitemap')+'><loc>'+u.origin+path+'</loc></'+(type==='urlset'?'url':'sitemap')+'>').join('')+'</'+type+'>',{headers:{'content-type':'application/xml'}})
 if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: https://usfansxls.com/sitemap.xml\n')
 if(u.pathname==='/sitemap.xml')return xml('sitemapindex',menuLanguages.map(k=>'/sitemap-'+k+'.xml'))
 const l=u.pathname.match(/^\/sitemap-([\w-]+)\.xml$/)?.[1]
 if(menuLanguages.includes(l)){const b='/'+l+'/';return xml('urlset',[l==='en'?'/':b,...['spreadsheet','categories','qc','shipping','guides','returns','articles','faq','image-search','brands',...slugs.map(s=>'articles/'+s),...Object.keys(imageNames).filter(x=>x!=='2510').map(x=>'product/'+x)].map(k=>b+k+'/')])}
}
function hero({selection,t,lang,search,image,idlink,link,base}){
return '<section class="xhero"><div class="xintro"><div class="eyebrow">USFANS &nbsp; / &nbsp; 2027 EDITION</div><h1>USFans <span>'+escape(t.sheet)+'</span></h1><p>'+escape(lang==='en'?'Find products by photo, compare prices and check QC before you order.':t.intro)+'</p>'+search+'<div class="xquick"><a href="'+link()+'">'+escape(t.browse)+'</a><a href="'+base+'image-search/">'+cam+escape(t.imgSearch)+'</a></div></div><div class="deck">'+selection.slice(0,3).map(p=>'<a href="'+idlink(p.id)+'">'+image(p.image,localName(p.name,lang),false)+'<span>'+escape(localName(p.name,lang))+' '+priceTag(p.price,lang)+'</span></a>').join('')+'</div></section>'}
function overlay(t,base,l,icon){
const w=ui(l)
return `<dialog id="finder" data-base="${base}"><form id="finderForm">${icon}<input autocomplete="off" aria-label="${escape(t.search)}" placeholder="${escape(l==='en'?'Search items, brands, categories...':t.placeholder)}"><button type="button" data-photo>${cam}</button><button type="button" id="esc">Esc</button></form><div class="xpanel">
<input type="file" accept="image/*" id="fileX" hidden><button id="dropX" data-photo><i>${cam}</i><span>${t.imgSearch}<small>${w[13]}</small></span><b>${l==='en'?'Choose image':t.uploadImage}</b></button>
<button id="linkX">${ico('M10 8l4-4a5 5 0 0 1 7 7l-4 4M14 16l-4 4a5 5 0 0 1-7-7l4-4M8 16l8-8')}${w[12]}</button>
<div id="recentX" hidden><h4>${w[5]}</h4><div class="chips"></div></div>
<h4>${w[3]}</h4><div class="chips">${brands.map(b=>'<button data-key="'+b+'">'+b+'</button>').join('')}</div>
<h4>${t.categories}</h4><div class="xtags">${cats.map((c,i)=>'<a href="'+base+'spreadsheet/?cat='+c+'">'+ico(paths[i])+escape(localName(catNames[i],l))+'</a>').join('')}</div>
<h4>${w[4]}</h4><div class="xtags shortcuts">${['spreadsheet','compare','converter'].map((s,i)=>'<a href="'+base+s+'/">'+ico(['M3 5h18v14H3zM3 10h18M9 5v14','M12 2v19M4 6h16M1 15l4-9 4 9zM15 15l4-9 4 9zM6 21h12','M10 8l4-4a5 5 0 0 1 7 7l-4 4M14 16l-4 4a5 5 0 0 1-7-7l4-4M8 16l8-8'][i])+[l==='en'?'Product Base':t.sheet,w[7],w[6]][i]+'</a>').join('')}</div></div>
<div class="xkeys">↑ ↓ &nbsp; ${t.categories} &nbsp; ↵ &nbsp; ${t.search} &nbsp; Esc <span>Ctrl + V &nbsp; ${t.imgSearch}</span></div></dialog>`
}

function toolsClient(){
 const $=s=>document.querySelector(s),box=$('#finder'),base=box.dataset.base,input=$('#finderForm input'),file=$('#fileX')
 let recent=JSON.parse(localStorage.getItem('xlsRecent')||'[]'),pos=-1
 if($('#refreshX')&&!location.search.includes('fresh=')){
 function fillPrices(prices){
 for(const a of document.querySelectorAll('.deck a,.entry a.card')){
 const price=prices[a.pathname.split('/').filter(Boolean).pop()],slot=a.querySelector('.cost')||a.querySelector('span')
 if(slot&&price&&!slot.querySelector('[data-cny]')){const el=document.createElement('span');el.dataset.cny=price;slot.append(' ',el)}}
 const price=prices[location.pathname.split('/').filter(Boolean).pop()]
 if($('.pd-price')&&price&&!$('.pd-price [data-cny]')){let el=document.createElement('span');el.dataset.cny=price;$('.pd-price').prepend(el);$('[data-original-cny]').textContent=price+' CNY'}
 dispatchEvent(new Event('currency-refresh'))
 }
 if($('.deck')||$('.pd'))fetch('/latest-prices.json').then(r=>r.json()).then(fillPrices).catch(()=>{})
 setTimeout(async()=>{
 const ids=[...new Set([...document.querySelectorAll('.deck a,.entry a.card')].filter(a=>!a.querySelector('[data-cny]')).map(a=>a.pathname.split('/').filter(Boolean).pop()))]
 if($('.pd')&&!$('.pd [data-cny]'))ids.push(location.pathname.split('/').filter(Boolean).pop())
 for(let i=0;i<ids.length;i+=5){
 if(!$('#refreshX'))break
 try{fillPrices(await (await fetch('/item-prices.json?ids='+ids.slice(i,i+5).join(','))).json())}catch{}
 }
 const cheap=$('main .xbox[hidden]')
 if(cheap&&$('.deck')){
 const rows=Array.from(document.querySelectorAll('.entry a.card')).filter(a=>a.querySelector('[data-cny]')).sort((a,b)=>+a.querySelector('[data-cny]').dataset.cny - +b.querySelector('[data-cny]').dataset.cny).slice(0,5)
 if(rows.length){cheap.querySelector('.minis').replaceChildren(...rows.map(a=>a.cloneNode(true)));cheap.hidden=false}}
 },3000)
 const live=new URL(location);live.searchParams.set('fresh','1')
 fetch(live).then(async r=>{if(!r.ok)return;const doc=new DOMParser().parseFromString(await r.text(),'text/html')
 if(doc.querySelector('#refreshX'))return
 if($('.pd')){if(doc.querySelector('.pd [data-cny]')){
 const current=$('.pd-price'),updated=doc.querySelector('.pd-price')
 if(current&&updated){current.innerHTML=updated.innerHTML;dispatchEvent(new Event('currency-refresh'));current.querySelector('select').onchange=e=>{$('#currency').value=e.target.value;dispatchEvent(new Event('currency-refresh'))}}
 const act=doc.querySelector('.pd-agent-list'),prev=$('.pd-agent-list');if(act&&prev)prev.replaceWith(act)
 }return}
 $('#refreshX')?.remove()
 for(const key of ['.deck','.catalog','.xbox[hidden]']){
 const old=$(key),fresh=doc.querySelector(key==='.xbox[hidden]'?'main .xbox':key)
 if(old&&fresh)old.replaceWith(fresh)}
 dispatchEvent(new Event('currency-refresh'))
 }).catch(()=>{})}
 const show=()=>{if(box.open)return;box.showModal();input.focus();pos=-1}
 for(const f of document.querySelectorAll('.search input,.xfind')){f.addEventListener('click',show);f.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();show()}})}
 for(const f of document.querySelectorAll('form.search'))f.onsubmit=e=>{e.preventDefault();show()}
 $('#esc').onclick=()=>box.close()
 box.onclick=e=>{if(e.target===box&&e.clientX<box.getBoundingClientRect().left)box.close()}
 const photo=async f=>{
 if(!f||!f.type.startsWith('image/'))return
 try{const b=await createImageBitmap(f),c=document.createElement('canvas'),k=Math.min(1,1000/Math.max(b.width,b.height));c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);sessionStorage.setItem('xlsPhoto',c.toDataURL('image/jpeg',.94));location.href=base+'image-search/#upload';if($('#visual-file'))location.reload()}catch{location.href=base+'image-search/'}}
 for(const b of box.querySelectorAll('[data-photo]'))b.onclick=()=>file.click()
 file.onchange=()=>photo(file.files[0])
 box.ondragover=e=>e.preventDefault();box.ondrop=e=>{e.preventDefault();photo(e.dataTransfer.files[0])}
 document.addEventListener('paste',e=>{if(e.clipboardData.files[0]&&(box.open||!$('#visual-file'))){e.preventDefault();photo(e.clipboardData.files[0])}})
 function go(v){
 v=v.trim();if(!v)return input.focus()
 if(/^[a-z]{2,5}\d{8,25}[a-z]{0,3}$/i.test(v)||/^\d{17,30}$/.test(v))return location.href=base+'tracking/?q='+encodeURIComponent(v)
 if(!/https?:|^\d+/i.test(v))localStorage.setItem('xlsRecent',JSON.stringify([v,...recent.filter(a=>a!==v)].slice(0,5)))
 location.href=base+'spreadsheet/?q='+encodeURIComponent(v)}
 $('#linkX').onclick=async()=>{input.focus();input.placeholder=$('#linkX').textContent;try{let v=await navigator.clipboard.readText();if(v)input.value=v.slice(0,180)}catch{}}
 $('#finderForm').onsubmit=e=>{e.preventDefault();go(input.value)}
 if(recent.length){$('#recentX').hidden=false;for(const a of recent){let b=document.createElement('button');b.textContent=b.dataset.key=a;$('#recentX .chips').append(b)}}
 box.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>go(b.dataset.key))
 document.onkeydown=e=>{
 if((e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key==='k'))&&!/INPUT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();show()}
 if(!box.open||!['ArrowDown','ArrowUp'].includes(e.key))return
 const opts=box.querySelectorAll('[data-key],a');e.preventDefault();pos=(pos+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;opts[pos].focus()}
 let saved=new Set(JSON.parse(localStorage.getItem('xlsSaved')||'[]'))
 document.querySelectorAll('[data-save]').forEach(b=>{const id=b.dataset.save,label=b.textContent.slice(1);function paint(){b.textContent=(saved.has(id)?'♥':'♡')+label}paint();b.onclick=()=>{saved.has(id)?saved.delete(id):saved.add(id);localStorage.setItem('xlsSaved',JSON.stringify([...saved]));paint()}})
 if($('#favList')){for(const id of saved){if(!/^\d+$/.test(id))continue;const a=document.createElement('a');a.href=base+'product/'+id+'/';a.textContent='#'+id;a.className='xbtn';$('#favList').append(a);fetch(a.href).then(r=>r.text()).then(s=>{const d=new DOMParser().parseFromString(s,'text/html'),pic=d.querySelector('.pd-main img');a.textContent=d.querySelector('h1')?.textContent||id;if(pic)a.prepend(pic)}).catch(()=>{})}if(!saved.size)$('#favList').textContent='♡ 0'}
 if($('#costX')){const f=$('#costX');f.oninput=()=>{const [kg,length,width,height,div,rate,fee]=Array.from(f.querySelectorAll('input'),a=>Number(a.value));const bill=Math.max(kg,length*width*height/div);f.querySelector('output').textContent=f.checkValidity()?bill.toFixed(2)+' kg'+(rate?' · ¥'+(rate*bill+fee).toFixed(2):''):''};f.oninput();f.onsubmit=e=>e.preventDefault()}
}
function calc(l){
 const labels=l==='zh-CN'?['实际重量 kg','长 cm','宽 cm','高 cm','体积系数','每公斤 ¥','固定费 ¥']:['Weight (kg)','Length (cm)','Width (cm)','Height (cm)','Divisor','Rate (¥/kg)','Fixed fee (¥)']
 return '<form id="costX"><p>'+(l==='zh-CN'?'按线路填写体积系数和费率，结果仅为估算。':'Use your route’s divisor and rates. Estimate only, before carrier rounding or taxes.')+'</p>'+labels.map((s,i)=>'<label>'+s+'<input type="number" min="'+(i===4?1:0)+'" step="any" value="'+[1,30,20,15,6000,'',0][i]+'" required></label>').join('')+'<output></output></form>'}
function relatedItems(d,base,t,l){
 const a=Object.entries(imageNames).filter(([id,n])=>id!==d.id&&n.split('-')[0].toLowerCase()===d.name.split('-')[0].toLowerCase()).reverse().slice(0,5)
 return '<section class="xbox"><h2>'+escape(t.gallery)+'</h2><div class="minis">'+a.map(([id,n])=>{let img=thumbs.get(+id);return img?'<a href="'+base+'product/'+id+'/"><img loading="lazy" src="'+escape(img)+'">'+escape(localName(n,l))+'</a>':''}).join('')+'</div></section>'}
function homeTools(items,b,t,l,s,image,idlink){
 const w=ui(l),picks=items.filter(p=>p.image&&Number(p.price)>0).sort((a,b)=>a.price-b.price).slice(0,5)
 return '<section class="xbox" '+(picks.length?'':'hidden')+'><h2>'+w[8]+'</h2><div class="minis">'+picks.map(p=>'<a href="'+idlink(p.id)+'">'+image(p.image,p.name)+escape(localName(p.name,l))+' '+priceTag(p.price,l)+'</a>').join('')+'</div></section><div class="toolRow">'+['qc','shipping','guides','brands','converter','compare','tracking','returns'].map((r,i)=>'<a href="'+b+r+'/">'+['QC '+t.gallery,w[1],w[9],w[11],w[6],w[7],w[10],s.a[10].split(':')[0]][i]+'</a>').join('')+'</div><details class="xbox"><summary>'+w[1]+' · '+s.a[4]+'</summary>'+calc(l)+'</details>'}
async function toolPage({route,base,t,lang,section,search,q,link}){
 const w=ui(lang),title=({guides:w[9],shipping:w[1],qc:'QC '+t.gallery,compare:w[7],converter:w[6],tracking:w[10],saved:w[0],returns:section.a[10],brands:w[11]})[route]
 let h='<section class="xbox tools"><h1>'+escape(title)+'</h1>'
 const article=i=>'<a class="xrow" href="'+base+'articles/'+slugs[i]+'/">'+escape(section.a[i+1])+'</a>'
 const find='<form class="xform"><input name="q" value="'+escape(q)+'" required placeholder="'+escape(w[12])+'"><button>'+t.search+'</button></form>'
 if(route==='saved')h+='<div class="minis" id="favList"></div><a href="'+link()+'">'+t.browse+'</a>'
 if(route==='brands')h+='<div class="toolRow">'+[...new Set([...brands,'Adidas','New Balance','Nike','Essentials','Puma','Under Armour','Asics','Burberry','Dior','Gucci','Supreme','Carhartt','Yeezy','Prada','Bape','Converse','Vans','Oakley','Stussy','Patagonia'])].filter(b=>Object.values(imageNames).some(n=>n.toLowerCase().includes(b.toLowerCase()))).map(v=>'<a href="'+link({q:v})+'">'+v+'</a>').join('')+'</div>'+search
 if(route==='shipping')h+=calc(lang)+article(3)+article(7)
 if(route==='guides')h+=[0,1,2,3].map((i)=>'<h3>'+(i+1)+' · '+escape(section.a[i+1])+'</h3><p>'+escape(section.qa[[0,6,16,19][i]][1])+'</p>'+article(i)).join('')
 if(route==='guides')h+='<a class="xbtn" href="'+base+'returns/">'+section.a[10]+'</a>';if(route==='returns')h+=article(9)+section.faq()
 if(route==='tracking')h+='<form class="xform" action="https://www.17track.net/en" target="_blank"><input required name="nums" value="'+escape(q)+'"><button>17TRACK</button></form>'+article(8)
 if(['converter','compare','qc'].includes(route)){
 h+=find
 let sku=itemNumber(q),id=sku?pendingSellers[sku]?.[0]:/^\d{1,8}$/.test(q)?q:null
 if(id){const d=await getOne(String(id));if(d){h+='<a class="xrow" href="'+base+'product/'+d.id+'/">'+escape(localName(d.name,lang))+' · '+escape(d.marketplaceId)+'</a>'
 if(route==='qc')h+=d.media.qc.length?'<div class="minis">'+d.media.qc.map(v=>'<a href="'+escape(localMedia(v))+'"><img src="'+escape(localMedia(v))+'"></a>').join('')+'</div>':'<p>'+escape(t.qc)+' · 0</p>'
 if(route==='compare')h+='<div class="toolRow">'+d.agents.map(a=>'<a href="'+escape(a.url)+'">'+escape(a.name)+'</a>').join('')+'</div>'
 sku=d.marketplaceId}}
 if(sku)h+='<a class="xbtn" href="https://usfans.com/product/3/'+sku+'">'+t.buy+' · '+sku+'</a>'
 if(q&&!id)h+='<p>'+escape(t.empty)+'</p>'
 h+=article(route==='qc'?2:route==='compare'?0:1)+article(4)
 }
 return {title,body:h+'</section>'}
}
function snapshot({cat,q,page}){
 const categories=[...cats.map((id,i)=>({id,name:catNames[i]})),{id:'short-sets',name:'Short Sets'},{id:'electronics',name:'Electronics'},{id:'other-stuff',name:'Other Stuff'}],type=cats.indexOf(cat)
 const patterns=[/shoe|sneaker/i,/t-shirt/i,/sweat|hoodie/i,/jacket/i,/pant|shorts/i,/hat|headwear|cap/i,/accessor|belt|bag|watch/i,/jersey/i]
 const matches=Object.keys(imageNames).reverse().filter(id=>id!=='2510'&&(!q||imageNames[id].toLowerCase().includes(q.toLowerCase()))&&(!cat||(patterns[type]||new RegExp('^'+cat.replace(/[^a-z0-9]/gi,'.').slice(0,32),'i')).test(imageNames[id])))
 return {items:matches.slice((page-1)*20,page*20).map(id=>({id,name:imageNames[id],image:thumbs.has(+id)?'https://www.cnfanshp.com'+thumbs.get(+id):'',price:''})),pages:Math.max(1,Math.ceil(matches.length/20)),total:matches.length,categories,stale:true}
}
async function getList(params){
 try{return await Promise.race([catalog(params),new Promise((_,reject)=>setTimeout(()=>reject(Error('slow')),params.count?7200:2300))])}catch{return snapshot(params)}
}
async function getOne(id){
 try{return await Promise.race([detail(id),new Promise((_,reject)=>setTimeout(()=>reject(Error('slow')),6500))])}catch{
 if(!Object.hasOwn(imageNames,id))return null
 const gallery=photoMap.get(+id)?.map(x=>'https://www.cnfanshp.com'+x)||[],sku=Object.keys(pendingSellers).find(k=>pendingSellers[k].includes(+id))
 return {id,name:imageNames[id],image:gallery[0],images:gallery,price:'',agents:[],media:{gallery,styles:[],details:[],qc:[]},seller:{groups:[],skus:[],available:false},marketplaceId:sku||'',weidian:sku?'https://weidian.com/item.html?itemID='+sku:'',buy:sku?'https://usfans.com/product/3/'+sku:''}
 }}
Object.assign(navWords,{
nl:'Bewaard|Verzending|Gidsen|Populair|Snelkoppelingen|Recent|Link omzetten|Agenten vergelijken|Voordelig|Bestellen|Volgen|Merken|Plak een link of volgnummer|Plak of sleep een afbeelding',
ro:'Salvate|Livrare|Ghiduri|Populare|Scurtături|Recente|Conversie link|Compară agenții|Oferte|Cum cumperi|Urmărire|Mărci|Lipește un link sau cod de urmărire|Lipește sau trage o imagine',
sv:'Sparat|Frakt|Guider|Populärt|Genvägar|Senaste|Omvandla länk|Jämför agenter|Budgetfynd|Så handlar du|Spåra|Märken|Klistra in länk eller spårningsnummer|Klistra in eller dra en bild',
da:'Gemt|Fragt|Guider|Populært|Genveje|Seneste|Konvertér link|Sammenlign agenter|Budgetfund|Sådan køber du|Sporing|Mærker|Indsæt link eller sporingsnummer|Indsæt eller træk et billede',
fi:'Tallennetut|Toimitus|Oppaat|Suositut|Oikotiet|Viimeisimmät|Muunna linkki|Vertaa välittäjiä|Edulliset|Osto-ohje|Seuranta|Merkit|Liitä linkki tai seurantakoodi|Liitä tai vedä kuva',
el:'Αγαπημένα|Αποστολή|Οδηγοί|Δημοφιλή|Συντομεύσεις|Πρόσφατα|Μετατροπή συνδέσμου|Σύγκριση πρακτόρων|Προσφορές|Αγορές|Εντοπισμός|Μάρκες|Επικόλληση συνδέσμου ή αριθμού αποστολής|Επικολλήστε ή σύρετε εικόνα',
cs:'Uložené|Doprava|Návody|Oblíbené|Zkratky|Nedávné|Převod odkazu|Porovnat agenty|Levné zboží|Jak nakupovat|Sledování|Značky|Vložte odkaz nebo číslo zásilky|Vložte nebo přetáhněte obrázek',
hu:'Mentve|Szállítás|Útmutatók|Népszerű|Parancsikonok|Legutóbbi|Linkátalakító|Ügynökök összehasonlítása|Olcsó termékek|Vásárlás|Nyomkövetés|Márkák|Illessz be egy linket vagy csomagszámot|Illeszd be vagy húzd ide a képet',
bg:'Запазени|Доставка|Ръководства|Популярни|Преки пътища|Скорошни|Преобразуване на връзки|Сравни агенти|Изгодни|Как да купя|Проследяване|Марки|Поставете връзка или номер за проследяване|Поставете или плъзнете изображение',
sk:'Uložené|Doprava|Návody|Obľúbené|Skratky|Nedávne|Prevod odkazu|Porovnať agentov|Lacné produkty|Ako nakupovať|Sledovanie|Značky|Vložte odkaz alebo číslo zásielky|Vložte alebo potiahnite obrázok',
hr:'Spremljeno|Dostava|Vodiči|Popularno|Prečaci|Nedavno|Pretvorba veze|Usporedi agente|Povoljne ponude|Kako kupiti|Praćenje|Marke|Zalijepi vezu ili broj pošiljke|Zalijepi ili povuci sliku',
ja:'保存済み|送料|ガイド|人気|ショートカット|履歴|リンク変換|代行業者比較|お買い得|購入方法|追跡|ブランド|リンクまたは追跡番号を貼り付け|画像を貼り付けるかドラッグ',
ko:'저장됨|배송|가이드|인기|바로가기|최근|링크 변환|대행사 비교|저가 상품|구매 방법|배송 추적|브랜드|링크 또는 운송장 번호 붙여넣기|이미지 붙여넣기 또는 드래그',
vi:'Đã lưu|Vận chuyển|Hướng dẫn|Phổ biến|Lối tắt|Gần đây|Đổi liên kết|So sánh đại lý|Giá tốt|Cách mua|Theo dõi|Thương hiệu|Dán liên kết hoặc mã vận đơn|Dán hoặc kéo ảnh vào đây',
th:'บันทึกแล้ว|ค่าจัดส่ง|คู่มือ|ยอดนิยม|ทางลัด|ล่าสุด|แปลงลิงก์|เปรียบเทียบตัวแทน|ราคาประหยัด|วิธีซื้อ|ติดตาม|แบรนด์|วางลิงก์หรือเลขติดตาม|วางหรือลากรูปภาพ',
id:'Tersimpan|Pengiriman|Panduan|Populer|Pintasan|Terbaru|Konversi tautan|Bandingkan agen|Hemat|Cara membeli|Pelacakan|Merek|Tempel tautan atau nomor resi|Tempel atau tarik gambar'
})
