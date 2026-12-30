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
const cats=['shoes','t-shirts','hoodies-sweaters','jackets','pants-shorts','headwear','accessories','jersey']
const catNames=['Shoes','T-Shirts','Sweatshirts','Jackets','Pants/Shorts','Headwear','Accessories','Jersey']
const brands=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
const paths=['M2 16l2-9 6 5 10 2 2 5H2zM2 16l20 1','M8 4L2 8l3 5 2-2v10h10V11l2 2 3-5-6-4q-4 6-8 0z','M7 8q0-7 5-6 5 0 5 6l4 3v10H3V11zM8 8l4 3 4-3M8 19l2-4h4l2 4','M7 4h10l5 6-2 10-3-1v2H7v-2l-3 1-2-10zM12 5v16M9 3l3 6 3-6','M6 3h12l2 18h-6l-2-11-2 11H4zM6 6h12','M3 16Q3 4 12 4t9 12zM3 16l18 3v-3','M4 8h16l2 13H2zM8 9V6a4 4 0 0 1 8 0v3','M8 3l4 4 4-4 4 2-2 5v11H6V10L4 5z']
const ico=p=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+p+'"/></svg>'
const cam=ico('M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0')
function overlay(t,base,l,icon){
const w=ui(l)
return `<dialog id="finder" data-base="${base}"><form id="finderForm">${icon}<input autocomplete="off" aria-label="${escape(t.search)}" placeholder="${escape(l==='en'?'Search items, brands, categories...':t.placeholder)}"><button type="button" data-photo>${cam}</button><button type="button" id="esc">Esc</button></form><div class="xpanel"><div id="instant" hidden></div>
<input type="file" accept="image/*" id="fileX" hidden><button id="dropX" data-photo><i>${cam}</i><span>${l==='en'?'Search by image':t.imgSearch}<small>${l==="en"?"Paste an image (Ctrl+V) or drag it here":w[13]}</small></span><b>${l==='en'?'Choose image':t.uploadImage||t.imgSearch}</b></button>
<button id="linkX">${ico('M10 8l4-4a5 5 0 0 1 7 7l-4 4M14 16l-4 4a5 5 0 0 1-7-7l4-4M8 16l8-8')}${l==="en"?"Got a link or tracking number? Click to paste it":w[12]}</button>
<div id="recentX" hidden><h4>${w[5]}</h4><div class="chips"></div></div>
<h4>${w[3]}</h4><div class="chips">${brands.map(b=>'<button data-key="'+b+'">'+b+'</button>').join('')}</div>
<h4>${t.categories}</h4><div class="xtags">${cats.map((c,i)=>'<a href="'+base+'spreadsheet/?'+(l==='en'&&i>=4?'q='+['pants','shorts','bag','watch'][i-4]:'cat='+c)+'">'+ico(paths[i])+escape(l==='en'?['Shoes','T-shirts','Hoodies','Jackets','Pants','Shorts','Bags','Watches'][i]:localName(catNames[i],l))+'</a>').join('')}</div>
<h4>${w[4]}</h4><div class="xtags shortcuts">${['spreadsheet','compare','converter'].map((s,i)=>'<a href="'+base+s+'/">'+ico(['M3 5h18v14H3zM3 10h18M9 5v14','M12 2v19M4 6h16M1 15l4-9 4 9zM15 15l4-9 4 9zM6 21h12','M10 8l4-4a5 5 0 0 1 7 7l-4 4M14 16l-4 4a5 5 0 0 1-7-7l4-4M8 16l8-8'][i])+[l==='en'?'Product Base':t.sheet,w[7],w[6]][i]+'</a>').join('')}</div></div>
<div class="xkeys">↑ ↓ &nbsp; ${l==='en'?'Navigate':t.categories} &nbsp; ↵ &nbsp; ${l==='en'?'Open':t.search} &nbsp; Esc <span>Ctrl + V &nbsp; ${t.imgSearch}</span></div></dialog>`
}


