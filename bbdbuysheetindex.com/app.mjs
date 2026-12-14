import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://www.bbdbuyeu.com/'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'

async function render(request,env={},ctx){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 if(url.origin!==primary)return Response.redirect(primary+(url.pathname==='/'?'/en/':url.pathname)+url.search,308)
 if(url.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html; charset=utf-8'}})
 if(url.pathname==='/sitemap.xml')return sitemap(ctx)
 if(url.pathname.startsWith('/sitemap'))return new Response('Not found',{status:404})




 if(url.pathname==='/')return Response.redirect(primary+'/en/'+url.search,308)
 if(Object.hasOwn(languages,parts[0])&&!url.pathname.endsWith('/'))return Response.redirect(primary+url.pathname+'/'+url.search,308)

 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 if(url.pathname==="/robots.txt")return new Response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: '+primary+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})
 if(['/favicon.ico','/brand.png'].includes(url.pathname)){
   const icon=url.pathname==='/favicon.ico',mime=icon?'image/x-icon':'image/png'
   const path=icon?'/favicon.ico':'/_next/static/media/bbdbuy-logo.3f380160.png'
   const headers={'Content-Type':mime,'cache-control':'public,max-age=86400','X-Content-Type-Options':'nosniff'}
   try{
     const r=await fetch(register+path.slice(1),{signal:AbortSignal.timeout(2400),cf:{cacheEverything:true,cacheTtl:86400}})
     if(r.ok&&/^image\/(?:png|x-icon|vnd.microsoft.icon)/i.test(r.headers.get('content-type')||'')){
       const bytes=new Uint8Array(await r.arrayBuffer())
       if(bytes.length>256&&(icon?bytes[2]===1:bytes[0]===137))return new Response(bytes,{headers})
     }
   }catch{}
   return new Response(Uint8Array.from(atob((icon?brandIcon:brandLogo).split(',')[1]),x=>x.charCodeAt(0)),{headers})
 }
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
 const d=await detail(parts[2],true);if(!d)throw Error('missing')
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
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+(p.image?image(p.image,name(p)):'<span class="no-art">'+escape(name(p))+'</span>')+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 schema={'@context':'https://schema.org','@type':'WebSite',url:primary+base,name:t.hero,inLanguage:lang,potentialAction:{'@type':'SearchAction',target:primary+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}
 const chosen=[],seen=new Set;for(const p of items){const key=p.name.toLowerCase().replace(/[\d\s-]+$/g,'');if(p.image&&!seen.has(key)){chosen.push(p);seen.add(key)}if(chosen.length===3)break}for(const p of items){if(chosen.length>=3)break;if(p.image&&!chosen.includes(p))chosen.push(p)}
 const featured=chosen.map(p=>'<a href="'+idlink(p.id)+'">'+image(p.image,name(p),false)+'<h3>'+escape(name(p))+'</h3>'+priceTag(p.price,lang)+'</a>').join('')
 body='<section class="hero"><div class="herotext"><h1>'+escape(t.hero).replace('BBDBuy','<span>BBDBuy</span>')+'</h1><p>'+escape(t.intro)+'</p>'+search+'<a class="explore" href="'+link()+'">'+escape(t.browse)+' · '+new Intl.NumberFormat(lang).format(d.total)+' →</a></div><div class="featured"><div class="sectionhead"><h2>'+escape(t.latest)+'</h2><a href="'+link()+'">'+escape(t.all)+'</a></div><div class="finds">'+featured+'</div></div></section>'+chips+'<section><div class="sectionhead"><h2>'+escape(t.sheet)+' <small class="catalog-total">'+d.total.toLocaleString(lang)+'</small></h2><a href="'+link()+'">'+escape(t.browse)+'</a></div>'+cards(items.filter(p=>!chosen.includes(p)).slice(0,12))+'<a class="catalog-more" href="'+link()+'">'+escape(t.all)+' · '+d.total.toLocaleString(lang)+' →</a></section>'+faq

 }else{
 title=route==='categories'?t.categories:t.sheet
 const numbers=Array.from({length:Math.min(5,d.pages)},(_,i)=>i+Math.max(1,Math.min(page-2,d.pages-4))).map(n=>'<a '+(page===n?'aria-current="page" ':'')+'href="'+link({cat,q,page:n})+'">'+n+'</a>').join('')
 const pager='<div class="pager"><div class="pages">'+numbers+'</div>'+(page>3?'<a href="'+link({cat,q})+'">« 1</a>':'')+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+(page<d.pages-2?'<a href="'+link({cat,q,page:d.pages})+'">'+d.pages+' »</a>':'')+'</div>'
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
 const valid=status===200, indexable=valid&&!q&&!url.searchParams.has('photo')&&!url.searchParams.has('options')
 const metadata=valid?'<link rel="canonical" href="'+escape(canonical)+'">'+menuLanguages.map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(alternate(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(alternate('en'))+'">':''
 const structured=valid&&schema?'<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>':''
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="robots" content="'+(indexable?'index,follow':'noindex,follow')+'">'+analyticsMarkup(env.GA_MEASUREMENT_ID)+'<link rel="preload" href="/brand.png" as="image"><link rel="icon" href="/favicon.ico"><meta name="viewport" content="width=device-width,initial-scale=1">'+metadata+'<meta name="description" content="'+escape(description)+'">'+structured+'<title>'+escape(title)+' | BBDBuy</title><style>'+css+'</style></head><body><header><div class="wrap"><a class="brand" href="'+base+'"><img src="/brand.png" referrerpolicy="no-referrer" alt="BBDBuy"></a><nav><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'faq/">'+t.faq+'</a></nav><div class="actions">'+langNav+''+currencySelect('currency')+'<a class="btn" href="'+register+'">BBDBuy ↗</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero).replace('BBDBuy','<span>BBDBuy</span>')+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();</script></body></html>'
 return new Response(html,{status,headers:{'x-robots-tag':indexable?'index, follow':'noindex, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}

