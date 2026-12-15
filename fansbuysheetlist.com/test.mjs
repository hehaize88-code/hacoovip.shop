import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
import {imageNames} from './visual-data.mjs'
const origin='https://fansbuysheetlist.com',get=path=>worker.fetch(new Request(origin+path))
const map=await get('/sitemap.xml'),xml=await map.text(),urls=new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]))
assert.match(map.headers.get('content-type'),/application\/xml/)
assert.equal(urls.size,120+Object.keys(imageNames).length)
assert.ok([...urls].every(u=>u.startsWith(origin+'/')&&!u.includes('?')))
assert.equal((await get('/en/')).status,308)
assert.match(await (await get('/robots.txt')).text(),/Allow: \//)
assert.equal((await get('/invalid')).status,404)
assert.equal((await worker.fetch(new Request('http://www.fansbuysheetlist.com/en/product/6059/'))).headers.get('location'),origin+'/en/product/6059/')
globalThis.fetch=async()=>new Response('list-container')
for(const path of ['/','/en/faq/','/zh-CN/','/de/image-search/']){
const r=await get(path),s=await r.text()
assert.equal(r.status,200)
assert.equal(r.headers.get('x-robots-tag'),'index, follow')
assert.ok(s.includes('canonical" href="'+origin+path+'"'))
assert.ok(s.includes('G-2P0QY0XENT')&&s.includes('google-site-verification')&&s.includes('msvalidate.01'))
}
console.log(urls.size,'unique URLs, checks OK')
