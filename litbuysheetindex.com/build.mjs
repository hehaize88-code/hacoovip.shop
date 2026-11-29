import * as clientFunctions from './browser-scripts.mjs'
import * as catalogIndex from './visual-data.mjs'
import fs from 'node:fs'
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8')
const inject=(name,value)=>'const '+name+'='+JSON.stringify(value)+';\n'
const moduleSource=file=>read(file).replace(/^import .*\n/gm,'').replace(/\bexport (?=const |let |async function |function )/g,'')
function wrap(files,bindings){
 const list=bindings.join(',')
 return 'const {'+list+'}=(()=>{\n'+files.map(moduleSource).join('\n')+'\nreturn {'+list+'};})();\n'
}
// Package only images supplied by the selected catalog.
const refs=[], signatures=[], packed=Buffer.from(catalogIndex.imageSignatures,'base64')
for(const [i,row] of catalogIndex.imageReferences.entries()){
 if(!row[0].startsWith('/uploads/'))continue
 refs.push(row)
 signatures.push(packed.subarray(i*29,(i+1)*29))
}
// Capture client code before the Worker bundler can add server-only helpers.
const worker=[
 inject('browserScripts',Object.fromEntries(Object.entries(clientFunctions).map(([name,fn])=>[name,fn.toString()]))),
 inject('css',['theme.css','product.css','visual.css'].map(read).join('\n')),
 inject('seed',JSON.parse(read('rates-seed.json'))),
 wrap(['money.mjs'],['currencies','ratesResponse','priceTag']),
 inject('favicon',fs.readFileSync('brand/favicon.png').toString('base64')),
 inject('brandLogo',fs.readFileSync('brand/logo.png').toString('base64')),
 wrap(['locale-west.mjs'],['westCopy']),
 wrap(['locale-east.mjs'],['eastCopy']),
 wrap(['catalog-locales.mjs','i18n.mjs'],['languages','copy','pageNames','localName','localOption','sourceQuery']),
 wrap(['source.mjs'],['catalog','detail']),
 wrap(['product.mjs'],['productView']),
 inject('imageReferences',refs), inject('imageSignatures',Buffer.concat(signatures).toString('base64')),
 inject('imageNames',catalogIndex.imageNames),
 inject('imageMeta',{sourceImages:refs.length,sourceProducts:Object.keys(catalogIndex.imageNames).length,searchableSourceProducts:new Set(refs.flatMap(r=>r.slice(1))).size}),
 wrap(['visual.mjs'],['visualView','visualApi']),
 moduleSource('app.mjs')
]
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',worker.join('\n'))
