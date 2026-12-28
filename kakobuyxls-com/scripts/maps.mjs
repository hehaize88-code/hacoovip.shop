import assert from 'node:assert/strict'
import w from '../worker/index.js'
global.fetch=async()=>{throw Error('offline')}
const get=p=>w.fetch(new Request('https://kakobuyxls.com'+p))
const locs=async p=>{const r=await get(p);assert.equal(r.status,200);assert(r.headers.get('content-type').includes('xml'));return Array.from((await r.text()).matchAll(/<loc>https:\/\/kakobuyxls.com([^<]+)<\/loc>/g),m=>m[1])}
let n=0;const all=new Set(),maps=await locs('/sitemap.xml')
assert.equal(maps.length,24)
for(let m of maps){let a=await locs(m);assert.equal(a.length,6058);a.forEach(p=>all.add(p));n+=a.length}
assert.equal(all.size,n)
for (const p of ['/zh-CN/guides/','/en/faq/','/en/shipping/','/ar/download/']){
const r=await get(p);assert.equal(r.status,200);let s=await r.text();assert(s.includes('rel="canonical" href="https://kakobuyxls.com'+p+'"'));assert.equal((s.match(/hreflang=/g)||[]).length,25);assert(!r.headers.get('X-Robots-Tag').includes('noindex'))}
console.log(maps.length,n)
