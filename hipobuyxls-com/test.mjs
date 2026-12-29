import assert from 'node:assert/strict'
import './dashboard.mjs'
globalThis.fetch=async()=>{throw Error('Exercise catalogue fallback')}
const origin='https://hipobuyxls.com'
for(const file of ['./dist/server/index.js','./dist/dashboard.js']){
 const worker=(await import(file)).default
 const get=path=>worker.fetch(new Request(path.startsWith('http')?path:origin+path))
 for(const path of ['/','http://www.hipobuyxls.com/en/','https://www.hipobuyxls.com/'])assert.equal((await get(path)).headers.get('location'),origin+'/en/')
 const index=await (await get('/sitemap.xml')).text()
 const maps=[...index.matchAll(/<loc>([^<]+)<\/loc>/g)]
 assert.equal(maps.length,24)
 for(const [,url] of maps){
 const r=await get(url)
 assert.match(r.headers.get('content-type'),/xml/)
 const s=await r.text()
 const locs=[...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
 assert.equal(locs.length,6059)
 assert.equal(new Set(locs).size,locs.length)
 assert(locs.every(x=>x.startsWith(origin+'/')&&!x.includes('?q=')))
 }
 for(const path of ['/en/','/zh-CN/product/6059/','/en/spreadsheet/?page=302','/en/tools/','/en/guides/hipobuy-size-guide/']){
 const r=await get(path);assert.equal(r.status,200);assert(!r.headers.has('x-robots-tag'))
 const s=await r.text();assert(s.includes('G-ML7HCVDK0R'));assert(s.includes('msvalidate.01'));assert(!s.includes('chatgpt.site'));assert(!s.includes('undefined'));for(const x of s.matchAll(/<script>(.*?)<\/script>/gs))new Function(x[1])
 }
 assert.equal((await get('/en/unknown/')).status,404)
 assert((await (await get('/robots.txt')).text()).includes(origin+'/sitemap.xml'))
 console.log(file,'OK')
}
