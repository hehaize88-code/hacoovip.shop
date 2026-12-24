import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://www.superbuy.com/en/page/register/'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'

const artwork='https://cdn.superbuy.com/starit-superbuy/dist/img/homepage-v2/brand/'
const mark=artwork+'dino-mark.png'
const wordmark=artwork+'logo-artwork.svg'
const badge='https://img1.superbuy.com/images/asset/2026/12/09/c5e3b4ac069a43538f0a6ea23ced9a28.png'
function headerLogo(base){
 const holiday=Date.now()<Date.UTC(2027,0,2)
 return '<a class="brand" href="'+base+'" aria-label="Superbuy"><img class="sb-mark" src="'+mark+'" alt="" width="37" height="56" fetchpriority="high" referrerpolicy="no-referrer" onerror="this.onerror=()=>this.remove();this.src=&quot;/brand/dino-mark.png&quot;"><span class="sb-word"><img src="'+wordmark+'" width="160" height="32" alt="Superbuy" fetchpriority="high" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=&quot;/brand/logo-artwork.svg&quot;">'+(holiday?'<img class="sb-badge" src="'+badge+'" width="29" height="20" alt="" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'</span></a>'
}
async function render(request){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 const primary='https://superbuysheetbox.com'
 if(url.origin!==primary||url.pathname==='/en/'||url.pathname==='/en')return Response.redirect(primary+(/^\/en\/?$/.test(url.pathname)?'/':url.pathname)+url.search,308)
 const discovery=discover(url.pathname,primary)
 if(discovery)return discovery
 if(!parts.length)parts.push('en')
 if(['/brand/logo.png','/brand/dino-mark.png','/brand/logo-artwork.svg','/favicon.ico'].includes(url.pathname)){
  const name=url.pathname==='/favicon.ico'?'favicon.svg':'logo.svg'
  const headers={'cache-control':'public,max-age=86400','content-type':'image/svg+xml'}
  try{
   let asset=url.pathname.endsWith('dino-mark.png')?mark:wordmark
   if(name==='favicon.svg'){
    asset='https://www.superbuy.com/favicon.ico'
    const home=await fetch('https://www.superbuy.com/en/page/homepage/',{cf:{cacheEverything:true,cacheTtl:86400},signal:AbortSignal.timeout(2500)})
    const tag=(await home.text()).match(/<link\b[^>]*rel=["'](?:shortcut )?icon["'][^>]*>/i)?.[0]
    const path=tag?.match(/href=["']([^"']+)["']/i)?.[1]
    if(path){const u=new URL(path,home.url);if(u.protocol==='https:'&&u.hostname.endsWith('.superbuy.com'))asset=u.href}
   }
   const file=await fetch(asset,{cf:{cacheEverything:true,cacheTtl:86400},signal:AbortSignal.timeout(3500)})
   if(file.ok&&file.headers.get('content-type')?.startsWith('image/'))return new Response(file.body,{headers:{...headers,'content-type':file.headers.get('content-type')}})
  }catch{}
  if(url.pathname.endsWith('dino-mark.png'))return new Response(null,{status:404})
  return new Response(Uint8Array.from(atob(brandAssets[name]),c=>c.charCodeAt(0)),{headers})
 }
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
  if(k==='en'&&parts.length===1)return '/'+(suffix?'?'+suffix:'')
  return '/'+k+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const currencySelect=id=>'<select class="language currency" data-currency id="'+id+'" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(t.placeholder)+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 const faq='<section class="faq" id="faq"><h2>'+t.faq+'</h2>'+[1,2,3].map(i=>'<details><summary>'+t['q'+i]+'</summary><p>'+t['a'+i]+'</p></details>').join('')+'</section>'
 let title=t.hero,body,status=200
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(route==='product'?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}
 else if(route==='product'&&/^\d{1,8}$/.test(parts[2])){
 const d=await detail(parts[2]);if(!d)throw Error('missing')
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=labels.get(d.name)||localName(d.name,lang)
 body=productView(d,{t,lang,currencySelect,image,escape,localName:()=>title,optionLabel:n=>optionLabels.get(n)||localOption(n,lang),link,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})
 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})
 }else if(['home','spreadsheet','categories','faq'].includes(route)){
 if(route==='faq'){title=t.faq;body=faq}else{
 const d=await catalog({page,cat,count:true,q:sourceQuery(q,lang)}),items=d.items,labels=await pageNames(items.map(p=>p.name),lang),name=p=>labels.get(p.name)
 const categoryLabels=await pageNames(d.categories.map(c=>c.name),lang)
 const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(categoryLabels.get(c.name)||localName(c.name,lang))+'</a>').join('')+'</div>'
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+image(p.image,name(p))+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 const chosen=[],seen=new Set;for(const p of items){const key=p.name.toLowerCase().replace(/[\d\s-]+$/g,'');if(p.image&&!seen.has(key)){chosen.push(p);seen.add(key)}if(chosen.length===3)break}for(const p of items){if(chosen.length>=3)break;if(p.image&&!chosen.includes(p))chosen.push(p)}
 const featured=chosen.map(p=>'<a href="'+idlink(p.id)+'">'+image(p.image,name(p),false)+'<h3>'+escape(name(p))+'</h3>'+priceTag(p.price,lang)+'</a>').join('')
 body='<section class="hero"><div class="herotext"><h1>'+escape(t.hero).replace('Superbuy','<span>Superbuy</span>')+'</h1><p>'+escape(t.intro)+'</p>'+search+'<a class="explore" href="'+link()+'">'+escape(t.browse)+' · '+d.total+' ↗</a></div><div class="featured"><div class="sectionhead"><h2>'+escape(t.latest)+'</h2><a href="'+link()+'">'+escape(t.all)+'</a></div><div class="finds">'+featured+'</div></div></section>'+chips+'<section><div class="sectionhead"><h2>'+escape(t.sheet)+' <small class="total">'+new Intl.NumberFormat(lang).format(d.total)+'</small></h2><a href="'+link()+'">'+escape(t.browse)+'</a></div>'+cards(items.filter(p=>!chosen.includes(p)).slice(0,8))+'</section>'+faq

 }else{
 title=route==='categories'?t.categories:t.sheet
 const pager='<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+'</div>'
 body='<section class="listing"><h1>'+title+'</h1><p>'+escape(t.all)+' · '+new Intl.NumberFormat(lang).format(d.total)+'</p>'+pager+search+(route==='categories'?chips:'<details class="catmenu"><summary>'+t.categories+'</summary>'+chips+'</details>')+(items.length?cards(items):'<p class="notice">'+t.empty+'</p>')+pager+'</section>'
 }}
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8">'+headTags+'<link rel="icon" href="/favicon.ico?v=2"><meta name="viewport" content="width=device-width,initial-scale=1">'+(status===200?'<link rel="canonical" href="'+escape(primary+url.pathname+(route==='spreadsheet'||route==='categories'?url.search:''))+'">':'<meta name="robots" content="noindex">')+Object.keys(languages).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(primary+localizedPath(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(primary+localizedPath('en'))+'"><title>'+escape(title)+' | Superbuy</title><style>'+css+'</style></head><body><header><div class="wrap">'+headerLogo(lang==='en'?'/':base)+'<nav><a href="'+(lang==='en'?'/':base)+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'faq/">'+t.faq+'</a></nav><div class="actions">'+langNav+''+currencySelect('currency')+'<a class="btn" href="'+register+'">'+t.register+'</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();</script></body></html>'
 return new Response(html,{status,headers:{'x-robots-tag':status===200&&!q?'index, follow, max-image-preview:large':'noindex, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}

