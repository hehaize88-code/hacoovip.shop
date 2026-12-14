import assert from 'node:assert/strict'
import worker from './dist/server/index.js'
import fs from 'node:fs'
const {vars}=JSON.parse(fs.readFileSync('wrangler.jsonc','utf8'))
const root='https://bbdbuysheetindex.com'
const page=path=>worker.fetch(new Request(path.startsWith('http')?path:root+path),vars,{})
const res=await page('/sitemap.xml')
assert.match(res.headers.get('Content-Type'),/^application\/xml/)
const urls=[...(await res.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(urls.length,6148);assert.equal(new Set(urls).size,urls.length)
assert(urls.every(u=>u.startsWith(root+'/')&&u.endsWith('/')))
assert.equal(urls.filter(u=>u.includes('/product/')).length,6028)
for(const path of ['http://www.bbdbuysheetindex.com/en/','http://bbdbuysheetindex.com/','https://www.bbdbuysheetindex.com/','/']){
 const r=await page(path);assert.equal(r.status,308);assert.equal(r.headers.get('location'),root+'/en/')
}
for(const u of urls.filter(x=>x.endsWith('/faq/'))){
 const r=await page(u),html=await r.text()
 assert.equal(r.status,200);assert(html.includes('rel="canonical" href="'+u+'"'))
 assert(!html.includes('noindex'));if(vars.GA_MEASUREMENT_ID)assert(html.includes(vars.GA_MEASUREMENT_ID))
}
assert((await (await page('/robots.txt')).text()).includes('Sitemap: '+root+'/sitemap.xml'))
console.log('OK',urls.length,'URLs, 24 locales, redirects, robots',vars.GA_MEASUREMENT_ID)
