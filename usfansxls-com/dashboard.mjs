import './build.mjs'
import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
import * as data from './visual-data.mjs'
let s=fs.readFileSync('worker/index.js','utf8')
const block=(value)=>JSON.stringify(gzipSync(JSON.stringify(value),{level:9}).toString('base64').match(/.{1,6000}/g)).replaceAll('","','",\n"')
const base='https://raw.githubusercontent.com/hehaize88-code/hacoovip.shop/d20b755b1b0107040213e0f22fc354c296dfe525/usfansxls-com/'
let seed={}
for(const [path,...ids] of data.imageReferences)for(const id of ids)seed[id]??=path
const inline={imageNames:data.imageNames,pendingSellers:data.pendingSellers,thumbs:seed}
let visualStart=s.indexOf('const imageMeta='),visualEnd=s.indexOf('let signatures,',visualStart)
if(visualStart<0||visualEnd<0)throw Error('visual')
s=s.slice(0,visualStart)+'const imageMeta='+JSON.stringify(data.imageMeta)+';let imageReferences=[],imageSignatures="",imageNames={},pendingSellers={};\n'+s.slice(visualEnd)
s=s.replace('const thumbs=new Map();',`async function expandCatalog(){
 if(imageReferences.length)return
 const text=await rawAsset('visual-data.mjs')
 const lines=text.split('\\n')
 const entry=name=>JSON.parse(lines.find(x=>x.startsWith('export const '+name+'=')).split('='+ (name==='imageReferences'?'[':'"')).slice(1).join('=')) 
 const parse=k=>{const key='export const '+k+'=';return JSON.parse(lines.find(x=>x.startsWith(key)).slice(key.length).replace(/;$/,''))}
 const refs=parse('imageReferences'), sig=parse('imageSignatures')
 if(!refs.length||!sig.length)throw Error('empty index')
 imageReferences=refs;imageSignatures=sig
 for(const [src,...ids] of refs)for(const id of ids){if(!photoMap.has(id))photoMap.set(id,[]);photoMap.get(id).push(src)}
}
const thumbs=new Map();`).replace(/ const entry=name=>[^\n]+\n/,'')
s=s.replace('async function visualApi(request) {','async function visualApi(request) {await expandCatalog();')
s=s.replace('const pretranslated='+JSON.stringify(JSON.parse(fs.readFileSync('translations.json','utf8')))+';', 'let pretranslated={};')
s=s.replace('async function paragraphs(i,lang){',`async function paragraphs(i,lang){if(!['en','zh-CN'].includes(lang)&&!pretranslated[lang])try{pretranslated=JSON.parse(await rawAsset('translations.json'))}catch{}`)
s=s.replace("const gallery=photoMap.get(+id)?.map", "const gallery=(photoMap.get(+id)||[thumbs.get(+id)].filter(Boolean)).map")
s=s.replace("export default {fetch:render}",`const indexGzip=${block(inline)}
async function rawAsset(name){const res=await fetch('${base}'+name,{cf:{cacheEverything:true,cacheTtl:86400},signal:AbortSignal.timeout(15000)});if(!res.ok)throw Error('Asset '+res.status);return res.text()}
let initialized=false
export default {async fetch(request){
 if(!initialized){
 const buf=Uint8Array.from(atob(indexGzip.join('')),c=>c.charCodeAt(0))
 const meta=await new Response(new Response(buf).body.pipeThrough(new DecompressionStream('gzip'))).json()
 Object.assign(imageNames,meta.imageNames);Object.assign(pendingSellers,meta.pendingSellers)
 for(const [k,v] of Object.entries(meta.thumbs))thumbs.set(+k,v)
 initialized=true}
 return render(request)
}}`)
if(s.includes('const pretranslated={"de"'))throw Error('translation substitution')
fs.writeFileSync('worker/dashboard.js',s)