const thumbs=new Map()
for(const [src,...ids] of imageReferences)for(const id of ids)if(!thumbs.has(id))thumbs.set(id,'https://www.cnfanshp.com'+src)
const pool=Object.keys(imageNames).reverse().filter(id=>thumbs.has(+id))
const samples=[/shoes|sneaker/i,/t-shirt/i,/hoodie|sweatshirt/i,/jacket/i,/pants|shorts/i,/hat|cap\b/i,/accessor|wallet|belt/i,/jersey/i].map(r=>pool.find(i=>r.test(imageNames[i])))
function nav(base,t,l,editorial){
const w=ui(l)
return '<nav class="wrap xnav">'+[['spreadsheet',t.sheet],['categories',t.categories],['qc','QC'],['image-search',t.imgSearch],['shipping',w[1]],['guides',w[2]],['articles',editorial.label],['faq',t.faq]].map(([path,label])=>'<a href="'+base+path+'/">'+escape(label)+'</a>').join('')+'</nav>'
}
function homeX({items,pop,d,base,t,lang,name,link,idlink,image,cards,search,editorial}){
 const w=ui(lang), a=words[lang], picks=[items[1],items[3],items[2]].filter(p=>p?.image)
 const cheap=items.filter(p=>Number(p.price)>0).sort((a,b)=>a.price-b.price).slice(0,8)
 const slides=picks.map((p,i)=>'<a href="'+idlink(p.id)+'">'+image(p.image,name(p),false)+'<span>'+escape(name(p))+'</span><b>'+priceTag(p.price,lang)+'</b></a>').join('')
 const categories=cats.map((c,i)=>'<a href="'+link({cat:c})+'">'+image(thumbs.get(+samples[i]),catNames[i])+'<span>'+escape(localName(catNames[i],lang))+'</span></a>').join('')
 const sections=[items,pop,cheap],labels=[t.latest,w[3],w[8]]
 return '<section class="heroX"><div><div class="kicker"><i></i> '+Number(d.total).toLocaleString(lang)+' '+escape(t.all)+' &nbsp; / &nbsp; '+d.categories.filter(c=>!/^all/i.test(c.id)).length+' '+t.categories+' &nbsp; / &nbsp; '+new Intl.DateTimeFormat(lang,{month:"short",day:"numeric"}).format(new Date())+'</div><h1>Sugargoo <em>'+escape(t.sheet)+'</em></h1><p>'+escape(t.intro)+'</p>'+search+'<div class="fast">'+brands.slice(0,4).map(b=>'<a href="'+link({q:b})+'">'+b+'</a>').join('')+'</div></div><div class="fan">'+slides+'</div></section><div class="ribbon">'+categories+'</div>'+
 '<div class="feedbar">'+labels.map((v,i)=>sections[i].length?'<button data-tab="'+i+'" class="'+(!i?'chosen':'')+'">'+escape(v)+'</button>':'').join('')+'<a href="'+link()+'">'+t.all+' ↗</a></div>'+sections.map((v,i)=>'<div data-pane="'+i+'" '+(i?'hidden':'')+'>'+cards(v.slice(0,8))+'</div>').join('')+
 '<section class="steps">'+[1,2,3].map((idx,i)=>'<a href="'+base+['how-to-buy','qc','shipping'][i]+'/"><small>0'+idx+' ↗</small><h3>'+escape(a[2*idx+1])+'</h3>'+escape(a[2*idx+2])+'</a>').join('')+'</section>'+editorial.teaser+editorial.shortFaq
}
function related(d,t,lang,base,image){
 const type=d.name.match(/shoes|jacket|hoodie|jersey|sweatshirt|t-shirt|shorts|pants|bag|watch|boots|electronics|sneakers/i)?.[0]||d.name.split(' ')[0]
 const rows=pool.filter(id=>id!==String(d.id)&&imageNames[id].toLowerCase().includes(type.toLowerCase())).slice(0,4)
 return rows.length?'<section><h2>'+escape(t.browse)+'</h2><div class="cards">'+rows.map(id=>'<a class="card" href="'+base+'product/'+id+'/"><div class="photo">'+image(thumbs.get(+id),imageNames[id])+'</div><h3>'+escape(localName(imageNames[id],lang))+'</h3></a>').join('')+'</div></section>':''
}
function toolbox(route,t,lang,base,url){
 const w=ui(lang),a=words[lang],id=url.searchParams.get('id')||'',code=url.searchParams.get('code')||''
 const title=route==='compare'?w[7]:route==='tracking'?w[10]:w[6]
 const form='<form class="search toolform" id="convert"><input name="query" required placeholder="'+escape(w[12])+'"><button>→</button></form>'
 const list=/^\d{9,16}$/.test(id)?agentLinks('',id):[]
 const key=pendingSellers[id]?.[0]
 const links=list.map(v=>'<a class="toolLink" href="'+escape(v.url)+'" rel="noopener nofollow" target="_blank">'+escape(v.name)+' ↗</a>').join('')
 return {title,body:'<section class="reading"><h1>'+title+'</h1>'+(route==='compare'?comparison(t,w):'')+form+(key?'<a class="toolLink" href="'+base+'product/'+key+'/">'+escape(imageNames[key])+' ↗</a>':'')+(links?'<div class="outlets">'+links+'</div>':'')+(route==='tracking'?'<p>'+escape(code)+'</p><a class="toolLink" href="https://www.17track.net/en#nums='+encodeURIComponent(code)+'">'+w[10]+' ↗</a>':'')+'<h2>'+escape(a[13])+'</h2><p>'+escape(a[14])+'</p><a href="'+base+'articles/'+guides[6].slug+'/">'+w[2]+' →</a></section>'}
}
function comparison(t,w){
return '<div class="compareBox"><div><b>'+escape(t.agents)+'</b><b>'+escape(t.price)+'</b><b>'+escape(w[1])+'</b><b>Σ</b></div>'+['Sugargoo','CNFans','Kakobuy'].map(label=>'<div class="compareRow"><b>'+label+'</b><input type="number" step=".01" min="0" aria-label="'+label+' '+escape(t.price)+'" placeholder="0"><input type="number" step=".01" min="0" aria-label="'+label+' '+escape(w[1])+'" placeholder="0"><output>0.00</output></div>').join('')+'</div>'
}
const moreLabels={
nl:'Verzending|Gidsen|Populair|Snelkoppelingen|Recent|Link omzetten|Agenten vergelijken|Voordelig|Kopen|Volgen|Merken|Plak een link of volgnummer|Plak of sleep een foto',
ro:'Livrare|Ghiduri|Populare|Scurtături|Recente|Conversie link|Compară agenții|Oferte|Cum cumperi|Urmărire|Mărci|Lipește un link sau cod|Lipește sau trage o imagine',
sv:'Frakt|Guider|Populärt|Genvägar|Senaste|Konvertera länk|Jämför agenter|Budgetfynd|Köpguide|Spårning|Märken|Klistra in länk eller spårningsnummer|Klistra in eller dra en bild',
da:'Fragt|Guider|Populært|Genveje|Seneste|Konvertér link|Sammenlign agenter|Billige fund|Købsguide|Sporing|Mærker|Indsæt link eller pakkenummer|Indsæt eller træk et billede',
fi:'Toimitus|Oppaat|Suositut|Pikavalinnat|Viimeisimmät|Muunna linkki|Vertaa välittäjiä|Edulliset|Osto-opas|Seuranta|Merkit|Liitä linkki tai seurantatunnus|Liitä tai vedä kuva',
el:'Αποστολή|Οδηγοί|Δημοφιλή|Συντομεύσεις|Πρόσφατα|Μετατροπή συνδέσμου|Σύγκριση πρακτόρων|Προσφορές|Αγορές|Παρακολούθηση|Μάρκες|Επικόλληση συνδέσμου ή κωδικού|Σύρετε μια εικόνα',
cs:'Doprava|Průvodci|Oblíbené|Zkratky|Nedávné|Převod odkazů|Porovnat agenty|Levné tipy|Jak nakoupit|Sledování|Značky|Vložte odkaz nebo číslo zásilky|Vložte nebo přetáhněte obrázek',
hu:'Szállítás|Útmutatók|Népszerű|Parancsikonok|Legutóbbi|Linkátalakító|Ügynökök összevetése|Olcsó ajánlatok|Vásárlás|Nyomkövetés|Márkák|Illessz be linket vagy csomagszámot|Húzz ide egy képet',
bg:'Доставка|Ръководства|Популярни|Преки пътища|Скорошни|Преобразуване на връзки|Сравни агенти|Изгодни|Покупка|Проследяване|Марки|Поставете връзка или номер|Поставете изображение',
sk:'Doprava|Návody|Obľúbené|Skratky|Nedávne|Prevod odkazu|Porovnať agentov|Lacné tipy|Ako kúpiť|Sledovanie|Značky|Vložte odkaz alebo číslo|Presuňte sem obrázok',
hr:'Dostava|Vodiči|Popularno|Prečaci|Nedavno|Pretvorba veze|Usporedi agente|Povoljno|Kupnja|Praćenje|Marke|Zalijepi vezu ili broj|Povuci sliku ovdje',
ja:'配送|ガイド|人気|ショートカット|履歴|リンク変換|代行業者の比較|お買い得|購入方法|追跡|ブランド|リンクまたは追跡番号を貼り付け|画像を貼り付けるかドラッグ',
ko:'배송|가이드|인기|바로가기|최근|링크 변환|구매대행 비교|특가|구매 방법|배송 조회|브랜드|링크 또는 운송장 번호 붙여넣기|이미지 붙여넣기 또는 드래그',
vi:'Vận chuyển|Hướng dẫn|Phổ biến|Lối tắt|Gần đây|Đổi liên kết|So sánh đại lý|Giá tốt|Cách mua|Theo dõi|Thương hiệu|Dán liên kết hoặc mã vận đơn|Dán hoặc kéo ảnh',
th:'การจัดส่ง|คู่มือ|ยอดนิยม|ทางลัด|ล่าสุด|แปลงลิงก์|เปรียบเทียบตัวแทน|ราคาประหยัด|วิธีซื้อ|ติดตาม|แบรนด์|วางลิงก์หรือหมายเลขพัสดุ|วางหรือลากภาพ',
id:'Pengiriman|Panduan|Populer|Pintasan|Terbaru|Ubah tautan|Bandingkan agen|Hemat|Cara beli|Lacak|Merek|Tempel tautan atau nomor resi|Tempel atau seret gambar'}
for(const [k,v] of Object.entries(moreLabels))navWords[k]='|'+v
