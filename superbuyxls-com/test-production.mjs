import assert from 'node:assert/strict'
import fs from 'node:fs'
global.fetch=async u=>{if(String(u).startsWith("https://raw.githubusercontent.com/"))return new Response(fs.readFileSync(new URL(u).pathname.split('/').pop()));throw Error("offline")}
for(const f of ["server/index.js","dashboard.js"]){
const w=(await import('./dist/'+f)).default,base='https://superbuyxls.com/'
const request=p=>w.fetch(new Request(new URL(p,base)),{}, {waitUntil(){}})
for(let path of ['/','/en/product/5398/','/zh-CN/','/de/spreadsheet/','/en/guides/','/robots.txt','/sitemap.xml','/sitemap-en.xml','/sitemap-products-ja.xml']){
 const r=await request(path);assert.equal(r.status,200,path);assert.equal(r.headers.get('x-robots-tag'),null);let s=await r.text()
 assert(!s.includes('Disallow: /\n'));if(path==='/')assert(s.includes('canonical" href="https://superbuyxls.com/"'))
 if(path==='/sitemap.xml')assert.equal(s.split('<sitemap>').length-1,96)
}
assert.equal((await request('http://www.superbuyxls.com/')).headers.get('location'),base)
assert.equal((await request('/en/')).headers.get('location'),base)
let r=await request('/visual-api/search?url='+encodeURIComponent('https://www.cnfanshp.com/uploads/allimg/20260417/1-26041G55S9251.jpg'));assert.equal((await r.json())[0].id,6045)
console.log(f,'ok')
}
process.exit(0)