const labels={
en:'Trending finds|New arrivals|Budget finds|Articles|Under|Featured|Buy on LitBuy', 
'zh-CN':'热门好物|最新上架|平价精选|文章|低于|精选|前往 LitBuy 购买','zh-TW':'熱門好物|最新上架|平價精選|文章|低於|精選|前往 LitBuy 購買',
de:'Im Trend|Neuheiten|Preiswert|Artikel|Unter|Auswahl|Bei LitBuy kaufen',es:'Tendencias|Novedades|Ofertas|Artículos|Menos de|Selección|Comprar en LitBuy',fr:'Tendances|Nouveautés|Petits prix|Articles|Moins de|Sélection|Acheter sur LitBuy',it:'Tendenze|Novità|Prezzi bassi|Articoli|Meno di|In evidenza|Acquista su LitBuy',
pt:'Em alta|Novidades|Preços baixos|Artigos|Abaixo de|Destaque|Comprar na LitBuy',pl:'Na topie|Nowości|Okazje|Artykuły|Poniżej|Polecane|Kup na LitBuy',nl:'Populair|Nieuw|Voordelig|Artikelen|Onder|Uitgelicht|Koop op LitBuy',
ja:'人気商品|新着商品|お手頃価格|記事|未満|注目|LitBuyで購入',ko:'인기 상품|신상품|저가 상품|글|미만|추천|LitBuy에서 구매',ru:'Популярное|Новинки|Недорого|Статьи|До|Выбор|Купить на LitBuy',ar:'الأكثر رواجًا|وصل حديثًا|أسعار منخفضة|مقالات|أقل من|مختارات|شراء من LitBuy',
sv:'Populärt|Nyheter|Budgetfynd|Artiklar|Under|Utvalt|Köp på LitBuy',tr:'Trendler|Yeni gelenler|Uygun fiyatlar|Makaleler|Altında|Öne çıkan|LitBuy ile al',da:'Populært|Nyheder|Budgetfund|Artikler|Under|Udvalgt|Køb på LitBuy',no:'Populært|Nyheter|Rimelige funn|Artikler|Under|Utvalgt|Kjøp på LitBuy',fi:'Suositut|Uutuudet|Edulliset|Artikkelit|Alle|Poiminta|Osta LitBuysta',cs:'Oblíbené|Novinky|Levné zboží|Články|Pod|Výběr|Koupit na LitBuy',ro:'În tendințe|Noutăți|Prețuri mici|Articole|Sub|Selecție|Cumpără pe LitBuy',el:'Δημοφιλή|Νέες αφίξεις|Οικονομικά|Άρθρα|Κάτω από|Επιλογές|Αγορά στο LitBuy',th:'กำลังนิยม|มาใหม่|ราคาประหยัด|บทความ|ต่ำกว่า|แนะนำ|ซื้อที่ LitBuy',vi:'Thịnh hành|Mới về|Giá tốt|Bài viết|Dưới|Nổi bật|Mua trên LitBuy'}
const currencyList='USD CNY EUR GBP CAD AUD JPY KRW PLN BRL CHF TWD HKD SGD SEK DKK NOK CZK INR IDR MYR MXN NZD RON THB TRY AED'.split(' ')
function front({t,l,base,money,faqs,rows,fresh,n,z}){
 const select=indices=>indices.map(i=>rows[i]).filter(Boolean)
 const fav=r=>`<label class="like"><input type=checkbox aria-label="${esc(t.save+' '+r.name)}" data-pick="${r.id}">${icon('heart')}</label>`
 const slides=select([44,42,46]).map((r,i)=>`<a class="slide" href="${base}product/${r.id}/" ${i?'hidden':''}>${pic(r.image,r.name)}<div><span>${esc(r.name)}</span> ${money(r.price)} ${icon('arrow')}</div></a>`).join('')
 const shelf=(title,items,href,id)=>`<section class="shelf" id="${id}"><div class="between"><h2>${title}</h2><a href="${base+href}">${t.viewAll} ${icon('next')}</a></div><div class="rail">${items.map((r,i)=>`<article><a href="${base}product/${r.id}/"><div class="shot">${pic(r.image,r.name,id==='hot'?i:i+6)}</div><span title="${esc(r.name)}">${esc(r.name)}</span>${money(r.price)}</a>${fav(r)}</article>`).join('')}</div></section>`
 const low=rows.filter(x=>!select([5,41,2,37,47,27,44,42,46]).includes(x)&&Number(x.price)>0&&Number(x.price)<150).sort((a,b)=>a.price-b.price).slice(0,6)
 const links=(type,ix)=>`<div class="readGrid">${ix.map(i=>`<a href="${base+type}/${guideSlugs[i]}/"><b>${esc(type==='articles'?articleTitle(l,t,i):t['guide'+(i+1)])}</b>${icon('arrow')}</a>`).join('')}</div>`
 return `<section class="stage"><div class="pitch"><small><i></i>${n.toLocaleString(l)} ${t.products}</small><h1>LitBuy <em>${t.sheet}</em></h1><a class="gold" href="${base}finds/">${t.catalog} ${icon('next')}</a></div><div class="showcase">${slides}<div class="switch"><button id="prev" aria-label="${t.previous}">${icon('left')}</button><span id="slideNo">01 / 03</span><button id="next" aria-label="${t.next}">${icon('next')}</button></div></div></section>
 ${shelf(z[0],select([5,41,2,37,47,27]),'finds/','hot')}
 ${shelf(z[1],fresh.slice(0,6),'finds/?sort=new','newest')}
 ${shelf(z[2],low,'finds/?budget=150','budget')}
 <div class="jumpGrid">${[['spreadsheet',t.sheet,'sheet'],['qc',t.quality,'camera'],['shipping',t.shipping,'box'],['link-converter',t.link,'link']].map(([p,a,k])=>`<a href="${base+p}/">${icon(k)}${a}${icon('arrow')}</a>`).join('')}</div>
 <div class="reading"><section><h2><a href="${base}guides/">${t.guides} ↗</a></h2>${links('guides',[1,5,6])}</section><section><h2><a href="${base}articles/">${z[3]} ↗</a></h2>${links('articles',[2,0,9])}</section></div>
 <h2>${t.faq}</h2>${[1,2,3,4].map(faqs).join('')}<a class="back" href="${base}faq/">${t.viewAll} ${icon('next')}</a>`
}
async function liveFront(ctx){
 const task=()=>Promise.all([loadPage(1,'popular',1),loadPage(1,'new',1)]).then(([rows,fresh])=>{if(rows.length===60&&fresh.length)frontData={rows,fresh,time:Date.now()}})
 if(!frontData||Date.now()-frontData.time>300000){if(ctx)ctx.waitUntil(task().catch(()=>{}))}
 return frontData||{rows:initialRows,fresh:newRows}
}
let frontData
