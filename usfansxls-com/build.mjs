import fs from 'node:fs'
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8')
const inject=(name,value)=>'const '+name+'='+JSON.stringify(value)+';\n'
const moduleSource=file=>read(file).replace(/^import .*\n/gm,'').replace(/\bexport (?=const |let |async function |function )/g,'')
function wrap(files,bindings){
 const list=bindings.join(',')
 return 'const {'+list+'}=(()=>{\n'+files.map(moduleSource).join('\n')+'\nreturn {'+list+'};})();\n'
}
const worker=[
 inject('css',['theme.css','product.css','visual.css','edition.css','xls.css'].map(read).join('\n')),
 inject('seed',JSON.parse(read('rates-seed.json'))),
 wrap(['money.mjs'],['currencies','ratesResponse','priceTag','moneyScript']),
 inject('favicon',fs.readFileSync('brand/favicon.png').toString('base64')),
 inject('brandLogo',fs.existsSync('brand/logo.webp')?fs.readFileSync('brand/logo.webp').toString('base64'):''),
 wrap(['locale-west.mjs'],['westCopy']),
 wrap(['locale-east.mjs'],['eastCopy']),
 wrap(['catalog-locales.mjs','i18n.mjs'],['languages','copy','pageNames','localName','localOption','cleanOption','sourceQuery']),
 wrap(['source.mjs'],['catalog','detail','sellerData','read','defaultList','parseCards']),
 wrap(['product.mjs'],['productView']),
 wrap(['visual-data.mjs','visual.mjs'],['visualView','visualApi','thumbs','photoMap','imageNames','pendingSellers']),
 inject('words',JSON.parse(read('editorial.json'))),
 inject('guides',Array.from({length:10},(_,i)=>read('guide-'+(i+1)+'.txt').split(/\n/).filter(Boolean))),
 inject('briefs',JSON.parse(read('short-guides.json'))),
 inject('pretranslated',JSON.parse(read('translations.json'))),
 inject('chinese',fs.existsSync('chinese.json')?JSON.parse(read('chinese.json')):[]),
 moduleSource('editorial.mjs'),moduleSource('production.mjs'),moduleSource('xls.mjs'),moduleSource('app.mjs')
]
fs.mkdirSync('worker',{recursive:true})
// Capture browser code before Wrangler instruments nested functions.
let bundle=worker.join('\n')
for(const name of ['bindLanguagePicker','moneyScript','bindProduct','visualClient','toolsClient']){
 const start=bundle.indexOf((name==='compare'?'async ':'')+'function '+name+'(')
 const end=bundle.indexOf(name==='compare'?"\n return new Response('<!DOCTYPE html><html lang=\"zh-CN\"":"\n}",start)+(name==='compare'?0:2)
 if(start<0||end<=start)throw Error(name)
 const source=bundle.slice(start,end)
 new Function('return ('+source+')')
 bundle=bundle.replace(name+'.toString()',()=>JSON.stringify(source))
}
fs.writeFileSync('worker/index.js',bundle)
