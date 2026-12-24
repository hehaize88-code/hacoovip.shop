import app from "./worker/index.js"
import assert from "node:assert/strict"
const host="https://litbuysheetbox.com",get=url=>app.fetch(new Request(url))
let r=await get(host+"/sitemap.xml"),xml=await r.text()
assert.match(r.headers.get("content-type"),/application\/xml/)
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(urls).size,urls.length)
assert(urls.every(s=>s.startsWith(host+"/")&&s!==host+"/en/"))
assert.equal(urls.filter(u=>u.includes("/product/")).length,6028)
for(let h of ["http://litbuysheetbox.com","http://www.litbuysheetbox.com","https://www.litbuysheetbox.com"]){
let res=await get(h+"/sitemap.xml");assert.equal(res.status,308);assert.equal(res.headers.get("location"),host+"/sitemap.xml")}
for(const u of urls.filter(u=>u.endsWith("/faq/"))){
const page=await get(u),body=await page.text()
assert.equal(page.status,200);assert(!body.includes('noindex'));assert(body.includes('canonical" href="'+u+'"'));assert(body.includes("LitBuy"));assert(!body.includes("LoloBuy"))
}
assert((await (await get(host+"/robots.txt")).text()).includes("Sitemap: "+host+"/sitemap.xml"))
console.log(urls.length,"URLs verified")
