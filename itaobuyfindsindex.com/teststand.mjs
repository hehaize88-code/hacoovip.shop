import app from './dist/server/worker.mjs'
import {imageNames,imageReferences as refs,imageSignatures,pendingSellers} from './visual-data.mjs'
const seen=new Set(refs.flatMap(r=>r.slice(1)))
console.log(refs.length,seen.size,Object.keys(imageNames).filter(n=>!seen.has(+n)),Object.keys(pendingSellers).length)
global.fetch=async()=>{throw Error('offline')}
const req=p=>app.fetch(new Request('https://itaobuyfindsindex.com'+p))
for(let l of 'en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')){
 for(let p of ['faq','image-search']){
 const html=await(await req('/'+l+'/'+p+'/')).text()
 if(/>undefined|LoloBuy|<h1>404/.test(html))console.log(l,p,html.match(/.{0,30}(>undefined|LoloBuy|<h1>404).{0,40}/)?.[0])
 for(let script of html.matchAll(/<script>(.*?)<\/script>/gs))new Function(script[1])
 }}
const b=Buffer.from(imageSignatures,'base64')
for(let i of [0,1,310,12001,27282,27283,refs.length-1]){
 const res=await(await req('/visual-api/search?sig='+b.subarray(i*29,i*29+29).toString('hex'))).json()
 console.log(i,refs[i][1],res[0]?.id,res[0]?.distance)
}
