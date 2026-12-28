import fs from 'node:fs'
import assert from 'node:assert/strict'
import worker from '../worker/index.js'
const locales='en zh-CN zh-TW es fr de it pt nl pl ru ja ko ar tr sv da no fi cs ro el th vi'.split(' ')
const test=async p=>{const r=await worker.fetch(new Request('https://example.com/'+p));assert.equal(r.status,200,p);const s=await r.text();assert(!s.includes('undefined'),p);return s}
for(let l of locales){
 const s=await test(l+'/faq/')
 assert.equal((s.match(/<details class="faq"/g)||[]).length,22)
 const guides=await test(l+'/guides/')
 const matches=[...guides.matchAll(/href="\/([\w-]+\/guides\/[\w-]+\/)"/g)]
 assert.equal(matches.length,10)
 for(let m of matches){let g=await test(m[1]);assert(g.includes('class="steps"'))}
}
console.log('24 languages, 528 FAQ entries and 240 guides checked')
