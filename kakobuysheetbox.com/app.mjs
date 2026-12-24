import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://www.kakobuy.com/register'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'
function bindLanguagePicker(){
 const picker=document.querySelector('.locale-picker')
 const summary=picker.querySelector('summary')
 document.addEventListener('pointerdown',event=>{if(picker.open&&!picker.contains(event.target))picker.open=false})
 picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;summary.focus()}})
}
async function getCatalog(opts){
 try{return await catalog(opts)}catch(err){
  if(opts.cat)throw err
  const all=Object.keys(imageNames).reverse().filter(k=>!opts.q||imageNames[k].toLowerCase().includes(opts.q.toLowerCase()))
  const items=all.slice((opts.page-1)*20,opts.page*20).map(id=>{
   const ref=imageReferences.find(r=>r[0].startsWith('/')&&r.includes(Number(id)))
   return {id,name:imageNames[id],image:ref?'https://www.cnfanshp.com'+ref[0]:''}
  })
  if(!items.length)throw err
  return {items,categories:[],total:all.length,pages:Math.ceil(all.length/20)}
 }
}
async function render(request){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 const primary='https://kakobuysheetbox.com'
 // Each robots origin gets its own direct response, independent of catalog requests.
 if(url.pathname==='/robots.txt' && ['kakobuysheetbox.com','www.kakobuysheetbox.com'].includes(url.hostname)){
  const rules='User-agent: *\nAllow: /\nDisallow: /visual-api/\nDisallow: /style-thumb\nSitemap: '+primary+'/sitemap.xml\n'
  return new Response(request.method==='HEAD'?null:rules,{status:200,headers:{
   'Content-Type':'text/plain; charset=utf-8',
   'Cache-Control':'public, max-age=300, stale-if-error=86400',
   'X-Content-Type-Options':'nosniff'
  }})
 }
 if(url.origin!==primary||url.pathname==='/en/')return Response.redirect(primary+(url.pathname==='/en/'?'/':url.pathname)+url.search,308)
 if(url.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html'}})
 if(!parts.length)parts.push('en')
 if(url.pathname==='/style-thumb'){
   try{
    const src=new URL(url.searchParams.get('src'))
    if(src.protocol!=='https:'||src.username||src.password||src.port||!/^([a-z0-9-]+\.)+geilicdn\.com$/.test(src.hostname))throw Error()
    const r=await fetch(src,{redirect:'manual',signal:AbortSignal.timeout(6000),cf:{cacheEverything:true,cacheTtl:86400}})
    const mime=r.headers.get('content-type')||''
    if(r.ok&&/^image\/(png|webp|jpeg|gif|avif)/i.test(mime))return new Response(r.body,{headers:{'content-type':mime,'cache-control':'public,max-age=86400'}})
   }catch{}
   return new Response(null,{status:404})
 }
 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 if(['/favicon.ico','/favicon.jpg','/favicon.png'].includes(url.pathname))return new Response(Uint8Array.from(atob(favicon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/x-icon'}})
 if(url.pathname==='/brand/logo.png' && brandLogo)return new Response(Uint8Array.from(atob(brandLogo),v=>v.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'public,max-age=86400'}})

 const xml=(tag,rows)=>new Response('<?xml version="1.0" encoding="UTF-8"?><'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+rows+'</'+tag+'>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=3600'}})
 if(url.pathname==='/sitemap.xml')return xml('sitemapindex',Object.keys(languages).map(k=>'<sitemap><loc>'+primary+'/sitemap-'+k+'.xml</loc></sitemap>').join(''))
 const map=url.pathname.match(/^\/sitemap-([a-zA-Z-]+)\.xml$/)
 if(map&&Object.hasOwn(languages,map[1]))return xml('urlset',['','spreadsheet/','categories/','image-search/','faq/',...Object.keys(imageNames).map(id=>'product/'+id+'/')].map(path=>'<url><loc>'+primary+(map[1]==='en'&&!path?'/':'/'+map[1]+'/'+path)+'</loc></url>').join(''))
 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 const route=parts[1]||'home',base='/'+lang+'/', q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 const path=(v={})=>{let p=new URLSearchParams();for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  const next=new URLSearchParams(url.search)
  if(q)next.set('q',localName(sourceQuery(q,lang),k))
  const suffix=next.toString()
  if(k==='en'&&parts.length===1)return '/'+(suffix?'?'+suffix:'');return '/'+k+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(t.placeholder)+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 const faq='<section class="faq" id="faq"><h2>'+t.faq+'</h2>'+[1,2,3].map(i=>'<details><summary>'+t['q'+i]+'</summary><p>'+t['a'+i]+'</p></details>').join('')+'</section>'
 let title=t.hero,body,status=200
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(route==='product'?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}
 else if(route==='product'&&/^\d+$/.test(parts[2])){
 const d=await detail(parts[2]);if(!d)throw Error('missing')
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=labels.get(d.name)
 body=productView(d,{t,lang,currencySelect:id=>'<select id="'+id+'" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>',image,escape,localName:()=>title,optionLabel:n=>optionLabels.get(n)||localOption(n,lang),link,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})
 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})
 }else if(['home','spreadsheet','categories','faq'].includes(route)){
 if(route==='faq'){title=t.faq;body=faq}else{
 const d=await getCatalog({page,cat,count:route!=='home',q:sourceQuery(q,lang)}),items=d.items,labels=await pageNames(items.map(p=>p.name),lang),name=p=>labels.get(p.name)
 const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(localName(c.name,lang))+'</a>').join('')+'</div>'
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+(p.image?image(p.image,name(p)):'<span>—</span>')+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 const chosen=[],seen=new Set;for(const p of items){const key=p.name.toLowerCase().replace(/[\d\s-]+$/g,'');if(p.image&&!seen.has(key)){chosen.push(p);seen.add(key)}if(chosen.length===3)break}for(const p of items){if(chosen.length>=3)break;if(p.image&&!chosen.includes(p))chosen.push(p)}
 body='<section class="spot"><div><h1>'+escape(t.hero).replace('Kakobuy ','Kakobuy <br>')+'</h1><p>'+escape(t.intro)+'</p>'+search+'<a class="explore" href="'+link()+'">'+escape(t.browse)+' →</a></div><div><div class="sectionhead"><h2>'+t.latest+'</h2><a href="'+link()+'">'+t.all+' ↗</a></div>'+cards(chosen)+'</div></section>'+chips+'<section><div class="sectionhead"><h2>'+t.sheet+'</h2><a href="'+link()+'">'+t.browse+' →</a></div>'+cards(items.filter(p=>!chosen.includes(p)).slice(0,10))+'</section>'+faq
 }else{
 title=route==='categories'?t.categories:t.sheet
 body='<section class="listing"><h1>'+title+'</h1><p>'+escape(t.all)+' · '+new Intl.NumberFormat(lang).format(d.total)+'</p>'+search+(route==='categories'?chips:'<details class="catmenu"><summary>'+t.categories+'</summary>'+chips+'</details>')+(items.length?cards(items):'<p class="notice">'+t.empty+'</p>')+'<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+'</div></section>'
 }}
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><script async src="https://www.googletagmanager.com/gtag/js?id=G-L1CNSDQ9D9"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-L1CNSDQ9D9");</script><meta name="google-site-verification" content="5jjbmwT1PcUkcqRfTzycYb4k8qPS34HJ7N4Y_l4wKyg"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="description" content="'+escape(title+' · '+t.intro)+'"><link rel="icon" type="image/x-icon" href="/favicon.ico"><meta name="viewport" content="width=device-width,initial-scale=1">'+(status===200?'<link rel="canonical" href="'+escape(primary+url.pathname+url.search)+'">':'<meta name="robots" content="noindex">')+Object.keys(languages).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(primary+localizedPath(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(primary+localizedPath('en'))+'"><title>'+escape(title)+' | Kakobuy</title><style>'+css+'</style></head><body><header><div class="wrap"><a class="brand" href="'+base+'">'+(brandLogo?'<img src="/brand/logo.png" alt="Kakobuy">':'Kakobuy')+'</a><nav><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'faq/">'+t.faq+'</a></nav><div class="actions">'+langNav+'<select class="language currency" id="currency" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select><a class="btn" href="'+register+'">'+t.register+'</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/" rel="external">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePicker.toString()+')();('+moneyScript.toString()+')()</script></body></html>'
 return new Response(html.replaceAll('href="/en/"','href="/"'),{status,headers:{'x-robots-tag':status===200&&!q?'index, follow':'noindex, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}
