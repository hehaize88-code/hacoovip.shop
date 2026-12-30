import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://www.sugargoo.com/register'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'

async function render(request){
 const url=new URL(request.url)
 const root='https://sugargooxls.com'
 if(url.origin!==root)return Response.redirect(root+url.pathname+url.search,308)


 if(url.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'Content-Type':'text/html; charset=utf-8'}})
 if(url.pathname==='/en/')return Response.redirect(root+'/'+url.search,308)
 const parts=url.pathname==='/'?['en']:url.pathname.split('/').filter(Boolean)
 if(parts.length && Object.hasOwn(languages,parts[0])&&!url.pathname.endsWith('/'))return Response.redirect(root+url.pathname+'/'+url.search,308)
 if(url.pathname==='/brand/logo.png'||url.pathname==='/favicon.ico'){
  const logo=url.pathname==='/brand/logo.png', name=logo?'logo.png':'favicon.ico'
  const official='https://www.sugargoo.com/'+(logo?'assets/logo-2-black-59f3c1ae.png':'favicon.ico')
  const headers={'cache-control':'public,max-age=86400','content-type':'image/png'}
  try{
    const r=await fetch(official,{signal:AbortSignal.timeout(2200),cf:{cacheEverything:true,cacheTtl:86400}})
    if(r.ok&&r.headers.get('content-type')?.startsWith('image/'))return new Response(r.body,{headers:{...headers,'content-type':r.headers.get('content-type')}})
  }catch{}
  return new Response(Uint8Array.from(atob(brandAssets[name]),c=>c.charCodeAt(0)),{headers})
 }
 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 const primary=url.origin
 if(url.pathname==='/' && (url.searchParams.has('id')||url.searchParams.has('lang')||url.searchParams.has('q')||url.searchParams.has('cat')||url.searchParams.has('page'))){
 const language=url.searchParams.get('lang'), original=url.searchParams.get('id')
 return Response.redirect(primary+'/'+(Object.hasOwn(languages,language)?language:'en')+'/'+(/^\d+$/.test(original)?'product/'+original+'/':url.searchParams.has('q')||url.searchParams.has('cat')||url.searchParams.has('page')?'spreadsheet/'+url.search:''),302)
 }
 if(url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: https://sugargooxls.com/sitemap.xml\n')
 const xml=(tag,rows)=>new Response('<?xml version="1.0" encoding="UTF-8"?><'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+rows+'</'+tag+'>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=3600'}})









 if(url.pathname==='/sitemap.xml')return xml('sitemapindex',menuLanguages.map(l=>'<sitemap><loc>'+root+'/sitemap-'+l+'.xml</loc></sitemap>').join(''))
 const lm=url.pathname.match(/^\/sitemap-([a-zA-Z-]+)\.xml$/)?.[1]
 if(menuLanguages.includes(lm)){
 const b='/'+lm+'/',urls=[lm==='en'?'/':b,...['spreadsheet','categories','faq','qc','shipping','guides','how-to-buy','image-search','articles','returns','budget-finds',...guides.map(g=>'articles/'+g.slug),...pool.map(k=>'product/'+k)].map(p=>b+p+'/'),...cats.map(c=>b+'spreadsheet/?cat='+c)]
 return xml('urlset',urls.map(v=>'<url><loc>'+root+v+'</loc></url>').join(''))
 }
 if(url.pathname==='/suggest'){
 const l=url.searchParams.get('lang'),lang=menuLanguages.includes(l)?l:'en',q=sourceQuery((url.searchParams.get('q')||'').slice(0,70),lang)
 try{const d=await catalog({q,count:false});return Response.json(d.items.slice(0,5).map(p=>({...p,name:localName(p.name,lang)})))}catch{return Response.json([])}
 }

 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 const route=parts[1]||'home',base='/'+lang+'/', q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 const path=(v={})=>{let p=new URLSearchParams();for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  const next=new URLSearchParams(url.search)
  if(q)next.set('q',localName(sourceQuery(q,lang),k))
  const suffix=next.toString()
  if(k==='en'&&parts.length===1)return '/'
  return '/'+k+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const currencySelect=id=>'<select class="language currency" data-currency id="'+id+'" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(t.placeholder)+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 const missingPhoto=['No photo or purchase link available','Kein Foto oder Kauflink verfügbar','No hay foto ni enlace de compra','Photo et lien d’achat indisponibles','Foto e link non disponibili','Brak zdjęcia i linku do zakupu','Sem foto ou link de compra','暂无商品图和购买链接','Geen foto of aankooplink','Fără fotografie sau link de cumpărare','Bild och köplänk saknas','Intet billede eller købslink','Ei kuvaa tai ostolinkkiä','Χωρίς φωτογραφία ή σύνδεσμο αγοράς','Bez fotky a odkazu k nákupu','Nincs kép vagy vásárlási hivatkozás','Няма снимка или линк за покупка','Bez obrázka a odkazu na nákup','Nema fotografije ni poveznice za kupnju','写真と購入リンクはありません','사진 및 구매 링크 없음','Không có ảnh hoặc liên kết mua hàng','ไม่มีรูปหรือหน้าสั่งซื้อ','Foto dan tautan pembelian tidak tersedia'][Object.keys(languages).indexOf(lang)]
 const editorial=await editorialView(lang,route,parts[2],base,escape,t);const faq=editorial.faq;
 let title=t.hero,body,status=200
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(['product','articles'].includes(route)?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}

 else if(route==='converter'&&pendingSellers[url.searchParams.get('id')]?.[0]&&/^\d{9,16}$/.test(url.searchParams.get('id'))){
 return Response.redirect(root+idlink(pendingSellers[url.searchParams.get('id')][0]),302)
 }
 else if(['converter','compare','tracking'].includes(route)){({body,title}=toolbox(route,t,lang,base,url))}
 else if(['guides','qc','qc-photos','shipping','how-to-buy','returns'].includes(route)){
 const i=({qc:2,'qc-photos':2,shipping:3,'how-to-buy':1,returns:8})[route]
 const info=await editorialView(lang,'articles',guides[i]?.slug,base,escape,t)
 title=info.title;body=(i===2?'<div class="qcbar"><a href="'+base+'image-search/">'+t.imgSearch+' ↗</a>'+search+'</div>':'')+info.body
 }
 else if(route==='articles'){title=editorial.title;body=editorial.body;if(!body){status=404;body='<h1>404</h1>'}}
 else if(route==='product'&&/^\d{1,8}$/.test(parts[2])){
 const d=await detail(parts[2]);if(!d)throw Error('missing')
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=labels.get(d.name)
 body=(!d.image&&!d.buy?'<p role="status">'+escape(missingPhoto)+'</p>':'')+productView(d,{t,lang,currencySelect,image,escape,localName:()=>title,optionLabel:n=>optionLabels.get(n)||localOption(n,lang),link,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})
 body+=related(d,t,lang,base,image)
 body+='<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'Product',name:title,image:d.images,sku:d.marketplaceId||d.id,url:url.origin+url.pathname,...(d.buy&&Number(d.price)?{offers:{'@type':'Offer',priceCurrency:'CNY',price:Number(d.price),url:d.buy}}:{})}).replaceAll('<','\\u003c')+'</script>'

 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})
 }else if(['home','spreadsheet','categories','faq','budget-finds'].includes(route)){
 if(route==='faq'){title=t.faq;body=faq}else{
 const d=await catalog({page,cat,count:true,q:sourceQuery(q,lang)}),items=route==='home'?d.items.slice(0,60):d.items,labels=await pageNames(items.map(p=>p.name),lang),name=p=>labels.get(p.name)||localName(p.name,lang)
 const categoryLabels=await pageNames(d.categories.map(c=>c.name),lang)
 const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(categoryLabels.get(c.name)||localName(c.name,lang))+'</a>').join('')+'</div>'
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+(p.image?image(p.image,name(p)):'<span>'+escape(t.gallery)+' —</span>')+'</div><h3>'+escape(name(p))+'</h3><small class="rowID">#'+escape(p.id)+'</small>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 const pop=await catalog({popular:true,count:false}).then(o=>o.items[0]?.id!==items[0]?.id?o.items:[]).catch(()=>[])
 title=lang==='en'?'Sugargoo Spreadsheet – Latest Finds, QC Photos & Product Links':t.hero
 body=homeX({items,pop,d,base,t,lang,name,link,idlink,image,cards,search,editorial})


 }else{
 title=route==='categories'?t.categories:t.sheet
 const controls='<div class="controls"><button data-view="grid" aria-label="Grid">▦</button><button data-view="rows" aria-label="Spreadsheet">☷</button><select id="order"><option value="0">'+t.latest+'</option><option value="1">'+t.price+' ↑</option><option value="-1">'+t.price+' ↓</option></select><label>≤ ¥ <input id="max" type="number" min="0" placeholder="∞" value="'+(route==='budget-finds'?'150':'')+'"></label></div><p id="emptyX" hidden>'+t.empty+'</p>'

 body='<section class="listing"><h1>'+title+'</h1><p>'+escape(t.all)+' · '+new Intl.NumberFormat(lang).format(d.total)+'</p>'+(route==='categories'?chips:'<details class="catmenu"><summary>'+t.categories+'</summary>'+chips+'</details>')+controls+(items.length?cards(items):'<p class="notice">'+t.empty+'</p>')+'<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+'</div></section>'
 }}
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 let html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><script async src="https://www.googletagmanager.com/gtag/js?id=G-8TJVPS46KP"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-8TJVPS46KP");</script><meta name="google-site-verification" content="Avg60xgq_PSlp4gYkrigeMc9k7WN6OQoupED9P-BU40"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><link rel="icon" href="/favicon.ico"><meta name="viewport" content="width=device-width,initial-scale=1">'+(status===200?'<link rel="canonical" href="'+escape(primary+url.pathname+(route==='spreadsheet'?url.search:''))+'">':'<meta name="robots" content="noindex">')+Object.keys(languages).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(primary+localizedPath(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(primary+localizedPath('en'))+'"><meta name="description" content="'+escape(editorial.description||title+' · '+t.intro)+'"><title>'+escape(title)+' | Sugargoo</title><style>'+css+'</style></head><body><header><div class="wrap bar"><a class="brand" href="'+base+'"><img src="/brand/logo.png" alt="Sugargoo" width="150" height="28"></a>'+search+'<div class="actions">'+langNav+''+currencySelect('currency')+'<a class="btn" href="'+register+'">'+t.register+'</a></div></div>'+nav(base,t,lang,editorial)+'</header><div class="wrap layout"><main>'+body+'</main></div><footer class="wrap foot"><a href="'+base+'returns/">'+escape(words[lang][17])+'</a><a href="'+base+'budget-finds/">'+ui(lang)[8]+'</a><strong>'+escape(t.hero)+'</strong><a href="'+base+'articles/">'+editorial.label+'</a><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();</script>'+overlay(t,base,lang,icon)+'<script>('+finderClientSource+')();</script></body></html>'
 html=html.replaceAll('href="/en/"','href="/"')
 const schema=route==='home'?{'@type':'WebSite',name:'Sugargoo XLS',url:root,potentialAction:{'@type':'SearchAction',target:root+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}:{'@type':'BreadcrumbList',itemListElement:[t.home,title].map((name,i)=>({'@type':'ListItem',name,position:i+1,item:i?root+url.pathname:root+(lang==='en'?'/':base)}))}
 html=html.replace('</head>',()=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...schema}).replaceAll('<','\\u003c')+'</script></head>')

 return new Response(html,{status,headers:{'x-robots-tag':status===200&&!q&&parts[2]!=='2510'?'index, follow':'noindex, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}
