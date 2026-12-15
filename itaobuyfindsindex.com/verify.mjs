import app from './dist/server/worker.mjs'
import assert from 'node:assert/strict'
const site='https://itaobuyfindsindex.com',req=p=>app.fetch(new Request(site+p))
const r=await req('/sitemap.xml'),xml=await r.text()
assert.match(r.headers.get('content-type'),/^application\/xml/)
const list=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(list).size,list.length)
assert.equal(list.length,6148)
assert(list.every(p=>p.startsWith(site+'/')&&p.endsWith('/')))
for(const page of list.filter(p=>/faq\/$/.test(p))){
 const res=await app.fetch(new Request(page))
 assert.equal(res.headers.get('x-robots-tag'),'index, follow')
 const body=await res.text()
 assert(body.includes('rel="canonical" href="'+page+'"'))
 assert(!body.includes('noindex'))
 assert.equal((body.match(/rel="alternate"/g)||[]).length,25)
}
assert.equal((await req('/404')).status,404)
assert.equal((await app.fetch(new Request('http://www.itaobuyfindsindex.com/en/'))).headers.get('location'),site+'/en/')
console.log('OK',list.length)
const faq=await (await req('/en/faq/')).text()
assert.equal(faq.match(/G-[A-Z0-9]{10}/g)?.join(','),'G-C1697QQEQP,G-C1697QQEQP')
assert(faq.includes('msvalidate.01'))
assert.equal(await(await req('/googledec2538cb510c9a8.html')).text(),'google-site-verification: googledec2538cb510c9a8.html')
