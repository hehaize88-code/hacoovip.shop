import test from 'node:test'
import assert from 'node:assert/strict'
import w from '../dist/server/index.js'
const root='https://superbuysheetbox.com/'
const get=url=>w.fetch(new Request(url))
test('canonical redirects',async()=>{
 for(const url of ['http://superbuysheetbox.com/','https://www.superbuysheetbox.com/',root+'en/']){
 const r=await get(url);assert.equal(r.status,308);assert.equal(r.headers.get('location'),root)}
})
test('crawler access and canonical XML',async()=>{
 const r=await get(root+'sitemap.xml');assert.match(r.headers.get('content-type'),/application\/xml/)
 const a=[...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);assert.equal(a.length,6148);assert.equal(new Set(a).size,a.length)
 assert.ok(a.every(u=>u.startsWith(root)&&u!==root+'en/'))
 assert.ok((await (await get(root+'robots.txt')).text()).includes('Sitemap: '+root+'sitemap.xml'))
})
test('English home metadata, independent of upstream products',async t=>{
 t.mock.method(globalThis,'fetch',async()=>new Response('<div class="list-container"></div>'))
 const r=await get(root);assert.equal(r.status,200);const html=await r.text()
 assert.ok(html.includes('rel="canonical" href="'+root+'"'));assert.ok(!html.includes('noindex'))
 assert.ok(html.includes('msvalidate.01')&&html.includes('google-site-verification'))
 assert.equal((await get(root+'googledec2538cb510c9a8.html')).status,200)
})
