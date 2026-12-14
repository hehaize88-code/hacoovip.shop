import app from './dist/server/index.js'
import {imageReferences as refs,imageSignatures,imageNames} from './index-source.mjs'
import assert from 'node:assert/strict'
const req=p=>app.fetch(new Request('https://eastmallbuysheetindex.com'+p))
let buf=Buffer.from(imageSignatures,'base64')
assert.equal(buf.length,refs.length*29)
const seen=new Set(refs.flatMap(r=>r.slice(1)))
console.log('indexed',seen.size,'unmatched',Object.keys(imageNames).filter(id=>!seen.has(+id)))
for(let i of [0,1,90,5000,15000,27282,27283,refs.length-1]){
 let sig=buf.subarray(i*29,i*29+29).toString('hex')
 let a=await(await req('/visual-api/search?sig='+sig)).json()
 console.log(i,refs[i][1],a[0]?.id,a[0]?.distance)
 assert(a.some(x=>x.id===refs[i][1]&&x.distance===0))
}
for(let code of Object.keys(imageNames).slice(0,1)){
 const html=await(await req('/en/faq/')).text()
 for(let l of html.matchAll(/hreflang="([^"]+)"/g)){
  for(let p of ['faq','image-search']){
   const page=await(await req('/'+l[1]+'/'+p+'/')).text()
   if(page.includes('>undefined<'))console.log('missing',l[1],p)
   for(let script of page.matchAll(/<script>(.*?)<\/script>/gs))new Function(script[1])
  }
 }
}
const xmlResponse=await req('/sitemap.xml')
assert.match(xmlResponse.headers.get('content-type'),/^application\/xml/)
const links=[...(await xmlResponse.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1])
assert.equal(new Set(links).size,links.length)
assert.equal(links.filter(x=>x.includes('/product/')).length,Object.keys(imageNames).length)
assert(links.every(s=>s.startsWith('https://eastmallbuysheetindex.com/')))
assert.equal((await req('/googledec2538cb510c9a8.html')).status,200)
assert.equal((await req('/en/missing/')).status,404)
assert.equal((await app.fetch(new Request('http://www.eastmallbuysheetindex.com/sitemap.xml'))).headers.get('location'),'https://eastmallbuysheetindex.com/sitemap.xml')
const page=await(await req('/en/faq/')).text()
assert(page.includes('EastMallBuy')&&!/itaobuy/i.test(page)&&page.includes('msvalidate.01'))
console.log('Valid URLs',links.length)
assert.match(page,/gtag\/js\?id=G-[A-Z0-9]{10}/)
assert.equal(new Set(page.match(/G-[A-Z0-9]{10}/g)).size,1)
for(const name of ['/en/', '/en/product/6059/','/en/spreadsheet/?page=302']){
 const resp=await app.fetch(new Request('https://www.eastmallbuysheetindex.com'+name))
 assert.equal(resp.status,308)
 assert.equal(resp.headers.get('location'),'https://eastmallbuysheetindex.com'+name)
}
const oldFetch=globalThis.fetch
try{
 globalThis.fetch=async u=>String(u).startsWith('https://www.cnfanshp.com/')?new Response('<div class="product-detail"><h1 class="product-title">Shoes-1</h1><div class="product-price">399</div><a href="https://weidian.com/item.html?itemID=7789148271">Weidian</a></div>'):new Response(null,{status:404})
 const detail=await req('/en/product/6059/')
 assert.equal(detail.status,200)
 const markup=await detail.text()
 assert(markup.includes('https://eastmallbuy.com/web/#/item/index?tp=micro&amp;searchlang=en&amp;tid=7789148271'))
 assert(!markup.includes('iTaoBuy'))
}finally{globalThis.fetch=oldFetch}
