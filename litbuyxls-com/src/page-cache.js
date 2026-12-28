const unpackPage=b64=>new Response(new Response(Uint8Array.from(atob(b64),ch=>ch.charCodeAt(0))).body.pipeThrough(new DecompressionStream('gzip'))).json()
let catalogPromise,detailsPromise
function cachedCatalog(){
 return catalogPromise??=unpackPage(packedPages).then(list=>list.map(([id,name,price,path,views,date,tid])=>({id,name,price,image:path?origin+path:'',views,date,tid})))
}
const warmDetails=()=>detailsPromise??=unpackPage(packedDetails)
const normalizedWord=s=>String(s).normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
async function pageFromSource({l,part,q,page,sort,budget}){
 const raw=await cachedCatalog()
 const tid=cats.find(c=>c[0]===part)?.[1]
 let list=raw.filter(x=>(!tid||x.tid===tid)&&(!budget||Number(x.price)<budget))
 if(q){
 const tokens=sourceQuery(q,l==='zh-TW'?'zh-CN':l).split(/\s+/).map(normalizedWord).filter(Boolean)
 list=list.filter(x=>q===x.id||tokens.length&&tokens.every(t=>normalizedWord(x.name).includes(t)))
 }
 list.sort((a,b)=>(sort==='new'?b.date-a.date:sort==='asc'?a.price-b.price:sort==='desc'?b.price-a.price:b.views-a.views)||+b.id- +a.id)
 const n=list.length,items=list.slice((page-1)*60,page*60)
 const local=await translateLabels(items.map(x=>x.name),l)
 return {rows:items.map(x=>({...x,name:local(x.name)})),n,pages:Math.max(1,Math.ceil(n/60))}
}
async function sourceDetail(id,ctx){
 const d=(await warmDetails())[id]
 const cache=globalThis.caches?.default,key='https://litbuyxls.com/__item/v2/'+id
 const hit=await cache?.match(key).then(r=>r?.json()).catch(()=>null)
 if(hit)return hit
 const refresh=async()=>{const fresh=await detail(id);if(fresh&&cache&&ctx)ctx.waitUntil(cache.put(key,Response.json(fresh,{headers:{'Cache-Control':'public,max-age=900'}})).catch(()=>{}));return fresh}
 if(d&&ctx){ctx.waitUntil(refresh().catch(()=>{}));return d}
 return await refresh().catch(()=>{if(d)return d;throw Error('Product source unavailable')})
}
