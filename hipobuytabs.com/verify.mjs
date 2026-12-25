import assert from 'node:assert/strict'
import w from './dist/server/index.js'
const root='https://hipobuytabs.com'
const get=p=>w.fetch(new Request(root+p))
for(const h of ['http://hipobuytabs.com','http://www.hipobuytabs.com','https://www.hipobuytabs.com']){
 let r=await w.fetch(new Request(h+'/en/faq/?x=1'));assert.equal(r.status,308);assert.equal(r.headers.get('location'),root+'/en/faq/?x=1')
}
const xml=await(await get('/sitemap.xml')).text()
let urls=Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1])
assert.equal(urls.length,new Set(urls).size);assert(urls.every(u=>u.startsWith(root+'/')&&u!==root+'/en/'))
assert.equal(urls.length,6411)
for(let u of ['/en/articles/','/zh-CN/faq/','/en/image-search/']){
 let r=await get(u),s=await r.text();assert.equal(r.status,200);assert(!r.headers.has('x-robots-tag'));assert(!s.includes('noindex'));assert(s.includes('G-T1HGMQTCSQ'));assert(s.includes(root+u))
}
console.log('Verified '+urls.length+' canonical URLs, analytics, indexing and redirects.')
