import app from './worker/dashboard.js'
for(let p of ['en/guides/','en/faq/','en/articles/image-search/','de/qc/','en/image-search/','sitemap.xml','favicon.ico','brand/logo.webp','en/shipping/','en/converter/?q=7755101935','en/compare/','en/saved/','en/brands/']){
const r=await app.fetch(new Request('https://usfansxls.com/'+p));const s=await r.text()
if(!p.match(/ico|webp/))for(const m of s.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1])
console.log(p,r.status,s.length);if(r.status!==200)throw Error(p)}
import assert from 'node:assert/strict'
const origin='https://usfansxls.com'
const get=path=>app.fetch(new Request(origin+path))
const xml=async path=>{
 const r=await get(path)
 assert.equal(r.status,200)
 assert.match(r.headers.get('content-type'),/application\/xml/)
 const s=await r.text()
 return [...s.matchAll(/<loc>([^<]*)<\/loc>/g)].map(x=>x[1])
}
const maps=await xml('/sitemap.xml')
assert.equal(new Set(maps).size,24)
const urls=new Set()
for(const m of maps){
 const sub=await xml(new URL(m).pathname)
 for(const u of sub){assert(u.startsWith(origin+'/'));assert(!urls.has(u));urls.add(u)}
 const sample=await get(new URL(sub[8]).pathname)
 assert.equal(sample.status,200)
 assert(!sample.headers.get('x-robots-tag')?.includes('noindex'))
}
console.log(maps.length,urls.size)
for(const src of ['http://www.usfansxls.com','https://www.usfansxls.com','http://usfansxls.com']){
 const r=await app.fetch(new Request(src+'/en/faq/?x=1'));assert.equal(r.status,308);assert.equal(r.headers.get('location'),origin+'/en/faq/?x=1')
}
assert.equal((await get('/unknown/')).status,404)
assert.match(await (await get('/googledec2538cb510c9a8.html')).text(),/google-site-verification: googledec2538cb510c9a8.html/)
assert.match(await (await get('/BingSiteAuth.xml')).text(),/5C3F81E3632C3A1AB9E5CF1F80D171BD/)
const pages=await (await get('/en/faq/')).text()
assert.equal((pages.match(/gtag\/js\?id=/g)||[]).length,1)
assert(pages.includes('G-DX62100TN8'))
