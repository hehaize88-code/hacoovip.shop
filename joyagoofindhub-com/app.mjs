import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://joyagoo.com/register'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'

async function render(request,env={},ctx){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 const primary='https://joyagoofindhub.com'
 const canonicalPath=url.pathname==='/en/'||url.pathname==='/en'?'/':url.pathname
 if(url.origin!==primary||canonicalPath!==url.pathname)return Response.redirect(primary+canonicalPath+url.search,308)
 const special=discover(canonicalPath,primary)
 if(special)return special
 if(!parts.length)parts.push('en')
 if(Object.hasOwn(languages,parts[0])&&!url.pathname.endsWith('/'))return Response.redirect(primary+url.pathname+'/'+url.search,308)
 if(['/brand/logo.svg','/favicon.ico','/site.ico','/favicon.png'].includes(url.pathname)){
  const data=brandFiles[url.pathname==='/brand/logo.svg'?'logo':'favicon']
  return new Response(Uint8Array.from(atob(data),c=>c.charCodeAt(0)),{headers:{'content-type':url.pathname==='/brand/logo.svg'?'image/svg+xml':'image/png','cache-control':'public,max-age=86400'}})
 }
 if(url.pathname==='/catalog-coverage')return coverageReport(request)
 if(url.pathname==='/exchange-rates.json')return ratesResponse()

 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 const route=parts[1]||'home',base='/'+lang+'/', q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 const path=(v={})=>{let p=new URLSearchParams();for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  if(k==='en'&&route==='home')return '/'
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
 const marks=['M3 11 12 3l9 8v10h-6v-7H9v7H3z','M3 3h18v18H3z M3 9h18 M3 15h18 M10 9v12','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3q-1 .5-1 2 M12 17v.2']
 const glyph=path=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
 const menu=['home','spreadsheet','categories','image-search','faq'].map((v,i)=>'<a href="'+base+(i?v+'/':'')+'"'+(route==='product'&&v==='spreadsheet'?' aria-current="location"':route===v?' aria-current="page"':'')+'>'+glyph(marks[i])+'<span>'+escape([t.home,t.sheet,t.categories,t.imgSearch,t.faq][i])+'</span></a>').join('')
 const modes='<div class="modes"><button data-view="grid" aria-label="'+escape(t.gallery)+'" aria-pressed="true">'+glyph(marks[2])+'</button><button data-view="rows" aria-label="'+escape(t.sheet)+'" aria-pressed="false">'+glyph("M3 5h3m4 0h11M3 12h3m4 0h11M3 19h3m4 0h11")+'</button></div>'
 const rail='<header><div class="wrap"><a class="brand" href="'+base+'"><img src="/brand/logo.svg" alt="JoyaGoo"></a><nav>'+menu+'</nav><div class="actions">'+langNav+currencySelect('currency')+'<a class="btn" href="'+register+'">'+escape(t.register)+' ↗</a></div></div></header>'
 const globe='<svg class="planet" aria-hidden="true" viewBox="0 0 320 178" fill="none" stroke="currentColor" stroke-width="2.3"><g transform="translate(158 89) rotate(-21)"><circle r="78"/><ellipse rx="54" ry="78"/><ellipse rx="21" ry="78"/><path d="M-78 0H78M-71-32Q0-13 71-32M-71 32Q0 13 71 32M-51-59Q0-43 51-59M-51 59Q0 43 51 59"/><path d="M-77-9C-235 5-117 46 49 21S156-13 77-13" stroke-width="6"/></g><path fill="currentColor" stroke="none" d="M264 1q0 32 31 32-31 0-31 32 0-32-31-32 31 0 31-32M49 100q0 21 21 21-21 0-21 21 0-21-21-21 21 0 21-21"/></svg>'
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
 const d=await catalog({page,cat,q:sourceQuery(q,lang),count:route!=='home'}),items=d.items,labels=await pageNames(items.map(p=>p.name),lang),name=p=>labels.get(p.name)
 if(page>d.pages)throw Error('missing')
 const categoryLabels=await pageNames(d.categories.map(c=>c.name),lang)
 const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(categoryLabels.get(c.name)||localName(c.name,lang))+'</a>').join('')+'</div>'
 const cards=list=>'<div class="cards inventory">'+list.map((p,i)=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+image(p.image,name(p),i>3)+'<span class="serial">'+String((page-1)*20+i+1).padStart(2,'0')+'</span></div><h3>'+escape(name(p))+'</h3><span class="cost">'+(p.price?priceTag(p.price,lang):'')+'</span><span class="jump">↗</span></a>').join('')+'</div>'
 const strip='<section class="finder">'+search+'<a href="'+base+'image-search/">'+glyph(marks[3])+escape(t.imgSearch)+'</a></section>'
 const num=new Intl.NumberFormat(lang).format(d.total)
 if(route==='home'){
 schema={'@context':'https://schema.org','@type':'WebSite',url:lang==='en'?primary+'/':primary+base,name:t.hero,inLanguage:lang,potentialAction:{'@type':'SearchAction',target:primary+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}
 body=strip+'<section class="poster"><div><h1>'+escape(t.hero)+'</h1><p>'+escape(t.intro)+'</p><a href="'+link()+'">'+escape(t.browse)+' ↗</a></div>'+globe+'</section><div class="shelf"><h2>'+escape(t.latest)+'</h2>'+modes+'</div>'+chips+cards(items.slice(0,12))+'<a class="more" href="'+link()+'">'+escape(t.all)+' ↗</a>'+faq
 }else{
 title=route==='categories'?t.categories:t.sheet
 const pager='<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+(page<d.pages-1?'<a href="'+link({cat,q,page:d.pages})+'">'+t.page+' '+d.pages+'</a>':'')+'</div>'
 body=strip+'<section class="index"><div class="shelf"><h1>'+escape(title)+'</h1>'+modes+'</div><p>'+escape(t.all)+' · '+num+'</p>'+chips+pager+(items.length?cards(items):'<p class="notice">'+escape(t.empty)+'</p>')+pager+'</section>'
 if(route==='spreadsheet'&&!cat&&!q&&url.searchParams.get('coverage')==='1')body='<output id="coverage" data-total="'+d.total+'" data-pages="'+Math.ceil(d.total/60)+'"></output><script>('+checkCatalogSource+')()</script>'+body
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
 const alternate=code=>code==='en'&&route==='home'?primary+'/':primary+'/'+code+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+suffix
 const valid=status===200, indexable=valid&&!q&&!url.searchParams.has('coverage')
 const metadata=valid?'<link rel="canonical" href="'+escape(canonical)+'">'+menuLanguages.map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(alternate(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(alternate('en'))+'">':''
 const structured=valid&&schema?'<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>':''
 const html='<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><link rel="icon" type="image/png" href="/site.ico"><meta name="viewport" content="width=device-width,initial-scale=1">'+metadata+'<meta name="description" content="'+escape(description)+'">'+structured+headTags+'<title>'+escape(title)+' | JoyaGoo</title><style>'+css+'</style>'+rail+'<main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();(function(){const box=document.querySelector(".inventory");if(!box)return;const controls=document.querySelectorAll("[data-view]");function show(v){box.classList.toggle("rows",v==="rows");controls.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===v)))}controls.forEach(b=>b.onclick=()=>{show(b.dataset.view);try{localStorage.setItem("joyagoo-layout",b.dataset.view)}catch{}});try{show(localStorage.getItem("joyagoo-layout")||"grid")}catch{}})()</script></html>'
 return new Response(html.replaceAll('href="/en/"','href="/"'),{status,headers:{...(!indexable?{'x-robots-tag':'noindex, nofollow'}:{}),'content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}

