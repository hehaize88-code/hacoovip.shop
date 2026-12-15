import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
const site='https://ootdbuyfindsindex.com'
const visit=url=>worker.fetch(new Request(url))
for(const origin of ['http://www.ootdbuyfindsindex.com','https://www.ootdbuyfindsindex.com','http://ootdbuyfindsindex.com']){
 const r=await visit(origin+'/en/product/6045/?x=1')
 assert.equal(r.status,308);assert.equal(r.headers.get('location'),site+'/en/product/6045/?x=1')
}
const check=async path=>{
 const r=await visit(site+path)
 assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/^application\/xml/)
 const links=[...(await r.text()).matchAll(/<loc>(.+?)<\/loc>/g)].map(x=>x[1])
 assert(links.every(x=>x.startsWith(site+'/')&&!x.includes('?')&&!x.endsWith('/en/')))
 assert.equal(new Set(links).size,links.length)
 return links
}
const main=await check('/sitemap.xml')
assert(main.includes(site+'/'));assert(main.includes(site+'/en/product/6045/'))
assert.equal(main.filter(x=>x.includes('/product/')).length,6028)
const maps=await check('/translations.xml')
assert.equal(maps.length,23)
for(const m of maps)assert.equal((await check(new URL(m).pathname)).length,6028)
console.log('Canonical URLs',main.length,'Additional product maps',maps.length)
const home=await visit(site+'/en/')
assert.equal(home.status,308)
assert.equal(home.headers.get('location'),site+'/')
const robots=await (await visit(site+'/robots.txt')).text()
assert(robots.includes('Allow: /')&&robots.includes(site+'/sitemap.xml'))
assert.equal((await visit(site+'/not-a-real-route/')).status,404)
