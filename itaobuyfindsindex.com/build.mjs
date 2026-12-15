import fs from 'node:fs'
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8')
const inject=(name,value)=>'const '+name+'='+JSON.stringify(value)+';\n'
const moduleSource=file=>read(file).replace(/^import .*\n/gm,'').replace(/\bexport (?=const |let |async function |function )/g,'')
function wrap(files,bindings){
 const list=bindings.join(',')
 return 'const {'+list+'}=(()=>{\n'+files.map(moduleSource).join('\n')+'\nreturn {'+list+'};})();\n'
}
const worker=[
 inject('sitemapIds',JSON.parse(read('sitemap-ids.json'))),
 inject('brandAssets',Object.fromEntries(['logo.png','favicon.ico'].map(name=>[name,fs.readFileSync('brand/'+name).toString('base64')]))),
 inject('seed',JSON.parse(read('rates-seed.json'))),
 wrap(['money.mjs'],['currencies','ratesResponse','priceTag']),
 inject('css',['theme.css','product.css','visual.css'].map(read).join('\n')),
 wrap(['locale-west.mjs'],['westCopy']),
 wrap(['locale-east.mjs'],['eastCopy']),
 wrap(['catalog-locales.mjs','i18n.mjs'],['languages','copy','pageNames','localName','localOption','sourceQuery']),
 wrap(['source.mjs'],['catalog','detail','sellerData','imageUrl']),
 wrap(['product.mjs'],['productView']),
 wrap(['visual-data.mjs','visual.mjs'],['visualView','visualApi','imageNames']),
 moduleSource('production.mjs'),moduleSource('app.mjs')
]
fs.mkdirSync('dist/server',{recursive:true})
let code=worker.join('\n')
for (const name of ['visualClient','bindProduct','moneyScript','bindLanguagePicker']) {
 const start=code.indexOf('function '+name+'(')
 const end=code.indexOf('\n}',start)+2
 const call=name+'.toString()'
 if(start<0||end<=start||!code.includes(call)) throw Error('Missing browser entry '+name)
 const source=code.slice(start,end)
 new Function('('+source+')')
 code=code.slice(0,start)+code.slice(end)
 code=code.replace(call,()=>JSON.stringify(source))
}

fs.writeFileSync("dist/server/index.js",code)
