import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://www.lovegobuy.com/'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'

async function render(request){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 const early=prepare(url);if(early)return early
 if(!Object.hasOwn(languages,parts[0]))parts.unshift('en')
 if(url.pathname==='/brand/logo.png'||url.pathname==='/favicon.ico'){
   const logo=url.pathname.endsWith('png')
   return new Response(Uint8Array.from(atob(brandAssets[logo?'logo.png':'favicon.ico']),v=>v.charCodeAt(0)),{headers:{'content-type':logo?'image/png':'image/x-icon','cache-control':'public,max-age=86400'}})
 }
 if(/^\/(?:uploads|media)\//.test(url.pathname)||url.pathname==='/variant-image')return serveImage(url)
 if(url.pathname==='/read-section')return translateSection(url)
 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 const primary=url.origin
 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 const route=parts[1]||'home',base=langHome(lang), q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 const path=(v={})=>{let p=new URLSearchParams();for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  const next=new URLSearchParams(url.search)
  if(q)next.set('q',localName(sourceQuery(q,lang),k))
  const suffix=next.toString()
  return langHome(k)+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const currencySelect=id=>'<select class="language currency" data-currency id="'+id+'" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>'
 const image=(src,name,lazy=true)=>src?'<img '+(src.includes('.geilicdn.com/')?'data-backup="/variant-image?url='+encodeURIComponent(src)+'" onerror="this.onerror=null;this.src=this.dataset.backup" ':'')+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(t.placeholder)+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 const {articles,titles,faq,articleList}=editorial(lang,base,t,route)
 let title=t.hero,body,status=200
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(['product','articles'].includes(route)?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}
 else if(route==='articles'){
    const p=library.posts.findIndex(p=>p.slug===parts[2])
    if(!parts[2]){title=articles;body=articleList(true)}
    else if(p<0){status=404;title='404';body='<h1>404</h1>'}
    else{title=titles[p];body=articlePage(lang,base,p,t,primary)}
 }
 else if(route==='product'&&/^\d{1,8}$/.test(parts[2])){
 const d=await detail(parts[2]);if(!d)throw Error('missing')
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=labels.get(d.name)
 body=productView(d,{t,lang,currencySelect,image,escape,localName:()=>title,optionLabel:n=>optionLabels.get(n)||localOption(n,lang),link,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})
 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})
 }else if(['home','spreadsheet','categories','faq'].includes(route)){
 if(route==='faq'){title=t.faq;body=faq}else{
 const d=await catalog({page,cat,count:route!=='home',q:sourceQuery(q,lang)}),items=d.items,labels=await pageNames(items.map(p=>p.name),lang),name=p=>labels.get(p.name)
 const categoryLabels=await pageNames(d.categories.map(c=>c.name),lang)
 const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(categoryLabels.get(c.name)||localName(c.name,lang))+'</a>').join('')+'</div>'
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" data-no="'+p.id+'" href="'+idlink(p.id)+'"><div class="photo"><span class="open">↗</span>'+image(p.image,name(p))+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 const controls='<div class="modes"><button type="button" data-view="grid" aria-label="'+escape(t.gallery)+'" aria-pressed="true"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M1 1H9V9H1ZM11 1H19V9H11ZM1 11H9V19H1ZM11 11H19V19H11Z"/></svg></button><button type="button" data-view="rows" aria-label="'+escape(t.sheet)+'" aria-pressed="false"><svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="2.2"><path d="M1 3H19M1 10H19M1 17H19"/></svg></button></div>'
 const aside='<aside class="rail"><h2>'+escape(t.categories)+'</h2>'+chips+'</aside>'
 const grid=(list,h,foot='')=>'<div class="shelf">'+aside+'<section class="rack"><div class="racktop"><h2>'+escape(h)+'</h2>'+controls+'</div>'+(list.length?cards(list):'<p class="notice">'+t.empty+'</p>')+foot+'</section></div>'
 if(route==='home'){
 const chosen=[items[9],items[7],items[11],items[5],items[3],items[4],...items].filter((p,i,a)=>p?.image && !p.image.endsWith('.gif') && a.indexOf(p)===i).slice(0,6)
 const frames=chosen.map((p,i)=>'<a class="frame" data-pos="'+i+'" href="'+idlink(p.id)+'" aria-label="'+escape(name(p))+'">'+image(p.image,name(p),i>2)+'<span class="tag"><b>'+escape(name(p))+'</b>'+priceTag(p.price,lang)+'<i>↗</i></span></a>').join('')
 const flip=chosen.length>1?'<div class="flip"><button aria-label="'+escape(t.prev)+'" data-step="-1">←</button><output aria-live="polite">01 / 0'+chosen.length+'</output><button aria-label="'+escape(t.next)+'" data-step="1">→</button></div>':''
 const heading=escape(t.hero).replace('LoveGoBuy','<strong>LoveGoBuy</strong>')
 const mark='<svg viewBox="0 0 48 48" aria-hidden="true">'+Array.from({length:8},(_,i)=>'<path stroke="currentColor" stroke-width="5" transform="rotate('+i*22.5+' 24 24)" d="M24 1V47"/>').join('')+'</svg>'
 const more='<a class="more" href="'+link()+'">'+escape(t.browse)+'<span>↗</span></a>'
 body='<section class="cover"><div class="lead"><div class="kicker">'+mark+'<span>'+escape(t.latest)+'</span></div><h1>'+heading+'<em>.</em></h1><p>'+escape(t.intro)+'</p>'+search+'<a class="entry" href="'+link()+'">'+escape(t.browse)+' <span>↗</span></a></div><div class="spread">'+frames+flip+'</div></section>'+grid(items.filter(p=>!chosen.slice(0,3).includes(p)).slice(0,8),t.latest,more)+articleList(false)+faq
 }else{
 title=route==='categories'?t.categories:t.sheet
 const pager='<div class="pager" id="pages">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+'</div>'

 const active=d.categories.find(c=>String(c.id)===cat)
 const current=q||(active?categoryLabels.get(active.name):t.all)
 body='<div class="directory"><div><h1>'+escape(title)+'</h1><p>'+escape(t.all)+' · '+new Intl.NumberFormat(lang).format(d.total)+' &nbsp; <a href="#pages">'+t.page+' '+page+' / '+d.pages+' ↓</a></p></div>'+search+'</div>'+grid(items,current,pager)
 }}
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 const html='<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><link rel="icon" type="image/x-icon" href="/favicon.ico"><meta name="viewport" content="width=device-width,initial-scale=1">'+(status===200?'<link rel="canonical" href="'+escape(primary+url.pathname+(route==='spreadsheet'?url.search:''))+'">':'<meta name="robots" content="noindex">')+Object.keys(languages).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(primary+localizedPath(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(primary+localizedPath('en'))+'"><title>'+escape(title)+' | LoveGoBuy</title><style>'+css+'</style><header><div class="wrap"><a class="brand" href="'+base+'"><img src="/brand/logo.png" width="162" height="30" alt="LoveGoBuy"></a><nav><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'faq/">'+t.faq+'</a><a href="'+base+'articles/">'+articles+'</a></nav><div class="actions">'+langNav+''+currencySelect('currency')+'<a class="btn" href="'+register+'">'+t.register+' ↗</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();('+translateReadingSource+')();('+bindIssueSource+')();</script></html>'
 const analytics=trackingId?'<script async src="https://www.googletagmanager.com/gtag/js?id='+trackingId+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+trackingId+'");</script>':''
 const documentPage=html.replace('<meta charset="utf-8">','<head><meta charset="utf-8">'+metadata+'<meta name="description" content="'+escape((title===t.hero?'':title+' — ')+t.intro)+'">'+analytics).replace('</style><header>','</style></head><body><header>').replace('</html>','</body></html>')
 return new Response(documentPage,{status,headers:{...(status===200&&!q?{}:{'x-robots-tag':'noindex, follow'}),'content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}

