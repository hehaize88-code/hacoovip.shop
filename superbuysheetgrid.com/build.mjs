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
// Capture client code before the Worker bundler can add server-only helpers.
const files=fs.readdirSync('product-labels').filter(p=>p.endsWith('.json')).sort()
const labelLanguages={},rows=new Map()
for(const [i,file] of files.entries()){
 const lang=file.slice(0,-5).replace('zh-cn','zh-CN')
 labelLanguages[lang]=i
 for(const [name,value] of Object.entries(JSON.parse(read('product-labels/'+file)))){
  const key=name.toLowerCase().trim().replace(/\s+/g,' ')
  if(!rows.has(key)) rows.set(key,Array(files.length).fill(null))
  rows.get(key)[i]=value
 }
}
const worker=[
 inject('browserScripts',Object.fromEntries(Object.entries(clientFunctions).map(([name,fn])=>[name,fn.toString()]))),
 inject('css',['theme.css','product.css','visual.css'].map(read).join('\n')),
 inject('seed',JSON.parse(read('rates-seed.json'))),
 wrap(['money.mjs'],['currencies','ratesResponse','priceTag']),
 inject('favicon',fs.readFileSync('brand/favicon.svg').toString('base64')),
 inject('brandLogo',fs.readFileSync('brand/logo.svg').toString('base64')),
 wrap(['locale-west.mjs'],['westCopy']),
 wrap(['locale-east.mjs'],['eastCopy']),
 inject('labelLanguages',labelLanguages),
 'const labelDictionary=new Map('+JSON.stringify([...rows])+');',
 wrap(['catalog-locales.mjs','i18n.mjs'],['languages','copy','pageNames','localName','localOption','sourceQuery']),
 wrap(['source.mjs'],['catalog','detail','sellerData']),
 wrap(['product.mjs'],['productView']),
 inject('imageReferences',catalogIndex.imageReferences), inject('imageSignatures',catalogIndex.imageSignatures),
 inject('imageNames',catalogIndex.imageNames), inject('imageMeta',catalogIndex.imageMeta),
 inject('pendingSellers',catalogIndex.pendingSellers),
 wrap(['visual.mjs'],['visualView','visualApi']),
 moduleSource('app.mjs')
]
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',worker.join('\n'))
