import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://hipobuy.com/register'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'
function bindLanguagePicker(){
 const picker=document.querySelector('.locale-picker')
 const summary=picker.querySelector('summary')
 document.addEventListener('pointerdown',event=>{if(picker.open&&!picker.contains(event.target))picker.open=false})
 picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;summary.focus()}})
}
async function render(request){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 const prod=publicRoute(url);if(prod)return prod
 const primary=canonicalRoot,host=primary
 if(url.pathname==='/sheet')return Response.redirect(host+'/en/spreadsheet/'+url.search,302)
 if(url.pathname==='/item')return Response.redirect(host+'/en/product/'+Number(url.searchParams.get('id'))+'/',302)
 if(Object.hasOwn(languages,parts[0])&&!url.pathname.endsWith('/'))return Response.redirect(host+url.pathname+'/'+url.search,308)
 if(url.pathname.startsWith('/uploads/')||url.pathname==='/variant-image')return mediaResponse(url)
 if(url.pathname==='/catalog-check')return new Response(null,{status:404})
 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 if(['/favicon.ico','/favicon.jpg','/favicon.png'].includes(url.pathname))return new Response(Uint8Array.from(atob(favicon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png'}})
 if(url.pathname==='/brand/logo.png' && brandLogo)return new Response(Uint8Array.from(atob(brandLogo),v=>v.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'public,max-age=86400'}})
 if(url.pathname==='/')parts.push('en')
 if(url.pathname==='/en/')return Response.redirect(host+'/'+url.search,308)

 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 const route=parts[1]||'home',base='/'+lang+'/', q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 const sort=['click','price'].includes(url.searchParams.get('sort'))?url.searchParams.get('sort'):'new';const path=(v={})=>{let p=new URLSearchParams();if(sort!=='new')p.set('sort',sort);for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  const next=new URLSearchParams(url.search)
  if(q)next.set('q',localName(sourceQuery(q,lang),k))
  const suffix=next.toString()
  if(k==='en'&&route==='home')return '/'
  return '/'+k+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(localMedia(src))+'" data-backup="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(t.placeholder)+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 const ed=await editorial(lang,route,parts[2],base);const faqRows=[[t.q1,t.a1],[t.q2,t.a2],[t.q3,t.a3],...ed.faq];const faq='<section class="faq" id="faq"><h2>'+t.faq+'</h2>'+faqRows.map(([question,answer])=>'<details><summary>'+escape(question)+'</summary><p>'+escape(answer)+'</p></details>').join('')+'</section>'
 let title=t.hero,body,status=200,productSchema
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(['product','articles'].includes(route)?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}
 else if(route==='articles'){title=ed.title;body=ed.html;if(!body){status=404;body='404'}}else if(route==='product'&&/^\d+$/.test(parts[2])){
 const d=await detail(parts[2]);if(!d)throw Error('missing')
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=labels.get(d.name)
 productSchema={'@context':'https://schema.org','@type':'Product',name:title,image:d.images,sku:d.marketplaceId||d.id,...(d.price&&d.buy?{offers:{'@type':'Offer',url:d.buy,price:d.price,priceCurrency:'CNY'}}:{})}
 body=productView(d,{t,lang,image,escape,localName:()=>title,optionLabel:n=>{const name=optionLabels.get(n)||localOption(n,lang);return lang==='zh-CN'?name.replace(/(\d)\s*or\s*(?=\d)/gi,'$1 或 ').replace(/款式 和 颜色/g,'款式与颜色').replace(/EUR 尺码/g,'欧码'):name},link,currencySelect:()=>`<select class="language currency" id="product-currency" aria-label="${escape(t.currency)}">${currencies.map(c=>`<option>${c}</option>`).join("")}</select>`,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})
 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})
 }else if(['home','spreadsheet','categories','faq'].includes(route)){
 if(route==='faq'){title=t.faq;body=faq}else{
 const [d,cover]=await Promise.all([catalog({page,cat,sort,count:true,q:sourceQuery(q,lang)}),route==='home'?catalog({page:2,count:false}).catch(()=>null):null])
 const items=d.items
 const picks=['5970','5953','5952','5969','5958','5971'].map(id=>cover?.items.find(p=>p.id===id)).filter(p=>p?.image)
 const featured=(picks.length>=3?picks:items.filter(p=>p.image)).slice(0,3)
 const labels=await pageNames([...items,...featured].map(p=>p.name),lang),name=p=>labels.get(p.name)
 const categoryLabels=await pageNames(d.categories.map(c=>c.name),lang);if(page>d.pages&&route==='spreadsheet')status=404;const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(categoryLabels.get(c.name))+'</a>').join('')+'</div>'
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+(p.image?image(p.image,name(p)):'<span class="no-image">'+escape(name(p))+'</span>')+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 const coverTiles=featured.map((p,i)=>`<a class="portrait" href="${idlink(p.id)}" aria-label="${escape(name(p))}">${image(p.image,name(p),false)}<span>${priceTag(p.price,lang)}</span></a>`).join('')
 body=`<section class="cover"><div class="intro"><div class="kicker"><i></i>${escape(t.all)} &nbsp; / &nbsp; ${new Intl.NumberFormat(lang).format(d.total)}</div><h1>HipoBuy<em>${escape(t.sheet)}</em></h1><p>${escape(t.intro)}</p>${search}<a class="browse" href="${link()}">${escape(t.browse)}</a></div><div class="spread">${coverTiles}</div></section>
 <section class="shelf"><div class="sectionhead"><h2>${escape(t.latest)}</h2><a href="${link()}">${escape(t.all)}</a></div>${chips}${cards(items.filter(x=>!featured.includes(x)).slice(0,10))}</section>`+ed.list+faq
 }else{
 title=route==='categories'?t.categories:t.sheet
 body='<section class="listing"><div class="indexhead"><div><h1>'+escape(title)+'</h1><p>'+escape(t.all)+' · '+new Intl.NumberFormat(lang).format(d.total)+'</p></div>'+search+'</div><div class="indexbody"><aside><h2>'+escape(t.categories)+'</h2>'+chips+'</aside><div class="results"><div class="layoutbar"><div class="switch"><button aria-label="'+escape(t.categories)+'" type="button" data-layout="grid" aria-pressed="true"><svg viewBox="0 0 20 20"><path d="M2 2h7v7H2zM11 2h7v7h-7zM2 11h7v7H2zM11 11h7v7h-7z"/></svg></button><button aria-label="'+escape(t.sheet)+'" type="button" data-layout="rows" aria-pressed="false"><svg viewBox="0 0 20 20"><path d="M1 3h18v3H1zM1 9h18v3H1zM1 15h18v3H1z"/></svg></button></div>'+(q?'':'<div class="sort">'+['new','click','price'].map((k,i)=>'<a class="'+(k===sort?'current':'')+'" href="'+link({cat,sort:k})+'">'+escape(ed.ui[6+i])+'</a>').join('')+'</div>')+'</div>'+(items.length?cards(items):'<p class="notice">'+t.empty+'</p>')+'<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input type="hidden" name="sort" value="'+sort+'"><input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+'</div></div></div></section><script>('+switchView.toString()+')()</script>'
 }}
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 const canonical=new URL(url.pathname,primary)
 if(route==='spreadsheet'){if(cat)canonical.searchParams.set('cat',cat);if(page>1)canonical.searchParams.set('page',page)}
 const description=ed.description|| (route==='product'?title+' · '+t.intro:route==='faq'?t.q1+' '+t.a1:route==='image-search'?t.imageHint:t.hero+' · '+t.intro)
 const schema=productSchema||ed.schema|| (route==='faq'?{'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqRows.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))}:route==='home'?{'@context':'https://schema.org','@type':'WebSite',name:'HipoBuy Spreadsheet',url:host+'/',inLanguage:lang,potentialAction:{'@type':'SearchAction',target:host+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}:null)
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="description" content="'+escape(description.slice(0,180))+'">'+(schema?'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>':'')+'<script>document.addEventListener("error",e=>{let a=e.target;if(a.tagName==="IMG"&&a.dataset.backup){let url=a.dataset.backup;delete a.dataset.backup;a.src=url}},true)</script>'+publicTags()+'<link rel="icon"   type="image/png" href="/favicon.png"><meta name="viewport" content="width=device-width,initial-scale=1">'+(status===200?'<link rel="canonical" href="'+escape(canonical.href)+'">':'<meta name="robots" content="noindex">')+Object.keys(languages).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(primary+localizedPath(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(primary+localizedPath('en'))+'"><title>'+escape(title)+' | HipoBuy</title><style>'+css+'</style></head><body class="page-'+escape(route==='home'?'home':'inner')+'"><header><div class="wrap"><a class="brand" href="'+base+'">'+(brandLogo?'<img src="/brand/logo.png" referrerpolicy="no-referrer" alt="HipoBuy">':'HipoBuy')+'</a><button class="menu-switch" aria-label="'+escape([t.home,t.sheet,t.categories].join(", "))+'" aria-expanded="false" aria-controls="main-menu" onclick="this.setAttribute(&quot;aria-expanded&quot;,this.getAttribute(&quot;aria-expanded&quot;)!==&quot;true&quot;)"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 5h20M2 12h20M2 19h20"/></svg></button><nav id="main-menu"><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'articles/">'+escape(ed.label)+'</a><a href="'+base+'faq/">'+t.faq+'</a><a class="join-mobile" href="'+register+'">'+escape(t.register)+'</a><button id="saved" aria-label="'+escape(ed.ui[1])+'">♡</button></nav><div class="actions">'+langNav+'<select class="language currency" id="currency" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select><a class="btn" href="'+register+'">'+t.register+'</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/" rel="external">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePicker.toString()+')();('+moneyScript.toString()+' )()</script><dialog id="bookmarks"><button onclick="this.parentElement.close()">×</button><h2>'+escape(ed.ui[1])+'</h2><div></div></dialog><script>('+savedClient.toString()+')('+JSON.stringify(ed.ui.slice(1,4))+')</script></body></html>'
 return new Response(html.replaceAll('href="/en/"','href="/"'),{status,headers:{...((q||status!==200||parts[2]==='2510')?{'x-robots-tag':'noindex'}:{}),'content-type':'text/html; charset=utf-8','cache-control':'no-store'}})
}
export default {fetch:render}
function localMedia(src){
 const u=new URL(src)
 return u.hostname.endsWith('cnfanshp.com')?u.pathname:'/variant-image?url='+encodeURIComponent(src)
}
async function mediaResponse(u){
 const variant=u.pathname==='/variant-image'
 let sources=['https://www.cnfanshp.com'+u.pathname,'https://cnfanshp.com'+u.pathname]
 if(variant){
  try{
   const url=new URL(u.searchParams.get('url'))
   if(url.protocol!=='https:'||url.username||url.password||url.port||!/^([a-z0-9-]+\.)+geilicdn\.com$/i.test(url.hostname))throw Error()
   sources=[url.href,url.origin+url.pathname]
  }catch{return new Response(null,{status:400})}
 }else if(!/\.(jpg|jpeg|png|webp|gif|avif)$/i.test(u.pathname))return new Response(null,{status:404})
 for(const src of new Set(sources)){
  try{
   const r=await fetch(src,{redirect:'manual',headers:{Referer:variant?'https://weidian.com/':'https://www.cnfanshp.com/'},signal:AbortSignal.timeout(6500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':3600,'400-599':0}}})
   const type=r.headers.get('content-type')||''
   if(r.ok&&/^image\/(jpeg|png|webp|gif|avif)/i.test(type))return new Response(r.body,{headers:{'Content-Type':type,'Cache-Control':'public,max-age=3600','X-Content-Type-Options':'nosniff'}})
  }catch{}
 }
 return new Response(null,{status:404})
}

function switchView(){
 const results=document.querySelector('.results')
 const buttons=results.querySelectorAll('[data-layout]')
 function set(v){
  results.classList.toggle('rows',v==='rows')
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.layout===v))
 }
 for(const b of buttons)b.onclick=()=>{set(b.dataset.layout);try{localStorage.hipoLayout=b.dataset.layout}catch{}}
 try{if(localStorage.hipoLayout==='rows')set('rows')}catch{}
}
