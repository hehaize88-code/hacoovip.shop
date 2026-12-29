import './build.mjs'
import fs from 'node:fs'
import {packedTitles} from './catalog-locales.mjs'
const base='https://raw.githubusercontent.com/hehaize88-code/hacoovip.shop/835e7a91563f4e4c0335f0a8160995fc9057342d/superbuyxls-com/'
let code=fs.readFileSync('dist/server/index.js','utf8')
const from=code.indexOf('const imageReferences='),end=code.indexOf('let signatures,',from)
if(from<0||end<0)throw Error('image data')
code=code.slice(0,from)+`let imageReferences=[],imageSignatures=''
async function loadRefs(){
 if(imageReferences.length)return
 const raw=await asset('visual-data.mjs')
 const get=name=>JSON.parse(raw.split('export const '+name+'=')[1].split(';')[0])
 const refs=get('imageReferences'),sig=get('imageSignatures')
 if(!refs.length||!sig.length)throw Error('image index')
 imageReferences=refs;imageSignatures=sig
}
`+code.slice(end)
code=code.replace('async function visualApi(request) {','async function visualApi(request) {await loadRefs();')
code=code.replace(/const packedTitles=\{[\s\S]*?\n\}/,'const packedTitles='+JSON.stringify({en:packedTitles.en})).replace('async function titleDictionary(lang) {',`async function titleDictionary(lang) {
 if(!packedTitles[lang])try{const raw=await asset('catalog-locales.mjs');Object.assign(packedTitles,JSON.parse(raw.split('export const packedTitles=')[1].trim().replace(/;$/,'')))}catch{}`)
code+=`\nasync function asset(name){const res=await fetch('${base}'+name,{cf:{cacheEverything:true,cacheTtl:86400},signal:AbortSignal.timeout(7000)});if(!res.ok)throw Error('Asset unavailable');return res.text()}\n`
code=code.replace(/const originCache="([^"]+)";/,(_,s)=>'const originCache=['+s.match(/.{1,6000}/g).map(v=>JSON.stringify(v)).join(',\n')+'].join("");')
fs.writeFileSync('dist/dashboard.js',code)
