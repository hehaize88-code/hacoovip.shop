const recentQC=new Map()

const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const js=s=>JSON.stringify(s).replaceAll('<','\\u003c')
const paths={
sheet:'M3 3H21V21H3ZM3 9H21M3 15H21M10 9V21',heart:'M12 21 3.6 12.6C-2 5 7 0 12 6.8C17 0 26 5 20.4 12.6Z',
grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',check:'m4 12 5 5L20 6',search:'M16.5 16.5 21 21 M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0',camera:'M3 6H7L9 3H15L17 6H21Q22 6 22 8V19Q22 21 20 21H4Q2 21 2 19V8Q2 6 3 6 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',arrow:'M5 19 19 5M6 5H19V18',down:'m6 9 6 6 6-6',download:'M12 3V16M6 10 12 16 18 10M3 16V21H21V16',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12H22M12 2Q3 12 12 22Q21 12 12 2',eye:'M2 12Q12 -3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',sort:'M6 21V3M2 7 6 3 10 7M18 3V21M14 17 18 21 22 17',list:'M3 5H5M3 12H5M3 19H5M10 5H21M10 12H21M10 19H21',bookmark:'M5 3H19V21L12 16L5 21Z',menu:'M3 6H21M3 12H21M3 18H21',left:'M20 12H4M11 5 4 12 11 19',next:'M4 12H20M13 5 20 12 13 19',close:'M5 5 19 19M5 19 19 5'}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const pic=(url,alt,i=0)=>url?`<img alt="${esc(alt)}" ${i>=6?'loading=lazy':''} src="${esc(url)}" onerror="this.onerror=null;this.src=new URL(this.src).pathname" referrerpolicy="no-referrer">`:''
const guideSlugs=['shopping-list','weidian-links','shoe-sizing','hoodies-and-jackets','image-search','warehouse-qc','shipping-cost','currency','styles','export-excel']
const faqGroups=[[4,5],[6,7],[8,9],[10,12],[3,11],[13,14],[15,16],[17,18],[19,20],[21,22]]
const logo='<img src="/logo.png" alt="LitBuy" width="134" height="35">'
Object.assign(paths,{box:'M2 7l10-5 10 5v11l-10 5-10-5ZM2 7l10 5 10-5M12 12v11M7 4l10 5',link:'M9 14l6-6M8 9l-4 4a5 5 0 0 0 7 7l4-4M16 14l4-4a5 5 0 0 0-7-7l-4 4'})
async function render(request,ctx){
 const url=new URL(request.url),sp=url.searchParams,path=url.pathname
 if(url.hostname==='www.litbuyxls.com'||url.protocol==='http:')return Response.redirect('https://litbuyxls.com'+path+url.search,308)
 let product=null
 const fragment=sp.get('_rows')==='1'
 sp.delete('_rows')
 let pending=false
 const [lang,part='',id='']=path.split('/').filter(Boolean)
 const l=langs.includes(lang)?lang:'en',base='/'+l+'/',t=ui(l)
 const z=labels[l].split('|'),budget=[100,150,200,300].includes(+sp.get('budget'))?+sp.get('budget'):0
 const html=(s,code=200)=>seoPage(s,l,part,id,sp,code,product)
 if(path==='/logo.png'||path==='/favicon.png')return new Response(Uint8Array.from(atob(brand[path.slice(1,-4)]),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/png','Cache-Control':'public,max-age=86400'}})
 if(path==='/rates'){let fx=fxSeed;try{const r=await fetch('https://open.er-api.com/v6/latest/CNY',{cf:{cacheEverything:true,cacheTtl:7200},signal:AbortSignal.timeout(4500)});const data=await r.json();if(data.rates?.USD&&data.rates?.CNY===1)fx=data}catch{}return Response.json({rates:fx.rates,date:fx.time_last_update_utc},{headers:{'Cache-Control':'max-age=3600'}})}
 const root=url.origin
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: https://litbuyxls.com/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}})
 if(path==='/BingSiteAuth.xml')return new Response('<?xml version="1.0"?><users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>',{headers:{'content-type':'application/xml'}})
 if(path.startsWith('/sitemap'))return mapK(path)
 if(path==='/en/'||path==='/en')return Response.redirect(root+'/'+url.search,308)
 if(lang&&langs.includes(lang)){
  if(!path.endsWith('/'))return Response.redirect(root+path+'/'+url.search,308)
  if(path!==base+(part?part+'/':'')+(id?id+'/':'')||id&&!['product','guides','articles'].includes(part)||['guides','articles'].includes(part)&&id&&!guideSlugs.includes(id))return html('404',404)
 }
 if(path==='/style.css')return new Response(css,{headers:{'content-type':'text/css'}})
 if(path==='/client.js')return new Response(client,{headers:{'content-type':'text/javascript'}})
 if(/^\/(uploads|media)\/[\w./-]+\.(?:jpg|jpeg|png|gif|avif|webp)$/i.test(path)){
 let r=await fetch(origin+path,{redirect:'manual',cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':86400,'400-599':0}}})
 const type=r.headers.get('content-type')||''
 if(!r.ok||!/^image\/(jpeg|webp|gif|png|avif)/.test(type))return new Response(null,{status:404})
 return new Response(r.body,{headers:{'content-type':type,'cache-control':'public,max-age=86400'}})
 }
 if(lang&&!langs.includes(lang))return html('404',404)
 if(part==='qc-feed'){
 const batch=[...Object.values(await warmDetails()),...recentQC.values()].flatMap(d=>d.media.qc.map(image=>({id:d.id,image})))
 return Response.json(batch.filter(Boolean),{headers:{'Cache-Control':'public,max-age=1200'}})
 }
 if(part==='rows'){
 const ids=sp.get('ids')?.split(',').filter(v=>/^\d{1,7}$/.test(v)).slice(0,12)
 return Response.json(await fetchRows({l,ids,signature:sp.get('sig')}))
 }
 const cat=cats.find(c=>c[0]===part),q=(sp.get('q')||'').slice(0,90),page=Math.max(1,Math.min(999,parseInt(sp.get('page'))||1)),sort=budget?'asc':['new','popular','asc','desc'].includes(sp.get('sort'))?sp.get('sort'):q?'new':'popular'
 const isHome=!part&&!q&&page===1&&!sp.has('sort')&&!budget,isSheet=!part||cat||part==='finds'||part==='spreadsheet',mine=part==='my-list'
 const href=(obj={},anchor='sheet')=>{let p=new URLSearchParams(sp);for(let k in obj)p.set(k,obj[k]);return '?'+esc(p.toString())+'#'+anchor}
 const money=v=>`<b class="money" data-price="${Number(v)}">¥${Number(v).toFixed(2)}</b>`
 const row=(r,i)=>`<tr data-id="${r.id}"><td><input aria-label="${esc(t.select+' '+r.name)}" type=checkbox data-pick="${r.id}"></td><td class="serial">${String((page-1)*60+i+1).padStart(2,'0')}</td><td><a class="product" href="${base}product/${r.id}/">${pic(r.image,r.name,i)}<span>${esc(r.name)}<small>#${r.id}</small></span></a></td><td>${money(r.price)}</td><td class="seen">${icon('eye')} ${r.views.toLocaleString(l)}</td><td class="action"><a href="${base}product/${r.id}/">${t.open} ${icon('arrow')}</a></td></tr>`
 const table=(body='')=>`<div id="tableBox" class="cards"><table><thead><tr><th><input type="checkbox" id="pickAll" aria-label="${t.all}"></th><th>#</th><th>${t.product}</th><th><a href="${href({sort:sort==='asc'?'desc':'asc',page:1})}">${t.price} ${icon('sort')}</a></th><th>${t.views}</th><th>${t.listing}</th></tr></thead><tbody id="rows">${body}</tbody></table></div>`
 const exp=`<details class="export"><summary class="btn">${icon('download')} ${t.export} ${icon('down')}</summary><div><button data-format="xlsx">Excel (.xlsx)</button><button data-format="csv">CSV (.csv)</button></div></details>`
 const search=`<form class="search" action="${base}finds/" id="search">${icon('search')}<input name=q type=search aria-label="${t.search}" value="${esc(q)}" placeholder="${esc(palettes[l][0])}"><button type=button id="camera" title="${t.imgSearch}" aria-label="${t.imgSearch}">${icon('camera')}</button><button class="btn">${t.search}${icon('next')}</button></form>`
 const faqs=n=>`<details class="faq"><summary>${esc(t['q'+n])}</summary><p>${esc(t['a'+n])}</p></details>`
 const guides=()=>`<div class="guideGrid">${guideSlugs.map((g,i)=>`<a href="${base}guides/${g}/"><small>${String(i+1).padStart(2,'0')}</small><b>${t['guide'+(i+1)]}</b>${icon('arrow')}</a>`).join('')}</div>`
 const fields=(k,n)=>`<label>${t[k]}<input id="${k}" type=number min=0 step="any" value="${n}" placeholder="0"></label>`
 const calc=`<div class="panel calc"><h2>${t.haul}</h2><div class="inputs">${fields('subtotal','')}${fields('weight','')}${fields('rate','')}${fields('base','')}${fields('fees','')}</div><p>${t.note}</p><div class="between"><b>${t.est}</b><strong id="estimate"></strong></div></div>`
 const tool=`<div class="panel"><h2>${t.link}</h2><form id="convert"><input required placeholder="${t.type}" aria-label="${t.link}"><button class="btn">${z[6]} ${icon('arrow')}</button></form></div>`
 const nav=`<a href="${base}finds/">${l==='en'?'Finds':t.catalog}</a><a href="${base}spreadsheet/">${t.sheet}</a><a href="${base}qc/">QC</a><a href="${base}shipping/">${t.shipping}</a><a href="${base}how-to-buy/">${t.how}</a><a href="${base}guides/">${t.guides}</a><a href="${base}articles/">${z[3]}</a><a href="${base}faq/">${t.faq}</a><a href="${base}tools/">${t.tools}</a>`
 const strip=`<div class="strip"><div class="wrap"><a href="${base}finds/" class="${isHome?'active':''}">${l==='en'?'Trending':z[0]}</a><a href="${base}finds/?sort=new">${z[1]}</a>${cats.map(([slug,_,k])=>`<a class="${slug===part?'active':''}" href="${base+slug}/">${k==='sweats'?palettes[l][16]:t[k]}</a>`).join('')}</div></div>`
 const back=`<a class="back" href="${base}finds/">${icon('left')} ${t.sheet}</a>`
 let title='LitBuy '+t.sheet,main='',results=[],status=200
 if(isHome&&!fragment){
 const feed=await liveFront(ctx),local=await translateLabels([...feed.rows,...feed.fresh].map(r=>r.name),l)
 const localized=r=>({...r,name:local(r.name)})
 results=feed.rows.map(localized)
 title=l==='en'?'LitBuy Spreadsheet 2027 – Finds, QC Photos & Product Links':title
 main=front({t,l,base,money,faqs,rows:results,fresh:feed.fresh.map(localized),n:productIds.length,z})
 }else if(isSheet){
 const cache=globalThis.caches?.default
 const key=url.origin+'/__catalog/v11/'+[l,part||'finds',sort,page,budget,encodeURIComponent(q)].join('/')
 const cached=await cache?.match(key).then(r=>r?.json()).catch(()=>null)
 const params={l,part,q,page,sort,budget}
 let data=cached?.data
 if(!data||Date.now()-cached.time>300000){
 const fetchLive=async()=>{
 const out=await fetchRows({l,cat:part,q,page,sort})
 if(!out.rows.length||!out.n)return
 if(cache&&ctx)await cache.put(key,Response.json({time:Date.now(),data:out},{headers:{'Cache-Control':'public,max-age=3600'}})).catch(()=>{})
 return out}
 if(!data)data=await pageFromSource(params)
 if(!budget&&ctx&&(!q||sort==='new')){
 if(q&&!data.rows.length)data=await Promise.race([fetchLive().catch(()=>null),new Promise(resolve=>setTimeout(()=>resolve(null),2200))])||data
 else ctx.waitUntil(fetchLive().catch(()=>{}))
 }
 }
 const {rows,n,pages}=data
 results=rows
 let heading=cat?t[cat[2]]:q?t.result:(l==="en"?"All products":l==="zh-CN"?"全部商品":l==="zh-TW"?"全部商品":t.products)
 if(cat)title=`LitBuy ${heading} · ${t.sheet}`
 const art=''
 if(part==='finds'&&!cat)title='LitBuy '+(l==='en'?'Finds':t.catalog)
 if(page>1)title+=' · '+t.page+' '+page
 if(budget)heading=z[2]+' · < ¥'+budget
 const limits=!q?`<div class="limits"><a class="${!budget?'picked':''}" href="?${sort==='new'?'sort=new':''}">${t.all}</a>${[100,150,200,300].map(v=>`<a class="${budget===v?'picked':''}" href="?budget=${v}">&lt; ${money(v)}</a>`).join('')}</div>`:''
 const body=`${pending&&!rows.length?'<p role="status"><progress></progress> '+esc(t.search)+'…'+'</p>':rows.length?table(rows.map(row).join('')):`<p>${t.empty}</p>`}<form class="pager" ${pending&&!rows.length?'style="display:none"':''}>${page>1?`<a class="outline" href="${href({page:page-1})}">${icon('left')}</a>`:''}${q?`<input type=hidden name=q value="${esc(q)}">`:''}${budget?`<input type=hidden name=budget value="${budget}">`:''}<input type=hidden name=sort value="${sort}"><input type=number name=page min=1 max="${pages}" value="${page}" aria-label="${t.page}"> / ${pages}<button class=outline>${t.go}</button>${page<pages?`<a class="outline" href="${href({page:page+1})}">${icon('next')}</a>`:''}</form>`
 main=`<div class="between innerSearch"><h1>${esc(title)}</h1></div>`+`<section id="sheet"><div class="between bar"><h2>${esc(heading)} <small id="total">${pending&&!rows.length?'…':n==null?'':n.toLocaleString(l)}</small></h2><div class="controls"><label class="sort" ${budget?'style="display:none"':''}>${icon('sort')}<select id="sort" aria-label="${t.sort}">${(q?['new','asc','desc']:['popular','new','asc','desc']).map(k=>`<option value="${k}" ${sort===k?'selected':''}>${t[k]}</option>`).join('')}</select></label><div class="tabs"><button id="list" title="${t.table}" aria-label="${t.table}">${icon('list')}</button><button id="grid" title="${t.grid}" aria-label="${t.grid}">${icon('grid')}</button></div>${exp}</div></div><div class="cats"><a href="${base}finds/#sheet" class="${!cat&&!q?'on':''}">${icon('sheet')}${t.all}</a>${cats.map(([slug,_,k])=>`<a class="${part===slug?'on':''}" href="${base}${slug}/#sheet">${t[k]}</a>`).join('')}</div>${limits}<div id="sheetData">${body}</div></section><h2>${t.guides}</h2>${guides()}<h2>${t.faq}</h2>${[1,2,3,4].map(faqs).join('')}<a class="back" href="${base}faq/">${t.viewAll} ${icon('next')}</a>`
 if(fragment)return Response.json({rows,n,body,art},{headers:{'Cache-Control':'private,max-age=90','X-Robots-Tag':'noindex'}})
 }else if(part==='product' &&/^\d{1,7}$/.test(id)){
 let d=await sourceDetail(id,ctx)
 if(d?.media.qc.length){recentQC.set(id,d);if(recentQC.size>15)recentQC.delete(recentQC.keys().next().value)}
 if(!d){status=404;main=back+`<p>${t.skipped}</p>`}
 else{
 let name=(await translateLabels([d.name],l))(d.name)
 product={id,name,image:d.image,price:d.price,wid:d.marketplaceId}
 title=name+' · LitBuy'
 const styles=d.media.styles
 const label=await translateLabels(styles.map(a=>a.name),l,'option')
 const photos=[...new Set([...d.images,...d.media.details])],gallery=photos.map((p,i)=>`<button data-thumb="${esc(p)}">${pic(p,name,i)}</button>`).join('')
 main=back+`<div class="detail"><div><div id="mainPic">${pic(photos[0],name)}</div><div class="gallery">${gallery}</div></div><article><small>${t.productId} #${id}</small><h1>${esc(name)}</h1>${money(d.price)}<p>${esc(t.a2)}</p><h3>${t.styles}</h3><div id="variants">${styles.length?styles.map(x=>`<button class=outline data-thumb="${esc(x.image)}">${pic(x.image,label(x.name),10)}${esc(label(x.name))}</button>${x.url?`<button class="copy" data-link="${esc(x.url)}">${t.copyStyle}</button>`:''}`).join(''):`<p>${t.noStyles}</p>`}</div><div class="detailBtns">${d.buy?`<a rel="noopener nofollow" target="_blank" class="btn" href="${esc(d.buy)}">${z[6]} ${icon('arrow')}</a>`:''}<label class=outline><input type=checkbox data-pick="${id}">${t.mine}</label></div>${d.weidian?`<button class="copy" data-link="${esc(d.weidian)}">${t.copyItem}</button> · Weidian ${d.marketplaceId}`:''}<h3 id="qc">${t.qc}</h3>${d.media.qc.length?d.media.qc.map(p=>pic(p,t.qc)).join(''):`<p>${t.noQc}</p>`}${faqs(3)}${faqs(13)}</article></div>`
 }}
 else if(part==='articles'){title=id?articleTitle(l,t,guideSlugs.indexOf(id)):z[3];main=storyPage(l,t,base,id,z)}
 else if(part==='how-to-buy'||part==='links'){title=part==='links'?'LitBuy '+t.link:t.how;main=`<h1>${title}</h1>${tool}<div class="guideGrid">${[1,8,5,6].map((i,j)=>`<a href="${base}guides/${guideSlugs[i]}/"><small>0${j+1}</small><b>${t['guide'+(i+1)]}</b><p>${t['step'+i*3]}</p></a>`).join('')}</div>${[1,2,3].map(faqs).join('')}`}
 else if(mine){title=t.mine;main=back+`<div class="between"><h1>${title}</h1>${exp}</div><p>${t.local}</p><div id="mine"></div><div id="mineTotal" class="between"></div>`+calc}
 else if(part==='tools'||part==='shipping'||part==='link-converter'){title=part==='shipping'?t.shipping:part==='link-converter'?t.link:t.tools;main=back+`<h1>${title}</h1>`+(part==='shipping'?calc+faqs(15)+faqs(16):part==='link-converter'?tool+faqs(6)+faqs(7):tool+calc+faqs(15)+faqs(16))}
 else if(part==='faq'){title=t.faq;main=back+`<h1>${title}</h1>`+Array.from({length:22},(_,i)=>faqs(i+1)).join('')}
 else if(part==='guides'||part==='qc'||part==='download'){
 const x=guideSlugs.indexOf(id)
 title=part==='qc'?t.quality:part==='download'?t.download:x===-1?t.guides:t['guide'+(x+1)]
 const next=['my-list','tools','shoes','jackets','finds','finds','shipping','finds','finds','my-list'][x]
 main=back+`<h1>${title}</h1>`+(part==='qc'?`<form id="qcForm" class="panel"><label>${t.productId}<input type="text" inputmode="numeric" placeholder="5398" required pattern="[0-9]{1,7}"></label><button class="btn">${t.quality} →</button></form><div id="qcResults" class="rail"></div>`+[3,11,13,14].map(faqs).join(''):part==='download'?'<a class=btn href="'+base+'finds/">'+t.sheet+'</a>'+faqs(21)+faqs(22):'')+(x===-1?'':`<section class="panel article"><div class="steps">${[0,1,2].map(k=>'<div><b>0'+(k+1)+'</b><p>'+esc(t['step'+(x*3+k)])+'</p></div>').join('')}</div>${faqGroups[x].map(k=>`<h2>${t['q'+k]}</h2><p>${t['a'+k]}</p>`).join('')}${x===1?tool:x===6?calc:''}<a class=btn href="${base}${next}/">${t.nextStep} ${icon('next')}</a></section>`)+guides()
 }else{status=404;main=back+'404'}
 return html(`<!doctype html><html lang="${l}" dir="${l==='ar'?'rtl':'ltr'}"><head><meta charset="utf-8">${pending?`<script>window.sheetRequest=(()=>{const u=new URL(location.href);u.hash="";u.searchParams.set("_rows","1");return fetch(u,{signal:AbortSignal.timeout(32000)}).catch(()=>null)})()</script>`:''}<meta name=viewport content="width=device-width,initial-scale=1"><title>${esc(title)} | LitBuy XLS</title><meta name="description" content="${esc(title+'. '+t.intro)}"><link rel=stylesheet href="/style.css?v=61"><link rel=icon href="/favicon.png" type="image/png"></head><body><header><div class="wrap"><button id="menu" aria-label="${t.more}">${icon('menu')}</button><a class="brand" href="${base}">${logo}</a>${search}<nav>${nav}</nav><div class="account"><select id="currency" aria-label="${t.currency}">${currencyList.map(c=>`<option>${c}</option>`).join('')}</select><label>${icon('globe')}${l.toUpperCase().split('-')[0]}${icon('down')}<select id="language" aria-label="${t.language}">${langs.map(c=>`<option value="${c}" ${c===l?'selected':''}>${locales[c]}</option>`).join('')}</select></label><a class="my" href="${base}my-list/" aria-label="${t.mine}">${icon('bookmark')}<span>${t.mine}</span><b id="count">0</b></a><a class="btn signup" target=_blank rel=noopener href="https://litbuy.com/register">${t.register}${icon('arrow')}</a></div></div><div class="navrow wrap">${nav}</div>${strip}</header><main class="wrap">${main}</main><footer class="wrap"><div>© 2026 LitBuy XLS · ${t.independent}</div>${nav}<a href="https://www.exchangerate-api.com/" id="fx">ExchangeRate-API</a></footer><dialog><button class="close" aria-label="${t.close}" onclick="this.parentNode.close()">${icon('close')}</button><div id=content></div></dialog><div role=status id=toast></div><script>const state=${js({fx:fxSeed.rates,part,pending,t,base,l,results,product,mine,palette:palettes[l]})}</script><script src="/client.js?v=61"></script></body></html>`,status)
}

