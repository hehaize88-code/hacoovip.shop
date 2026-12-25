import {tags,path,prepare} from './production.mjs'
import {edition,bindEdition} from './edition.mjs'
import printStyle from './edition.css'
import {retryReading} from './translate.mjs'
import {reading} from './reading.mjs'
import {asset,headerLogo} from './brand.mjs'
import {serveImage} from './media.mjs'
import {visualApi,visualView} from './visual.mjs'
import {currencies,ratesResponse,priceTag,moneyScript,seed} from './money.mjs'
import {productView} from './product.mjs'
import productCss from './product.css'
import visualCss from './visual.css'
import upgrade from './upgrade.css'
import {catalog,detail} from './source.mjs'
import {copy,languages,pageNames,sourceQuery,localOption} from './i18n.mjs'
import css from './style.css'
const e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const img=(src,alt='',lazy=false)=>src?`<img src="${e(src)}" alt="${e(alt)}" referrerpolicy="no-referrer" ${lazy?'loading="lazy"':''}>`:''
const magnify='<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>'
export default {async fetch(req){
 const u=new URL(req.url),early=prepare(u);if(early)return early;const s=u.searchParams,lang=Object.hasOwn(languages,s.get('lang'))?s.get('lang'):'en',t=copy[lang]
 if(u.pathname.startsWith('/visual-api/'))return visualApi(req)
 if(u.pathname==='/exchange-rates.json')return ratesResponse()
 if(/^\/(uploads|media)\//.test(u.pathname)||u.pathname==='/variant-image')return serveImage(u)
 if(u.pathname.startsWith('/brand/')||u.pathname==='/favicon.ico')return (await asset(u))||new Response('404',{status:404})
 const emptyPhoto='<div class="empty-photo">'+e(t.gallery)+' · 0</div>'
 const price=x=>'<b>'+priceTag(x,lang)+'</b>'
 const picker=id=>'<select id="'+id+'" aria-label="'+e(t.currency)+'">'+currencies.map(x=>'<option>'+x+'</option>').join('')+'</select>'
 const href=(args={})=>e(path({lang,...args}))
 const view=s.get('view')||'home',q=(s.get('q')||'').trim().slice(0,100),cat=s.get('cat')||'',page=Math.min(25000,Math.max(1,parseInt(s.get('page'))||1)),id=s.get('id')
 const sheet=(args={})=>href({view:'sheet',...args})
 const args=q?{q}:cat?{cat}:{}
 const search=`<form class="search" action="/">${magnify}<input type="hidden" name="lang" value="${lang}"><input type="hidden" name="view" value="sheet"><input name="q" type="search" value="${e(q)}" placeholder="${e(t.placeholder)}" aria-label="${e(t.search)}"><a href="${href({view:'image'})}" title="${t.imgSearch}" aria-label="${t.imgSearch}" class="camera"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.7"/></svg></a><button>${t.search}</button></form>`
 const journal=await reading({lang,t,href,e,view:id?'product':view,slug:s.get('article')})
 let body='',title=t.hero,status=200
 if(u.pathname!=='/')return new Response('404',{status:404})
 try{
 if(id){
 const d=await detail(id)
 if(!d)throw Error('404')
 title=(await pageNames([d.name],lang)).get(d.name)
 const variants=[...d.media.styles.map(v=>v.name),...d.seller.groups.flatMap(g=>[g.name,...g.values.map(x=>x.name)])].filter(Boolean)
 const labels=await pageNames(variants,lang,'option')
 body=productView(d,{t,emptyPhoto,lang,currencySelect:picker,image:img,escape:e,localName:()=>title,optionLabel:k=>labels.get(k)||localOption(k,lang),link:()=>sheet({...args,page}),matched:s.get('photo'),price:v=>priceTag(v,lang)})
 }else if(view==='image'){title=t.imgSearch;body=visualView({lang,t,escape:e,base:'/?lang='+lang})}
 else if(view==='faq'||view==='articles'){body=journal.html;title=journal.title}
 else{
 if(view==='count'){const a=await catalog({cat,q:sourceQuery(q,lang)});return Response.json({pages:a.pages,total:a.total})}
 const home=view==='home',d=await catalog({page,cat,q:sourceQuery(q,lang),count:false})
 
 const cats=d.categories.filter(c=>!['all','allproducts'].includes(c.id)),items=d.items
 const names=await pageNames([...items,...cats].map(x=>x.name),lang),name=x=>e(names.get(x.name)||x.name)
 const link=x=>href({id:x.id,...args,page})
 body=edition({items,t,lang,name,link,price,img,search,sheet,cats,emptyPhoto,home,cat,q,view,e})
 if(view!=='cats'){
 body+=home?`<center><a class="action" href="${sheet()}">${t.browse} →</a></center>${journal.html}`:`<form class="pages" action="/"><strong id="size"></strong>${Object.entries({lang,view:'sheet',...args}).map(([k,v])=>`<input type="hidden" name="${k}" value="${e(v)}">`).join('')}${page>1?`<a href="${sheet({...args,page:page-1})}">← ${t.prev}</a>`:''}<input aria-label="${t.page}" type="number" name="page" value="${page}" min="1"><span id="total"></span><button>→</button>${d.items.length===20?`<a id="more" href="${sheet({...args,page:page+1})}">${t.next} →</a>`:''}</form>`
 }
 }
 }catch(err){status=err.message==='404'?404:503;console.error(String(err));body=`<h2>${t.error}</h2><a class="action" href="${e(u.search||'/')}">${t.retry}</a>`}
 const nav=[['home',t.home],['sheet',t.sheet],['cats',t.categories],['image',t.imgSearch],['articles',journal.label],['faq',t.faq]]
 return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">${tags({lang,id,view,cat,page,s,q,status,e,t})}<meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)} · Superbuy Tabs</title><link rel="icon" href="/favicon.ico"><style>${css+productCss+visualCss+upgrade+printStyle}</style></head><body><header><div class="wrap">${headerLogo(href())}<nav>${nav.map(([k,n])=>`<a class="${!id&&k===view?'active':''}" href="${href({view:k})}">${n}</a>`).join('')}</nav><details class="lang"><summary data-code="${lang.slice(0,2).toUpperCase()}" aria-label="${t.language}">◎ ${languages[lang]} ⌄</summary><div>${Object.entries(languages).map(([k,n])=>`<a lang="${k}" href="${href({...Object.fromEntries(s),lang:k,...(q?{q:sourceQuery(q,lang)}:{})})}">${n}</a>`).join('')}</div></details>${picker('currency')}<a class="register" target="_blank" rel="noopener nofollow" href="https://www.superbuy.com/en/page/register/">${t.register} ↗</a></div></header><main class="wrap">${body}</main><footer class="wrap">Superbuy Tabs <a href="${href({view:'faq'})}">${t.faq} ↗</a><a href="https://www.exchangerate-api.com/" rel="noopener" target="_blank">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">${JSON.stringify(seed)}</script><script>(${bindEdition.toString()})();(${moneyScript.toString()})();(${retryReading.toString()})();
 const menu=document.querySelector('.lang');document.addEventListener('click',ev=>{if(!menu.contains(ev.target)) menu.open=false});document.addEventListener('keydown',ev=>{if(ev.key==='Escape')menu.open=false})
 if(document.querySelector('.pages')){let u=new URL(location);u.searchParams.set('view','count');fetch(u).then(r=>r.json()).then(x=>{document.querySelector('#size').textContent=x.total.toLocaleString(document.documentElement.lang)+' · '+${JSON.stringify(t.page)};document.querySelector('#total').textContent='/ '+x.pages;document.querySelector('[name=page]').max=x.pages;if(${page}>=x.pages)document.querySelector('#more')?.remove()}).catch(()=>{})}
 </script></body></html>`,{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':status===200?'public,max-age=60':'no-store'}})
}}
