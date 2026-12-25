import assert from 'node:assert/strict'
import app from './dist/server/index.js'
const root='https://usfanstabs.com'
const get=(p,host=root)=>app.fetch(new Request(host+p))
for(const host of ['http://usfanstabs.com','http://www.usfanstabs.com','https://www.usfanstabs.com']){
const res=await get('/en/faq/?test=yes',host);assert.equal(res.status,308);assert.equal(res.headers.get('location'),root+'/en/faq/?test=yes')}
const sitemap=await get('/sitemap.xml')
assert.match(sitemap.headers.get('content-type'),/application\/xml/)
const urls=[...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(urls).size,urls.length);assert(urls.every(x=>x.startsWith(root+'/')))
assert((await (await get('/robots.txt')).text()).includes(root+'/sitemap.xml'))
for(const path of ['/en/articles/','/zh-CN/faq/','/en/image-search/','/en/articles/compare-usfans-finds/']){
 const res=await get(path),s=await res.text()
 assert.equal(res.status,200);assert(!s.includes('noindex'));assert(s.includes('G-H74VBNJ7QG'));assert(s.includes('href="'+root+path+'"'))
}
assert.equal((await get('/en/not-a-real-url/')).status,404)
console.log(urls.length,'unique URLs')
