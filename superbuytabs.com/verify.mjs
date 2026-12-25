import assert from 'node:assert/strict'
import site from './dist/server/index.js'
import {posts,questions} from './editorial.mjs'
import {languages, pageNames,copy} from './i18n.mjs'
import {imageReferences,imageSignatures} from './visual-data.mjs'
assert.equal(questions.length,24)
assert.equal(posts.length,10)
assert.equal(new Set(posts.map(x=>x.slug)).size,10)
assert.equal(imageReferences.length*29,Buffer.from(imageSignatures,'base64').length)
const read=async path=>{const r=await site.fetch(new Request('https://example.test/'+path));assert.equal(r.status,200);return r.text()}
for(const x of posts){
 const html=await read('?view=articles&article='+x.slug)
 assert.ok(html.includes(x.title))
 assert.equal((html.match(/<h2>/g)||[]).length,4)
}
for(const lang of Object.keys(languages)){
 const sample='Electronics-1',names=await pageNames([sample],lang)
 if(lang!=='en')assert.notEqual(names.get(sample),sample)
 assert.ok(copy[lang].copyStyle&&copy[lang].imgSearch)
}
for(const path of ['?view=faq','?lang=zh-CN&view=faq','?view=image','?view=articles']){
 const html=await read(path)
 for(const x of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(x[1])
 if(path.includes('faq'))assert.equal((html.match(/<details>/g)||[]).length,24)
}
for(const index of [0,16000,27282,29652]){
 const sig=Buffer.from(imageSignatures,'base64').subarray(index*29,index*29+29).toString('hex')
 const hits=JSON.parse(await read('visual-api/search?sig='+sig))
 assert.ok(hits.some(x=>imageReferences[index].includes(x.id)&&x.distance===0))
}
console.log('Verified 10 articles, 24 FAQ pairs, 24 product locales and four image signatures.')
for(const x of posts){
 const html=await read('?lang=zh-CN&view=articles&article='+x.slug)
 assert.ok(html.includes(x.zh))
 assert.ok(!html.includes(x.lines[0]))
 assert.equal((html.match(/<h2>/g)||[]).length,4)
}
const map=await read('sitemap.xml')
const locations=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1])
assert.equal(locations.length,new Set(locations).size)
assert.equal(locations.length,6412)
assert.ok(locations.every(x=>x.startsWith('https://superbuytabs.com/')))
assert.ok((await read('robots.txt')).includes('Allow: /'))
assert.ok(!(await read('articles/tracking/')).includes('noindex'))
assert.equal((await site.fetch(new Request('http://www.superbuytabs.com/faq/'))).status,308)
console.log('Production sitemap',locations.length)
const html=await read('faq/')
assert.match(html,/<head>.*google-site-verification.*msvalidate.01.*G-THFY1QCSBL.*<\/head><body>/s)
assert.equal(await read('googledec2538cb510c9a8.html'),'google-site-verification: googledec2538cb510c9a8.html')
