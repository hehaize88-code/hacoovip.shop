import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://vigorbuy.com/signUp'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'

const primary='https://vigorbuysheetindex.com'
// Compact ranges preserve the order of the verified, 6,028-item source catalog.
const releaseIds=[[6060,6054],[6051,5875],[5873,5873],[5874,5874],[5872,5385],[5383,5156],[5154,4268],[4266,4210],[4208,4012],[4010,4010],[4011,4011],[4009,3473],[3471,3366],[3364,2640],[2638,2619],[2617,2478],[2476,2354],[2352,2350],[2348,2180],[2178,2141],[2139,2117],[2115,2105],[2103,2073],[2071,2051],[2049,2000],[1998,1908],[1906,1874],[1870,1865],[1863,1823],[1821,1821],[1822,1822],[1820,1708],[1706,875],[873,491],[489,489],[490,490],[488,122],[120,8],[6,4]].flatMap(([high,low])=>Array.from({length:high-low+1},(_,i)=>String(high-i)))
const productShardSize=300
const displayPageSize=60
const publicSections=['','spreadsheet/','categories/','image-search/','faq/']
const xmlResponse=(tag,rows)=>new Response('<?xml version="1.0" encoding="UTF-8"?><'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+rows+'</'+tag+'>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=3600','x-content-type-options':'nosniff'}})
const xmlEntry=(tag,path)=>'<'+tag+'><loc>'+escape(primary+path)+'</loc></'+tag+'>'
function sitemapIndex(total){
 const maps=['/sitemap-pages.xml']
 for(let n=1;n<=Math.ceil(total/productShardSize);n++)maps.push('/sitemap-products-'+n+'.xml')
 return xmlResponse('sitemapindex',maps.map(path=>xmlEntry('sitemap',path)).join(''))
}
function productSitemap(ids){
 return xmlResponse('urlset',ids.map(id=>menuLanguages.map(lang=>xmlEntry('url','/'+lang+'/product/'+id+'/')).join('')).join(''))
}
// Cloudflare refreshes each shard directly from the live catalog. A first crawler
// request can use the release manifest while the edge fills its shared cache.
async function sitemap(request,ctx){
 const pathname=new URL(request.url).pathname
 if(pathname==='/sitemap-pages.xml')return xmlResponse('urlset',menuLanguages.flatMap(lang=>publicSections.map(path=>xmlEntry('url','/'+lang+'/'+path))).join(''))
 const index=pathname==='/sitemap.xml'
 const match=pathname.match(/^\/sitemap-products-([1-9]\d{0,3})\.xml$/)
 if(!index&&!match)return new Response('Not found',{status:404})
 const shard=index?0:Number(match[1])
 const offset=(shard-1)*productShardSize
 const fallback=index?()=>sitemapIndex(releaseIds.length):offset<releaseIds.length?()=>productSitemap(releaseIds.slice(offset,offset+productShardSize)):null
 const cache=globalThis.caches?.default, key=new Request(primary+pathname)
 async function refresh(){
  let response
  if(index){
   const {total}=await catalog()
   if(!total)throw Error('Catalog unavailable')
   response=sitemapIndex(total)
  }else{
   // The summary guards against upstreams that repeat the last page out of range.
   const {total}=await catalog()
   if(offset>=total)return new Response('Not found',{status:404})
   const itemCount=Math.min(total-offset,productShardSize)
   const pageCount=Math.ceil(itemCount/displayPageSize)
   const pages=await Promise.all(Array.from({length:pageCount},(_,i)=>catalog({page:offset/displayPageSize+i+1,count:false})))
   const ids=[...new Set(pages.flatMap(p=>p.items.map(item=>item.id)))]
   if(ids.length!==itemCount)throw Error('Incomplete catalog shard')
   response=productSitemap(ids)
  }
  if(cache){
   const stored=new Response(response.clone().body,response)
   stored.headers.set('cache-control','public, max-age=2592000')
   stored.headers.set('x-sitemap-refreshed',String(Date.now()))
   await cache.put(key,stored)
  }
  return response
 }
 if(cache){
  const saved=await cache.match(key)
  if(saved){
   const age=Date.now()-Number(saved.headers.get('x-sitemap-refreshed')||0)
   if(age>3600000&&ctx?.waitUntil)ctx.waitUntil(refresh().catch(e=>console.error('Sitemap refresh:',e.message)))
   const response=new Response(saved.body,saved)
   response.headers.set('cache-control','public, max-age=3600')
   response.headers.delete('x-sitemap-refreshed')
   return response
  }
 }
 if(fallback&&ctx?.waitUntil&&cache){
  ctx.waitUntil(refresh().catch(e=>console.error('Sitemap refresh:',e.message)))
  return fallback()
 }
 if(!cache&&fallback)return fallback()
 try{return await refresh()}catch{return fallback?fallback():new Response('Catalog unavailable',{status:503,headers:{'retry-after':'120'}})}
}
function analyticsMarkup(id){
 if(typeof id!=='string'||!/^G-[A-Z0-9]+$/.test(id))return ''
 return '<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+id+'");</script>'
}



