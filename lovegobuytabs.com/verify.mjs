import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
const host='https://lovegobuytabs.com',get=path=>worker.fetch(new Request(host+path))
const site=await get('/sitemap.xml'),xml=await site.text(),urls=Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
assert(site.headers.get('content-type').startsWith('application/xml'))
assert.equal(new Set(urls).size,urls.length)
assert(urls.length>6000&&urls.includes(host+'/')&&urls.includes(host+'/articles/qc-photos/')&&urls.every(x=>x.startsWith(host+'/')&&!x.includes('/en/')))
assert((await (await get('/robots.txt')).text()).includes('Allow: /'))
assert.equal((await get('/en/')).status,308)
assert.equal((await get('/missing/')).status,404)
assert.equal((await worker.fetch(new Request('http://www.lovegobuytabs.com/faq/'))).headers.get('location'),host+'/faq/')
for(const path of ['/faq/','/articles/','/articles/returns/','/zh-CN/articles/','/de/faq/']){
 const res=await get(path),s=await res.text()
 assert.equal(res.status,200)
 assert(s.includes('rel="canonical" href="'+host+path+'"'))
 assert(!s.includes('noindex'))
 assert(!s.includes('href="/en/'))
}
console.log(urls.length,'canonical URLs')
