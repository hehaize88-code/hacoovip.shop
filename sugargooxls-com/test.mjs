import w from './dist/server/index.js'
global.fetch=async url=>{
 if(!String(url).includes('cnfanshp.com'))throw Error('offline')
 return new Response('<div class="list-container"><div class="product-detail"><div class="product-title">Shoes</div><img data-src="/uploads/a.jpg"><a href="https://weidian.com/item.html?itemID=7755101935">Buy</a><section class="product-list">'+Array.from({length:10},(_,i)=>'<div class="product-card" data-id="'+(i+1)+'"><h3 class="product-name">Sneakers</h3><div class="product-price">123</div><img data-src="/uploads/image.jpg"></div>').join(''))}
for(let p of ['/','/en/product/6060/','/en/spreadsheet/','/en/converter/?id=7755101935','/en/faq/','/en/image-search/','/sitemap.xml','/sitemap-en.xml','/en/shipping/','/zh-CN/','/en/articles/']){
let r=await w.fetch(new Request('https://sugargooxls.com'+p)),h=await r.text()
console.log(p,r.status,h.length,h.includes('undefined'),h.includes('sugargootabs'),h.match(/<title>(.*?)</)?.[1])
for(let m of h.matchAll(/<script>(.*?)<\/script>/gs))new Function(m[1])}
import assert from 'node:assert/strict'
import {imageReferences as refs,imageSignatures} from './fresh.mjs'
const get=async p=>{let r=await w.fetch(new Request('https://sugargooxls.com'+p));assert.equal(r.status,200,p);return r.text()}
const maps=[...(await get('/sitemap.xml')).matchAll(/<loc>https:\/\/sugargooxls.com\/sitemap-(.*?)\.xml/g)].map(m=>m[1])
assert.equal(maps.length,24)
for(const l of maps){
 const xml=await get('/sitemap-'+l+'.xml')
 assert.equal(xml.split('/articles/').length,12)
 assert.equal(xml.split('/product/').length,6028)
 const faq=await get('/'+l+'/faq/')
 assert.equal(faq.split('"@type":"Question"').length,25)
 assert(!faq.includes('undefined'),l)
}
assert(refs.every(a=>a[0].startsWith('/uploads/')))
assert.equal(Buffer.from(imageSignatures,'base64').length,29*refs.length)
const sig=Buffer.from(imageSignatures,'base64').subarray(0,29).toString('hex')
global.fetch=async()=>new Response('<div class="product-detail"><h1 class="product-title">Sneakers</h1><img data-src="'+refs[0][0]+'"></div>')
const hits=JSON.parse(await get('/visual-api/search?sig='+sig))
assert(hits.some(m=>m.id==refs[0][1]&&m.distance===0))
console.log('24 sitemaps and FAQs, visual match OK')