async function render(request,env={},ctx){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 if(url.origin!==primary)return Response.redirect(primary+(url.pathname==='/'?'/en/':url.pathname)+url.search,308)
 if(url.pathname==='/favicon.ico')return Response.redirect('https://cdn.static.vigorbuy.com/assets/favicon/favicon_32.ico',302)
 if(url.pathname.startsWith('/sitemap')&&url.pathname.endsWith('.xml'))return sitemap(request,ctx)
 if(url.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html; charset=utf-8'}})
 if(url.pathname==='/')return Response.redirect(primary+'/en/'+url.search,308)
 if(Object.hasOwn(languages,parts[0])&&!url.pathname.endsWith('/'))return Response.redirect(primary+url.pathname+'/'+url.search,308)
 if(url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: '+primary+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})
 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 const route=parts[1]||'home',base='/'+lang+'/', q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 const path=(v={})=>{let p=new URLSearchParams();for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  const next=new URLSearchParams(url.search)
  if(q)next.set('q',localName(sourceQuery(q,lang),k))
  const suffix=next.toString()
  return '/'+k+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const currencySelect=id=>'<select class="language currency" data-currency id="'+id+'" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(t.placeholder)+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 const faq='<section class="faq" id="faq"><h2>'+t.faq+'</h2>'+[1,2,3].map(i=>'<details><summary>'+t['q'+i]+'</summary><p>'+t['a'+i]+'</p></details>').join('')+'</section>'
 let title=t.hero,body,status=200,description=t.intro,schema=null
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(route==='product'?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}
 else if(route==='product'&&/^\d{1,8}$/.test(parts[2])){
 const d=await detail(parts[2]);if(!d)throw Error('missing')
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=labels.get(d.name)
 description=title+' · '+t.gallery+' · '+t.styles+' · '+t.buy
 schema={'@context':'https://schema.org','@type':'Product',name:title,description,sku:d.marketplaceId||d.id,image:d.images}
 body=productView(d,{t,lang,currencySelect,image,escape,localName:()=>title,optionLabel:n=>optionLabels.get(n)||localOption(n,lang),link,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})
 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})
 }else if(['home','spreadsheet','categories','faq'].includes(route)){
 if(route==='faq'){title=t.faq;body=faq;schema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:[1,2,3].map(i=>({'@type':'Question',name:t['q'+i],acceptedAnswer:{'@type':'Answer',text:t['a'+i]}}))}}else{
 const d=await catalog({page,cat,q:sourceQuery(q,lang)}),items=d.items,labels=await pageNames(items.map(p=>p.name),lang),name=p=>labels.get(p.name)
 if(page>d.pages)throw Error('missing')
 const categoryLabels=await pageNames(d.categories.map(c=>c.name),lang)
 const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(categoryLabels.get(c.name)||localName(c.name,lang))+'</a>').join('')+'</div>'
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+image(p.image,name(p))+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 schema={'@context':'https://schema.org','@type':'WebSite',url:primary+base,name:t.hero,inLanguage:lang,potentialAction:{'@type':'SearchAction',target:primary+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}
 const chosen=[],seen=new Set;for(const p of items){const key=p.name.toLowerCase().replace(/[\d\s-]+$/g,'');if(p.image&&!seen.has(key)){chosen.push(p);seen.add(key)}if(chosen.length===3)break}for(const p of items){if(chosen.length>=3)break;if(p.image&&!chosen.includes(p))chosen.push(p)}
 const featured=chosen.map(p=>'<a href="'+idlink(p.id)+'">'+image(p.image,name(p),false)+'<h3>'+escape(name(p))+'</h3>'+priceTag(p.price,lang)+'</a>').join('')
 body='<section class="hero"><div class="herotext"><h1>'+escape(t.hero).replace('VigorBuy','<span>VigorBuy</span>')+'</h1><p>'+escape(t.intro)+'</p>'+search+'<a class="explore" href="'+link()+'">'+escape(t.browse)+' · '+new Intl.NumberFormat(lang).format(d.total)+' →</a></div><div class="featured"><div class="sectionhead"><h2>'+escape(t.latest)+'</h2><a href="'+link()+'">'+escape(t.all)+'</a></div><div class="finds">'+featured+'</div></div></section>'+chips+'<section><div class="sectionhead"><h2>'+escape(t.sheet)+'</h2><a href="'+link()+'">'+escape(t.browse)+'</a></div>'+cards(items.filter(p=>!chosen.includes(p)).slice(0,8))+'</section>'+faq

 }else{
 title=route==='categories'?t.categories:t.sheet
 const pager='<div class="pager">'+(page>2?'<a href="'+link({cat,q})+'">« 1</a>':'')+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+(page<d.pages-1?'<a href="'+link({cat,q,page:d.pages})+'">'+t.page+' '+d.pages+'</a>':'')+'</div>'
 body='<section class="listing"><h1>'+title+'</h1><p class="catalog-range">'+escape(t.all)+' · '+[d.first,d.last].map(n=>n.toLocaleString(lang)).join('–')+' / <strong>'+d.total.toLocaleString(lang)+'</strong></p>'+search+(route==='categories'?chips:'<details class="catmenu"><summary>'+t.categories+'</summary>'+chips+'</details>')+pager+(items.length?cards(items):'<p class="notice">'+t.empty+'</p>')+pager+'</section>'
 }}
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 const seoParams=new URLSearchParams()
 if(route==='spreadsheet'||route==='categories'){
  if(cat)seoParams.set('cat',cat)
  if(q)seoParams.set('q',q)
  if(page>1)seoParams.set('page',String(page))
 }
 const suffix=seoParams.size?'?'+seoParams:''
 const canonical=primary+url.pathname+suffix
 const alternate=code=>primary+'/'+code+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+suffix
 const valid=status===200, indexable=valid&&!q
 const metadata=valid?'<link rel="canonical" href="'+escape(canonical)+'">'+menuLanguages.map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(alternate(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(alternate('en'))+'">':''
 const structured=valid&&schema?'<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>':''
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="robots" content="'+(indexable?'index,follow':'noindex,follow')+'">'+analyticsMarkup(env.GA_MEASUREMENT_ID)+'<link rel="icon" type="image/x-icon" sizes="32x32" href="https://cdn.static.vigorbuy.com/assets/favicon/favicon_32.ico"><link rel="shortcut icon" href="https://cdn.static.vigorbuy.com/assets/favicon/favicon_32.ico"><meta name="viewport" content="width=device-width,initial-scale=1">'+metadata+'<meta name="description" content="'+escape(description)+'">'+structured+'<title>'+escape(title)+' | VigorBuy</title><style>'+css+'</style></head><body><header><div class="wrap"><a class="brand" href="'+base+'"><img src="data:image/png;base64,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" referrerpolicy="no-referrer" alt="VigorBuy"></a><nav><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'faq/">'+t.faq+'</a></nav><div class="actions">'+langNav+''+currencySelect('currency')+'<a class="btn" href="'+register+'">'+t.register+'</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero).replace('VigorBuy','<span>VigorBuy</span>')+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();</script></body></html>'
 return new Response(html,{status,headers:{'x-robots-tag':indexable?'index, follow':'noindex, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}

