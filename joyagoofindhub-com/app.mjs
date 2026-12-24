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
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+image(p.image,name(p))+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 schema={'@context':'https://schema.org','@type':'WebSite',url:lang==='en'?primary+'/':primary+base,name:t.hero,inLanguage:lang,potentialAction:{'@type':'SearchAction',target:primary+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}
 const chosen=[],seen=new Set;for(const p of items){const key=p.name.toLowerCase().replace(/[\d\s-]+$/g,'');if(p.image&&!seen.has(key)){chosen.push(p);seen.add(key)}if(chosen.length===3)break}for(const p of items){if(chosen.length>=3)break;if(p.image&&!chosen.includes(p))chosen.push(p)}
 const featured=chosen.map(p=>'<a href="'+idlink(p.id)+'">'+image(p.image,name(p),false)+'<h3>'+escape(name(p))+'</h3>'+priceTag(p.price,lang)+'</a>').join('')
 body='<section class="hero"><div class="herotext"><h1>'+escape(t.hero)+'</h1><p>'+escape(t.intro)+'</p>'+search+'<a class="explore" href="'+link()+'">'+escape(t.browse)+' ↗'+'</a></div><div class="featured"><div class="sectionhead"><h2>'+escape(t.latest)+'</h2><a href="'+link()+'">'+escape(t.all)+'</a></div><div class="finds">'+featured+'</div></div></section>'+chips+'<section><div class="sectionhead"><h2>'+escape(t.sheet)+'</h2><a href="'+link()+'">'+escape(t.browse)+'</a></div>'+cards(items.filter(p=>!chosen.includes(p)).slice(0,10))+'</section>'+faq

 }else{
 title=route==='categories'?t.categories:t.sheet
 const pager='<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+(page<d.pages-1?'<a href="'+link({cat,q,page:d.pages})+'">'+t.page+' '+d.pages+'</a>':'')+'</div>'
 body='<section class="listing"><h1>'+title+'</h1><p>'+escape(t.all)+' · '+new Intl.NumberFormat(lang).format(d.total)+'</p>'+search+(route==='categories'?chips:'<details class="catmenu"><summary>'+t.categories+'</summary>'+chips+'</details>')+pager+(items.length?cards(items):'<p class="notice">'+t.empty+'</p>')+pager+'</section>'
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
 const html='<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><link rel="icon" type="image/png" href="/site.ico"><meta name="viewport" content="width=device-width,initial-scale=1">'+metadata+'<meta name="description" content="'+escape(description)+'">'+structured+headTags+'<title>'+escape(title)+' | JoyaGoo</title><style>'+css+'</style><header><div class="wrap"><a class="brand" href="'+base+'"><img src="/brand/logo.svg" alt="JoyaGoo"></a><nav><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'faq/">'+t.faq+'</a></nav><div class="actions">'+langNav+''+currencySelect('currency')+'<a class="btn" href="'+register+'">'+t.register+'</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();</script></html>'
 return new Response(html.replaceAll('href="/en/"','href="/"'),{status,headers:{...(!indexable?{'x-robots-tag':'noindex, nofollow'}:{}),'content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}

