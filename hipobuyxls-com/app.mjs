import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://hipobuy.com/register'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'

async function render(request,env,ctx){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 if(url.pathname==='/brand/logo.png'||url.pathname==='/favicon.ico'){
  const logo=url.pathname==='/brand/logo.png', name=logo?'logo.png':'favicon.ico'
  const headers={'cache-control':'public,max-age=86400','content-type':'image/png'}
  return new Response(Uint8Array.from(atob(brandAssets[name]),c=>c.charCodeAt(0)),{headers})
 }
 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 const primary=url.origin
 if(url.pathname==='/')return Response.redirect(primary+'/en/'+url.search,308)
 if(url.pathname==='/robots.txt')return new Response('User-agent: *\nDisallow: /\nSitemap: '+primary+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})
 const xml=(tag,rows)=>new Response('<?xml version="1.0" encoding="UTF-8"?><'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+rows+'</'+tag+'>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=3600'}})
 if(url.pathname==='/sitemap.xml')return xml('sitemapindex',Object.keys(languages).map(k=>'<sitemap><loc>'+primary+'/sitemap-'+k+'.xml</loc></sitemap>').join(''))
 const map=url.pathname.match(/^\/sitemap-([a-zA-Z-]+)\.xml$/)
 if(map&&Object.hasOwn(languages,map[1]))return xml('urlset',['','spreadsheet/','categories/','image-search/','faq/','tools/','qc/','shipping/','outfits/','guides/',...sections.map(c=>'spreadsheet/?cat='+c.id),...(await cachedRows()).map(r=>'product/'+r[0]+'/'),...library.map(g=>'guides/'+g.slug+'/')].map(path=>'<url><loc>'+primary+'/'+map[1]+'/'+path+'</loc></url>').join(''))
 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', raw=copy[lang]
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
 const {t,w}=await messages(lang,raw)
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const currencySelect=id=>'<select class="language currency" data-currency id="'+id+'" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" id="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form id="search" class="search" action="'+base+'spreadsheet/"><input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(w[0])+'" value="'+escape(q)+'">'+camera+'<button aria-label="Search">'+icon+'</button></form>'
 const z=lang==='zh-CN',E=escape,pr=x=>priceTag(x,lang),sort=['asc','desc','popular'].includes(url.searchParams.get('sort'))?url.searchParams.get('sort'):'new'
 const cacheNote='<small class="cacheNote">'+(lang==='zh-CN'?'源站缓存 · 请在 HipoBuy 核对实时价格':'Cached catalogue · Check current prices on HipoBuy')+'</small>'
 const info=async id=>{const p=await detail(id,false,ctx);if(!p)return null;return {id:p.id,name:(await pageNames([p.name],lang)).get(p.name),image:p.image,buy:p.buy,price:p.price,wid:p.marketplaceId,qc:p.media.qc}}
 const json=data=>Response.json(data,{headers:{'cache-control':'public,max-age=180'}})
 const labels=async items=>{const names=await pageNames(items.map(p=>p.name),lang);return items.map(p=>({...p,name:names.get(p.name)||p.name}))}
 let results=[],body='',title=t.hero,status=200,schemas=[],pid='',g=library.find(g=>g.slug===parts[2])
 const tag=txt=>'<span class="tag">'+E(txt)+'</span>'
 const heart=id=>'<button class="heart" aria-label="'+E(t.save)+'" data-save="'+id+'">'+glyph('heart')+'</button>'
 const row=p=>'<article class="item" data-id="'+p.id+'" data-price="'+E(p.price)+'"><a href="'+idlink(p.id)+'" class="photo">'+image(p.image,p.name)+'</a>'+heart(p.id)+'<a class="similar" aria-label="'+E(t.imgSearch)+'" href="'+base+'image-search/?url='+encodeURIComponent(p.image)+'">'+glyph('focus')+'</a><div class="caption"><a class="itemname" href="'+idlink(p.id)+'">'+E(p.name)+'</a><b>'+pr(p.price)+'</b></div><div class="actions2"><a class="check" href="'+idlink(p.id)+'#qc">QC <span></span></a><a class="shop" href="'+idlink(p.id)+'">'+(z?'购买':'HipoBuy')+' ↗</a></div></article>'
 const cards=items=>'<div class="cards products">'+items.map(row).join('')+'</div>'
 const section=(h,href,content)=>'<section class="group"><div class="sectionhead"><h2>'+E(h)+'</h2>'+(href?'<a href="'+href+'">'+t.viewAll+' →</a>':'')+'</div>'+content+'</section>'
 const faq='<section class="faq" id="faq"><h2>'+t.faq+'</h2>'+Array.from({length:20},(_,i)=>'<details><summary>'+E(t['q'+(i+1)])+'</summary><p>'+E(t['a'+(i+1)])+'</p></details>').join('')+'</section>'
 const guides='<div class="stories">'+library.map((a,i)=>'<a href="'+base+'guides/'+a.slug+'/"><small>'+String(i+1).padStart(2,'0')+'</small>'+E(z?a.zh:a.title)+(lang==='en'?'':' · EN')+'<span>↗</span></a>').join('')+'</div>'
 const cats=[['shoes','shoes','shoes'],['shirt','shirts','t-shirts'],['hood','sweats','hoodies-sweaters'],['jacket','jackets','jackets'],['pants','pants','pants-shorts'],['shorts','sets','short-sets'],['watch','acc','accessories'],['headphones','elec','electronics'],['grid','all','']]
 const strip='<div class="strip">'+cats.map(([i,n,c])=>'<a href="'+(c?link({cat:c}):base+'categories/')+'">'+glyph(i)+E(t[n])+'</a>').join('')+'</div>'
 const tools='<div class="utilities">'+[['qc','focus',t.qc],['shipping','box',t.shipping],['tools','link',w[10]],['image-search','camera',t.imgSearch],['guides','book',t.guides],['saved','heart',t.mine]].map(([u,i,h])=>'<a href="'+base+u+'/">'+glyph(i)+E(h)+' ↗</a>').join('')+'</div>'
 const home=route==='home'
 const saved=(z?'收藏夹':t.mine),past=z?'最近浏览':'Recently viewed',budget=z?'平价好物':lang==='en'?'Budget finds':t.asc,outfit=z?'搭配灵感':lang==='en'?'Outfit ideas':t.sets
 const heading=h=>'<div class="heading"><a href="'+base+'">'+t.home+'</a> / '+E(h)+'<h1>'+E(h)+'</h1></div>'
 const input=(key,label,value='',required=false)=>'<label>'+E(label)+'<input type="number" step="any" min="0" name="'+key+'" value="'+value+'" '+(required?'required':'')+'></label>'
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(['product','guides','info'].includes(route)?3:2)||parts[1]==='home')throw Error('missing')
 if(route==='info')return json(await info(parts[2]))
 if(route==='feed'){
 const rows=await labels((await catalog({cat,sort,count:false},ctx)).items.slice(0,5))
 return json(cat?rows:{html:cards(rows)+(rows[0]?.cached?cacheNote:""),rows})
 }
 if(route==='suggest')return json(await labels((await catalog({q:sourceQuery(q,lang),count:false},ctx)).items.slice(0,5)))
 if(route==='product'){
 const d=await detail(parts[2],false,ctx);if(!d)throw Error('missing')
 pid=d.id;title=(await labels([d]))[0].name
 const opts=await pageNames(d.media.styles.map(x=>x.name).filter(Boolean),lang,'option')
 body=(d.cached?cacheNote:"")+productView(d,{t,lang,currencySelect,image,escape,localName:()=>title,optionLabel:n=>opts.get(n)||localOption(n,lang),link,matched:url.searchParams.get('photo'),price:pr}).replace('<div class="pd-price">','<div class="inline">'+heart(pid)+(d.image?'<a href="'+base+'image-search/?url='+encodeURIComponent(d.image)+'">'+t.imgSearch+' ↗</a>':'')+'</div><div class="pd-price">')+tools
 schemas.push({'@type':'Product',name:title,image:d.images,sku:d.marketplaceId||pid,url:url.href,...(d.price&&d.buy?{offers:{'@type':'Offer',price:d.price,priceCurrency:'CNY',url:d.buy}}:{})})
 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})}
 else if(route==='faq'){title=t.faq;body=faq}
 else if(route==='guides'){
 title=t.guides;body=heading(title)+guides
 if(parts[2]){
 if(!g)throw Error('missing')
 title=g.title
 body='<article class="reading" lang="en"><a href="'+base+'guides/">← '+t.guides+'</a><h1>'+E(title)+'</h1><a class="btn" href="'+base+g.link+'">'+E(({shipping:t.shipping,tools:t.tools,qc:t.qc})[g.link.split('/')[0]]||t.sheet)+' ↗</a> <a href="https://hipobuy.com/estimation">HipoBuy estimator ↗</a>'+g.blocks.map(block=>block.startsWith('#')?'<h2>'+E(block.replace(/^#+ /,''))+'</h2>':block.startsWith('|')?'<div class="scroll"><table>'+block.split('\n').filter(x=>!x.includes('---')).map(x=>'<tr>'+x.split('|').slice(1,-1).map(y=>'<td>'+E(y)+'</td>').join('')+'</tr>').join('')+'</table></div>':'<p>'+E(block).replaceAll('**','').replaceAll('\n','<br>')+'</p>').join('')+'</article>'+guides
 schemas.push({'@type':'Article',headline:title,inLanguage:'en'})
 }
 }else if(route==='saved'){
 title=saved;body=heading(title)+'<p>'+E(t.local)+'</p><div id="savedRows"></div><div class="inline"><button class="btn" id="csv">'+t.export+' CSV</button><b id="sum"></b></div>'+section(past,'','<div id="historyRows"></div>')
 }else if(route==='tools'||route==='shipping'){
 title=route==='tools'?w[10]:t.shipping
 const converter='<section class="box"><h2>'+w[10]+'</h2><form id="converter"><input name="source" placeholder="'+E(t.type)+'" required><button class="btn">'+t.go+'</button><output></output></form><button class="soft" id="compare">'+w[9]+' →</button><button class="soft" data-search>'+w[17]+' →</button></section>'
 const shipping='<section class="box"><h2>'+E(t.cost)+'</h2><p>'+E(t.note)+'</p><form id="freight">'+input('kg',t.weight,'',true)+input('rate',t.rate,'',true)+input('fee',t.base,0)+input('L',z?'长 cm':'Length · cm')+input('W',z?'宽 cm':'Width · cm')+input('H',z?'高 cm':'Height · cm')+input('divisor',z?'线路体积系数':'Route divisor',6000,true)+input('increment',z?'计费进位 kg':'Round up · kg',0.5,true)+'<button class="btn">'+t.go+'</button><output></output></form><a href="https://hipobuy.com/estimation" target="_blank" rel="noopener">HipoBuy ↗</a></section>'
 body=heading(title)+'<div class="toolgrid">'+(route==='tools'?converter+shipping:shipping+converter)+'</div>'+guides
 }else if(home||['spreadsheet','categories','qc','outfits'].includes(route)){
 const d=home||route==='outfits'?{items:[],categories:[]}:await catalog({cat,q:sourceQuery(q,lang),sort:home?'popular':sort,page,count:!home&&route!=='outfits'},ctx)
 results=await labels(d.items)
 const chips='<div class="chips"><a href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(c.id.toLowerCase())).map(c=>'<a class="'+(c.id===cat?'active':'')+'" href="'+link({cat:c.id})+'">'+E(localName(c.name,lang))+'</a>').join('')+'</div>'
 if(home){
 title='HipoBuy Spreadsheet – Finds, QC Photos & Product Links'
 body='<section class="finder"><h1>'+E(t.hero).replace('HipoBuy','<em>HipoBuy</em>')+'</h1>'+search+'<div class="quick"><b>'+w[6]+'</b>'+['Jordan 4','Moncler','Stone Island','Nike Tech'].map(k=>'<a href="'+link({q:k})+'">'+k+'</a>').join('')+'</div></section>'+strip+
 section(z?'人气商品':lang==='en'?'Most popular':t.popular,link({sort:'popular'}),'<div data-feed="popular"></div>')+
 section(t.finds,link(),'<div data-feed="new"></div>')+tools+
 section(budget,link({sort:'asc'}),'<div data-feed="asc"></div>')+
 section(t.qc,base+'qc/','<div id="qcFeed" class="cards"></div><p id="noQC">'+t.noQc+'</p>')+
 section(outfit,base+'outfits/','<div id="looks"></div>')+section(t.guides,base+'guides/',guides)+faq
 schemas.push({'@type':'WebSite',name:'HipoBuy XLS',url:primary+base,potentialAction:{'@type':'SearchAction',target:primary+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}})
 }else if(route==='outfits'){title=outfit;body=heading(title)+'<div id="looks"></div>'}
 else{
 title=route==='qc'?t.qc:route==='categories'?t.categories:cat?localName(d.categories.find(c=>c.id===cat)?.name||cat,lang):t.sheet
 const pageHref=n=>{const u=new URL(url);u.searchParams.set('page',n);return E(u.pathname+u.search)}
 const hidden=Object.entries({q,cat,sort}).map(([k,v])=>'<input type="hidden" name="'+k+'" value="'+E(v)+'">').join('')
 body=heading(title)+(d.cached?cacheNote:'')+search+chips+'<div class="filters"><b>'+d.total.toLocaleString(lang)+' '+t.products+'</b><select id="order">'+['new','popular','asc','desc'].map(k=>'<option value="'+k+'" '+(k===sort?' selected':'')+'>'+t[k]+'</option>').join('')+'</select><small>'+E(t.pageOnly)+'</small><input type="number" id="min" min="0" placeholder="'+E(t.min)+'"><input type="number" id="max" min="0" placeholder="'+E(t.max)+'"><button class="soft" id="layout">'+t.table+'</button></div>'+(route==='qc'?'<p>'+E(t.qc)+' · '+E(t.gallery)+'</p>':'')+cards(results)+'<p id="none" '+(results.length?'hidden':'')+'>'+t.empty+'</p><form class="pager">'+hidden+(page>1?'<a href="'+pageHref(page-1)+'">← '+t.prev+'</a>':'')+'<input type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"> / '+d.pages+'<button class="soft">'+t.go+'</button>'+(page<d.pages?'<a href="'+pageHref(page+1)+'">'+t.next+' →</a>':'')+'</form>'
 }
 }
 else throw Error('missing')
 }catch(e){status=e.message==='missing'?404:503;body=heading(status===404?'404':t.error)+'<a class="btn" href="'+E(url.pathname+url.search)+'">'+t.retry+'</a>';console.error(String(e).slice(0,100))}
 if(home||route==='faq')schemas.push({'@type':'FAQPage',mainEntity:Array.from({length:20},(_,i)=>({'@type':'Question',name:t['q'+(i+1)],acceptedAnswer:{'@type':'Answer',text:t['a'+(i+1)]}}))})
 if(!home)schemas.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.home,item:primary+base},{'@type':'ListItem',position:2,name:title,item:url.href}]})
 const data=x=>JSON.stringify(x).replaceAll('<','\\u003c')
 const nav=[['spreadsheet',t.sheet],['categories',t.categories],['qc','QC'],['shipping',t.shipping],['tools',t.tools],['guides',t.guides],['faq',t.faq]].map(([u,h])=>'<a class="'+(u===route?'here':'')+'" href="'+base+u+'/">'+E(h)+'</a>').join('')
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><link rel="icon" href="/favicon.ico" type="image/png"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="preconnect" href="https://www.cnfanshp.com"><link rel="canonical" href="'+E(url.href)+'">'+menuLanguages.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+E(primary+localizedPath(l))+'">').join('')+'<title>'+E(title)+(home?'':' | HipoBuy XLS')+'</title><meta name="description" content="'+E(title+' · '+t.intro)+'"><style>'+css+'</style><script type="application/ld+json">'+data({'@context':'https://schema.org','@graph':schemas})+'</script></head><body><header><div class="wrap"><a class="brand" href="'+base+'"><img src="/brand/logo.png" alt="HipoBuy"></a><nav>'+nav+'</nav><div class="actions">'+langNav+currencySelect('currency')+'<a class="saved" href="'+base+'saved/" aria-label="'+E(saved)+'">'+glyph('heart')+'<sup></sup></a><a class="btn" href="'+register+'">'+t.register+' ↗</a></div></div></header><main class="wrap">'+body+'</main>'+(!body.includes('id="search"')?'<div hidden>'+search+'</div><button class="float" data-search aria-label="'+t.search+'">'+icon+'</button>':'')+'<footer class="wrap foot"><b>HipoBuy XLS</b><span>'+E(t.independent)+'</span><a href="'+base+'faq/">FAQ</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><div id="toast" hidden></div><script type="application/json" id="rate-seed">'+data(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();</script><script>const state='+data({base,t,palette:w,results,pid,route,lang})+';'+client+'</script></body></html>'
 return new Response(html,{status,headers:{'x-robots-tag':'noindex, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
const translations=new Map()
async function messages(lang,raw){
 let extra=words[lang],w=palettes[lang]
 if(!extra){
 if(!translations.has(lang))translations.set(lang,(async()=>{
 const all=[...Object.values(words.en),...palettes.en],out=[]
 for(let i=0;i<all.length;i+=45)out.push(...await Promise.resolve((async()=>{const input=all.slice(i,i+45),r=await fetch('https://translate.googleapis.com/translate_a/single?'+new URLSearchParams({client:'gtx',sl:'en',tl:lang,dt:'t',q:input.join('\n')}),{signal:AbortSignal.timeout(2500),cf:{cacheEverything:true,cacheTtl:86400}});const lines=(await r.json())[0].map(v=>v[0]).join('').trim().split(/\s*\n\s*/);return lines.length===input.length?lines.map(s=>s.replace(/[<>"&]/g,'')):input})()).catch(()=>all.slice(i,i+45)))
 return [Object.fromEntries(Object.keys(words.en).map((k,i)=>[k,out[i]])),out.slice(Object.keys(words.en).length)]
 })())
 ;[extra,w]=await translations.get(lang)
 }
 const t={...words.en,...extra,...raw,order:raw.buy}
 if(lang==='en'){t.a4='Select the heart on any product. Open My list in the same browser to see the items you saved.';t.a17='Select a currency at the top of the page. Use the same currency for every item and check the exchange rate at checkout.'}
 if(lang==='zh-CN'){t.a4='点击商品卡上的爱心，再打开同一浏览器里的收藏夹。';t.a17='从顶部选择一种货币，比较商品时使用相同币种，结算前再确认汇率。'}
 return {t,w:w||palettes.en}
}
const symbols={heart:'M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z',focus:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',headphones:'M3 15V11a9 9 0 0 1 18 0v4M3 13h4v8H5q-2 0-2-2ZM21 13h-4v8h2q2 0 2-2Z',book:'M12 5Q6 2 2 4v16q5-2 10 1 5-3 10-1V4q-5-2-10 1v16',grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z'}
function glyph(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+(symbols[k]||drawings[k])+'"/></svg>'}
export default {fetch:render}
