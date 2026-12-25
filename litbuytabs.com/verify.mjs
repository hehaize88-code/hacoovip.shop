import app from './dist/server/index.js'
import {imageReferences,imageSignatures,imageNames} from './visual-data.mjs'
import {localName,localOption,languages,copy} from './i18n.mjs'
import assert from 'node:assert/strict'
const get=async path=>{let r=await app.fetch(new Request('https://litbuytabs.com/'+path));assert.equal(r.status,200,path);return r}
const list=await (await get('en/articles/')).text()
let links=[...list.matchAll(/href="\/en\/articles\/([a-z-]+)\//g)]
assert.equal(links.length,10)
for(const [,slug] of links){let s=await (await get('en/articles/'+slug+'/')).text();let count=s.match(/<article[\s\S]*?<\/article>/)[0].split(' ').length;assert(count>850);console.log(slug,count)}
assert.equal((await (await get('en/faq/')).text()).match(/<summary>/g).length,24)
for(let l of Object.keys(languages)){assert(copy[l].copyStyle);if(l!=='en'){assert(localName('Shoes-54',l)!=='Shoes-54');assert(localOption('Black',l)!=='Black')}}
const binary=Buffer.from(imageSignatures,'base64')
assert.equal(imageReferences.length*29,binary.length)
for(const i of [0,1055,20222,27283,29652]){
const row=imageReferences[i]
let result=await (await get('visual-api/search?sig='+binary.subarray(i*29,i*29+29).toString('hex'))).json()
assert.equal(result[0].distance,0)
}
console.log('Verified 24 locales, 24 FAQ, 10 articles, 5 image searches')
const sitemap=await (await get('sitemap.xml')).text()
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(urls).size,urls.length)
assert(urls.every(u=>u.startsWith('https://litbuytabs.com/')&&!u.endsWith('/en/')))
assert.equal(urls.filter(u=>u.includes('/en/product/')).length,Object.keys(imageNames).length)
assert((await (await get('robots.txt')).text()).includes('Sitemap: https://litbuytabs.com/sitemap.xml'))
assert.equal((await app.fetch(new Request('http://www.litbuytabs.com/en/articles/'))).headers.get('location'),'https://litbuytabs.com/en/articles/')
assert(!list.includes('noindex'))
console.log('Public pages',urls.length)
