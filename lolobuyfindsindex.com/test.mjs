import app from './worker/index.js'
import assert from 'node:assert/strict'
const domain='https://lolobuyfindsindex.com'
const get=u=>app.fetch(new Request(u))
const res=await get(domain+'/sitemap.xml')
assert.match(res.headers.get('content-type'),/application\/xml/)
const links=[...(await res.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(links.length,new Set(links).size)
assert.equal(links.filter(u=>u.includes('/product/')).length,6028)
assert(links.every(u=>u.startsWith(domain+'/')&&u!==domain+'/en/'))
assert((await (await get(domain+'/robots.txt')).text()).includes('Sitemap: '+domain+'/sitemap.xml'))
assert.equal((await get('http://www.lolobuyfindsindex.com/en/product/6040/')).headers.get('location'),domain+'/en/product/6040/')
for(const url of links.filter(u=>u.endsWith('/faq/'))){
 const r=await get(url),html=await r.text()
 assert.equal(r.status,200);assert(html.includes('rel="canonical" href="'+url+'"'));assert(!html.includes('noindex'));assert(!html.includes('undefined'))
}
console.log('OK',links.length,'unique URLs')
