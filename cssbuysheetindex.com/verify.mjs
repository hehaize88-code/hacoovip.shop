import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const site='https://cssbuysheetindex.com'
const get=path=>worker.fetch(new Request(site+path))
const map=await get('/sitemap.xml')
assert.match(map.headers.get('content-type'),/application\/xml/)
const xml=await map.text(),links=Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
assert.equal(new Set(links).size,links.length)
assert(links.every(url=>url.startsWith(site+'/')&&url.endsWith('/')))
assert.equal(links.length,6148)
assert.equal((await get('/')).headers.get('location'),site+'/en/')
assert.equal((await worker.fetch(new Request('http://www.cssbuysheetindex.com/de/faq/?x=1'))).headers.get('location'),site+'/de/faq/?x=1')
assert((await (await get('/robots.txt')).text()).includes(site+'/sitemap.xml'))
assert.equal((await get('/sitemap-bad.xml')).status,404)
assert.equal((await get('/bogus/')).status,404)
for(const url of links.filter(s=>s.endsWith('/faq/'))){
 const res=await worker.fetch(new Request(url)),html=await res.text()
 assert.equal(res.status,200)
 assert(html.includes('rel="canonical" href="'+url+'"'))
 assert(!html.includes('noindex'))
 assert.equal(html.match(/rel="alternate"/g).length,25)
 assert.equal(new Set(html.match(/G-[A-Z0-9]{10}\b/g)).size,1)
}
console.log(links.length,'unique URLs; redirects, robots, analytics, FAQ canonicals OK')
