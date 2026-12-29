import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')

const register='https://usfans.com/register'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'
function bindLanguagePicker(){
 const reel=document.querySelector('.reel')
 if(reel){
  const photos=[...reel.querySelectorAll('.cover-product')]
  let position=0,start=null
  const show=step=>{
    position=(position+step+photos.length)%photos.length
    photos.forEach((a,i)=>a.hidden=i!==position)
    reel.querySelector('output').textContent=String(position+1).padStart(2,'0')+' / '+String(photos.length).padStart(2,'0')
  }
  for(const b of reel.querySelectorAll('button'))b.onclick=()=>show(Number(b.value))
  reel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(e.key==='ArrowRight'?1:-1)}})
  reel.addEventListener('touchstart',e=>{start=e.touches[0].clientX},{passive:true})
  reel.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-start;if(start!=null&&Math.abs(dx)>48)show(dx<0?1:-1);start=null})
 }
 const current=document.querySelector('.rail a[aria-current]')
 if(current&&current.parentElement.scrollWidth>current.parentElement.clientWidth)current.parentElement.scrollLeft=current.offsetLeft-current.parentElement.offsetLeft-10
 const picker=document.querySelector('.locale-picker')
 const summary=picker.querySelector('summary')
 document.addEventListener('pointerdown',event=>{if(picker.open&&!picker.contains(event.target))picker.open=false})
 picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;summary.focus()}})
}
async function render(request){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 const primary='https://usfansxls.com',host=primary,headTags=productionTags
 if(url.pathname==="/googledec2538cb510c9a8.html")return new Response("google-site-verification: googledec2538cb510c9a8.html",{headers:{"content-type":"text/html; charset=utf-8"}})
 if(url.origin!==primary||url.pathname==='/en/')return Response.redirect(primary+(url.pathname==='/en/'?'/':url.pathname)+url.search,308)
 if(url.pathname==='/BingSiteAuth.xml/'&&bingVerification)return Response.redirect(primary+'/BingSiteAuth.xml',308)
 if(url.pathname==='/BingSiteAuth.xml'&&bingVerification)return new Response('<?xml version="1.0"?><users><user>'+bingVerification+'</user></users>',{headers:{'content-type':'application/xml'}})
 if(url.pathname==='/latest-prices.json'){
 try{
 const html=await read('/AllProducts/')
 const prices=Object.fromEntries(parseCards(html).filter(i=>i.price&&Number(i.price)>0).map(i=>[i.id,i.price]))
 return Response.json(prices,{headers:{'cache-control':'public,max-age=120'}})
 }catch{return Response.json({},{status:503})}}
 if(url.pathname==='/item-prices.json'){
 const ids=[...new Set((url.searchParams.get('ids')||'').split(','))].filter(x=>/^\d+$/.test(x)&&Object.hasOwn(imageNames,x)).slice(0,5)
 const results=await Promise.all(ids.map(async id=>{try{const d=await detail(id);if(d&&+d.price>0)return [id,d.price]}catch{}return null}))
 return Response.json(Object.fromEntries(results.filter(Boolean)),{headers:{'cache-control':'public,max-age=300'}})}
 const special=specialRoute(url)
 if(special)return special
 if(url.origin!==primary)return Response.redirect(primary+url.pathname+url.search,308)
 if(url.pathname==='/catalog-check')return new Response('Not found',{status:404})
  if(Object.hasOwn(languages,parts[0])&&!url.pathname.endsWith('/'))return Response.redirect(host+url.pathname+'/'+url.search,308)
 if(url.pathname.startsWith("/uploads/"))return mediaResponse(url)

 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 if(['/favicon.ico','/favicon.jpg','/favicon.png'].includes(url.pathname))return new Response(Uint8Array.from(atob(favicon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png'}})
 if(url.pathname==='/brand/logo.webp' && brandLogo)return new Response(Uint8Array.from(atob(brandLogo),v=>v.charCodeAt(0)),{headers:{'content-type':'image/webp','cache-control':'public,max-age=86400'}})
 if(url.pathname==='/')parts.push('en')
 

 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 const route=parts[1]||'home',base='/'+lang+'/', q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 const path=(v={})=>{let p=new URLSearchParams();for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  const next=new URLSearchParams(url.search)
  if(q)next.set('q',localName(sourceQuery(q,lang),k))
  const suffix=next.toString()
  if(k==='en'&&route==='home')return '/'
  return '/'+k+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const currencySelect=id=>'<select class="currency language" id="'+id+'" aria-label="'+escape(t.currency)+'">'+currencies.map(k=>'<option>'+k+'</option>').join('')+'</select>'
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(localMedia(src))+'" data-backup="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(lang==='en'?'Search items, brands, categories...':t.placeholder)+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 const section=sections(lang,base,t),faq=section.faq(),articleLabel=escape(section.a[0])
 let extraSchema,summary
 let title=t.hero,body,status=200
 try{
 if(route==='home'&&lang==='en'){title='USFans Spreadsheet 2027 | Finds, QC Photos & Links';summary='Explore USFans finds by photo, item number or category. Compare prices, review QC photos and plan shipping.'}
 if(route==='spreadsheet'&&q){
  const sku=itemNumber(q)
  const id=sku&&pendingSellers[sku]?.[0]
  if(id)return Response.redirect(host+idlink(id),302)
  if(/^\d{1,8}$/.test(q)&&Object.hasOwn(imageNames,q))return Response.redirect(host+idlink(q),302)
  if(sku)return Response.redirect(host+base+'converter/?q='+sku,302)
 }
 if(!Object.hasOwn(languages,parts[0])||parts.length>(['product','articles'].includes(route)?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}
 else if(['qc','shipping','guides','converter','compare','brands','saved','returns','tracking'].includes(route)){
 const result=await toolPage({route,base,t,lang,section,search,q,link});title=result.title;body=result.body
 }
 else if(route==='articles'){
  const i=slugs.indexOf(parts[2])
  if(!parts[2]){title=section.a[0]+' · USFans';body=section.list.replaceAll('h2>','h1>');summary=section.a.slice(1,4).join(' · ')}
  else if(i<0){status=404;body='<h1>404</h1>'}
  else{const article=await articlePage(i,lang,base,t,section);body=article.body;title=article.title;summary=article.description;extraSchema=article.schema}
 }
 else if(route==='product'&&/^\d+$/.test(parts[2])){
 const d=await (url.searchParams.has('fresh')?detail:getOne)(parts[2]);if(!d)throw Error('missing')
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=labels.get(d.name)||localName(d.name,lang)
 extraSchema={'@context':'https://schema.org','@type':'Product',name:title,image:d.images,sku:d.marketplaceId||d.id,...(d.buy&&d.price&&isFinite(+d.price)?{offers:{'@type':'Offer',priceCurrency:'CNY',price:d.price,url:d.buy}}:{})}
 body=(!d.price?'<div id="refreshX" hidden></div>':'')+productView(d,{t,lang,currencySelect,image,escape,localName:()=>title,optionLabel:n=>cleanOption(optionLabels.get(n)||localOption(n,lang),lang),link,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})
 body+='<div class="xbox"><a class="xbtn" href="'+base+'image-search/?similar='+encodeURIComponent(d.image)+'">'+escape(t.imgSearch)+'</a> <button class="xbtn" data-save="'+d.id+'">♡ '+ui(lang)[0]+'</button></div>'+relatedItems(d,base,t,lang)
 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})
 }else if(['home','spreadsheet','categories','faq'].includes(route)){
 if(route==='faq'){title=t.faq;body=faq.replaceAll('h2>','h1>')}else{
 const d=await (url.searchParams.has("fresh")?catalog:getList)({page,cat,count:route!=='home',q:sourceQuery(q,lang)}),items=d.items.map(p=>({...p,name:imageNames[p.id]?.startsWith(p.name)?imageNames[p.id]:p.name})),labels=await pageNames(items.map(p=>p.name),lang),name=p=>labels.get(p.name)||localName(p.name,lang)
 const categoryLabels=await pageNames(d.categories.map(c=>c.name),lang)
 if(page>d.pages&&route==='spreadsheet')status=404
 const groups=d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase()))
 const glyph=path=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
 const shapes=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M3 8l2-3 5 5 5 3 5 1q2 1 2 4v1H2l1-11Zm0 8h18M9 12l2-2m1 4 2-2','M8 7q0-6 4-6t4 6l4 2 2 10-4 1-2-8v10H8V12l-2 8-4-1L4 9zM8 7l4 3 4-3m-6 10h4','M8 3q4 6 8 0l6 3-2 6-3-1v10H7V11l-3 1-2-6z','M9 3h6l5 4 2 13h-4l-2-9v10H8V11l-2 9H2L4 7zM9 3l3 5 3-5m-3 5v13','M6 3h12l2 18h-6l-2-12-2 12H4zM6 6h12','M3 14q0-10 9-10t9 10H3zm0 0q2 8 14 2l4-2M12 4q4 4 3 10','M5 8h14l2 13H3zM9 10V6a3 3 0 0 1 6 0v4','M6 3h12l2 16-7 1-1-9-1 9-7-1zM6 6h12','M3 14v-3a9 9 0 0 1 18 0v3M3 12h4v8H4l-1-2zm18 0h-4v8h3l1-2z','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10','M8 3q4 6 8 0h3v5l2 3v10H3V11l2-3V3zM10 12h4l-3 6']
 const menu=[{id:'',name:t.all},...groups].map((c,i)=>'<a '+(cat===c.id?'aria-current="page"':'')+' href="'+link({cat:c.id})+'">'+glyph(shapes[i]||shapes[0])+'<span>'+escape(i?categoryLabels.get(c.name)||c.name:t.all)+'</span></a>').join('')
 const heading=route==='home'?t.latest:q||categoryLabels.get(groups.find(c=>c.id===cat)?.name)||(route==='categories'?t.categories:t.all)
 if(route!=='home')title=heading+' · '+t.sheet
 const selection=['6059','6051','6049','6055'].map(id=>items.find(p=>p.id===id&&p.image)).filter(Boolean)
 for(const p of items)if(selection.length<4&&p.image&&!selection.includes(p))selection.push(p)
 const cards=(route==='home'?items.filter(p=>!selection.includes(p)).slice(0,10):items).map((p,i)=>'<article class="entry"><a class="card" href="'+idlink(p.id)+'"><div class="photo">'+(p.image?image(p.image,name(p),i>=4):'<span class="no-image">'+escape(name(p))+'</span>')+'</div><h3>'+escape(name(p))+'</h3><span class="cost">'+priceTag(p.price,lang)+'</span></a>'+(p.image?'<a class="lens" title="'+escape(t.imgSearch)+'" aria-label="'+escape(t.imgSearch+' · '+name(p))+'" href="'+base+'image-search/?similar='+encodeURIComponent(localMedia(p.image))+'">'+glyph('M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0')+'</a>':'')+'</article>').join('')
 const layout='<div class="layouts">'+['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M3 4h5v5H3zM3 15h5v5H3zM12 6h9M12 17h9'].map((path,i)=>'<button type="button" aria-label="'+escape(i?t.sheet:t.gallery)+'" aria-pressed="'+(!i)+'" onclick="this.parentElement.parentElement.parentElement.classList.toggle(&quot;rows&quot;,'+!!i+');for(const b of this.parentElement.children)b.setAttribute(&quot;aria-pressed&quot;,b===this)">'+glyph(path)+'</button>').join('')+'</div>'
 const reel=selection.length?'<div class="reel" aria-label="'+escape(t.gallery)+'">'+selection.map((p,i)=>'<a class="cover-product" '+(i?'hidden':'')+' href="'+idlink(p.id)+'">'+image(p.image,name(p),i>0)+'<span class="caption"><strong>'+escape(name(p))+'</strong><span>'+priceTag(p.price,lang)+'</span></span></a>').join('')+(selection.length>1?'<div class="switch"><output aria-live="polite">01 / 0'+selection.length+'</output><button value="-1" aria-label="'+escape(t.prev)+'">'+glyph('M15 5l-7 7 7 7')+'</button><button value="1" aria-label="'+escape(t.next)+'">'+glyph('M9 5l7 7-7 7')+'</button></div>':'')+'</div>':''
 const star='<svg class="sun" aria-hidden="true" viewBox="0 0 100 100">'+Array.from({length:6},(_,i)=>'<path transform="rotate('+i*30+' 50 50)" d="M50 0V100" stroke="currentColor" stroke-width="9"/>').join('')+'</svg>'
 const headline=lang==='en'?'<strong>USFans'+star+'</strong> <em>Spreadsheet</em>':escape(t.hero).replace('USFans','<strong>USFans'+star+'</strong>')
 const splash=route==='home'?hero({selection,t,lang,search,image,idlink,link,base}):'<div class="directory"><strong>'+escape(route==='categories'?t.categories:t.sheet)+'</strong>'+search+'</div>'
 const bottom=route==='home'?'<a class="more" href="'+link()+'">'+t.browse+'</a>':''+'<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+'</div>'
 body=(d.stale?'<div id="refreshX" hidden></div>':'')+splash+'<div class="catalog"><aside><a class="side-title" href="'+base+'categories/">'+t.categories+'</a><div class="rail">'+menu+'</div></aside><section class="feed"><div class="feedhead"><div><div class="kicker">'+escape(t.hero)+'</div><'+(route==='home'?'h2':'h1')+'>'+escape(heading)+'</'+(route==='home'?'h2':'h1')+'></div>'+(route==='home'?'<a class="see" href="'+link()+'">'+t.all+'</a>':'<b title="'+escape(t.all)+'">'+new Intl.NumberFormat(lang).format(d.total)+'</b>')+layout+'</div>'+(items.length?'<div class="cards">'+cards+'</div>':'<p class="notice">'+t.empty+'</p>')+bottom+'</section></div>'+(route==='home'?homeTools(items,base,t,lang,section,image,idlink)+'<div class="journal">'+section.list+section.faq(5)+'</div>':'')

 }
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 const canonical=new URL(url.pathname,primary)
 if(route==='home'&&lang==='en')canonical.pathname='/';if(route==='spreadsheet'){if(cat)canonical.searchParams.set('cat',cat);if(page>1)canonical.searchParams.set('page',page)}
 const description=summary|| (route==='product'?title+' · '+t.intro:route==='faq'?t.q1+' '+t.a1:route==='image-search'?t.imageHint:t.hero+' · '+t.intro)
 const schema=extraSchema|| (route==='faq'?{'@context':'https://schema.org','@type':'FAQPage',mainEntity:section.qa.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))}:route==='home'?{'@context':'https://schema.org','@type':'WebSite',name:'USFans Spreadsheet',url:host+'/',inLanguage:lang,potentialAction:{'@type':'SearchAction',target:host+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}:null)
 const ux=ui(lang)
 const trail=route==='home'?'':'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.home,item:host+base},{'@type':'ListItem',position:2,name:title,item:canonical.href}]}).replaceAll('<','\\u003c')+'</script>'
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8">'+headTags+trail+'<meta name="description" content="'+escape(description.slice(0,180))+'">'+(schema?'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>':'')+'<script>document.addEventListener("error",e=>{let a=e.target;if(a.tagName==="IMG"&&a.dataset.backup){let url=a.dataset.backup;delete a.dataset.backup;a.src=url}},true)</script>'+'<link rel="icon"  type="image/png" href="/favicon.png"><meta name="viewport" content="width=device-width,initial-scale=1">'+(status===200?'<link rel="canonical" href="'+escape(canonical.href)+'">':'<meta name="robots" content="noindex">')+Object.keys(languages).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(primary+localizedPath(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(primary+localizedPath('en'))+'"><title>'+escape(title)+' | USFans</title><style>'+css+'</style></head><body class="page-'+route.replace(/[^a-z-]/g,"")+'"><header><div class="wrap"><a class="brand" href="'+base+'">'+(brandLogo?'<img src="/brand/logo.webp" alt="USFans">':'USFans')+'</a><nav><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'qc/">QC</a><a href="'+base+'shipping/">'+ux[1]+'</a><a href="'+base+'guides/">'+ux[2]+'</a><a href="'+base+'articles/">'+articleLabel+'</a><a href="'+base+'faq/">'+t.faq+'</a></nav><div class="actions">' +'<button class="xfind" aria-label="'+escape(t.search)+'">'+icon+'</button><a href="'+base+'saved/" title="'+ux[0]+'" class="xsaved">♡</a>' +langNav+currencySelect('currency')+'<a class="btn" href="'+register+'">'+t.register+'</a></div></div></header><main class="wrap">'+body+'</main>'+overlay(t,base,lang,icon)+'<script>('+toolsClient.toString()+')()</script><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'articles/">'+articleLabel+'</a><a href="'+base+'faq/">'+t.faq+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePicker.toString()+')();('+moneyScript.toString()+')()</script></body></html>'
 return new Response(html.replaceAll('href="/en/"','href="/"'),{status,headers:{'x-robots-tag':status!==200||q||url.searchParams.has('similar')||url.searchParams.has('fresh')||['saved','tracking','converter','compare'].includes(route)?'noindex, follow':'index, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}
function localMedia(src){
 const u=new URL(src)
 return u.hostname.endsWith('cnfanshp.com')?u.pathname:'/variant-image?url='+encodeURIComponent(src)
}
async function mediaResponse(u){
 const variant=u.pathname==='/variant-image'
 let sources=['https://www.cnfanshp.com'+u.pathname,'https://cnfanshp.com'+u.pathname]
 if(variant)return new Response(null,{status:404});else if(!/\.(jpg|jpeg|png|webp|gif|avif)$/i.test(u.pathname))return new Response(null,{status:404})
 for(const src of new Set(sources)){
  try{
   const r=await fetch(src,{redirect:'manual',headers:{Referer:variant?'https://weidian.com/':'https://www.cnfanshp.com/'},signal:AbortSignal.timeout(3500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':3600,'400-599':0}}})
   const type=r.headers.get('content-type')||''
   if(r.ok&&/^image\/(jpeg|png|webp|gif|avif)/i.test(type))return new Response(r.body,{headers:{'Content-Type':type,'Cache-Control':'public,max-age=3600','X-Content-Type-Options':'nosniff'}})
  }catch{}
 }
 return new Response(null,{status:404})
}
