import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
let base='https://oopbuyxls.com'
const fetchPage=async p=>worker.fetch(new Request(p.startsWith('http')?p:base+p))
for(const url of ['http://oopbuyxls.com','https://www.oopbuyxls.com','/en/']){
 let r=await fetchPage(url);assert.equal(r.status,308);assert.equal(r.headers.get('location'),base+'/')
}
let map=async p=>{let r=await fetchPage(p);assert.match(r.headers.get('content-type'),/xml/);assert.equal(r.status,200);return [...(await r.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1])}
let maps=await map('/sitemap.xml');assert.equal(maps.length,24);assert(!maps.includes(base+'/zh/sitemap.xml'))
let count=0
for(let m of maps){
 let urls=await map(m);assert.equal(new Set(urls).size,6056);count+=urls.length
 for(let i of [0,1,29,6055]){
  let r=await fetchPage(urls[i]),s=await r.text()
  assert.equal(r.status,200);assert(!r.headers.has('x-robots-tag'));assert(!s.includes('content=noindex'));assert(s.includes('rel="canonical" href="'+urls[i]+'"'),urls[i])
 }
}
assert((await (await fetchPage('/robots.txt')).text()).includes('Allow: /'))
assert.equal((await fetchPage('/bogus')).status,404)
console.log(maps.length,count)
