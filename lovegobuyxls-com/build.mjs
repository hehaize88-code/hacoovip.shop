import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {visualClient} from './browser-scripts.mjs'
const read=f=>fs.existsSync(f)?fs.readFileSync(f,'utf8'):gunzipSync(Buffer.from(fs.readdirSync('data-parts/'+f.replace(/\.mjs$/,'')).sort().map(p=>fs.readFileSync('data-parts/'+f.replace(/\.mjs$/,'')+'/'+p,'utf8')).join(''),'base64')).toString('utf8')
const inject=(k,v)=>'const '+k+'='+JSON.stringify(v)+';\n'
const strip=f=>read(f).replace(/^import .*\n/gm,'').replace(/\bexport (?=const |let |async function |function )/g,'')
const wrap=(files,bindings)=>'const {'+bindings.join(',')+'}=(()=>{\n'+files.map(strip).join('\n')+'\nreturn {'+bindings.join(',')+'};})();\n'
const sections=[
inject('officialLogo',fs.readFileSync('brand/logo.png').toString('base64')),
inject('officialIcon',fs.readFileSync('brand/favicon.ico').toString('base64')),
inject('seed',JSON.parse(read('rates-seed.json'))),
inject('catalogIDs',JSON.parse(read('catalog-ids.json'))),
inject('visualClientSource',visualClient.toString()),
inject('designCss',read('design.css')),
inject('longGuides',JSON.parse(read('long-guides.json'))),
inject('marketplaceLookup',JSON.parse(read('marketplace-lookup.json'))),
wrap(['money.mjs'],['currencies','ratesResponse','priceTag']),
wrap(['locale-west.mjs'],['westCopy']),
wrap(['locale-east.mjs'],['eastCopy']),
wrap(['catalog-locales.mjs','option-phrases.mjs','i18n.mjs'],['languages','copy','pageNames','localName','localOption','sourceQuery']),
wrap(['source.mjs'],['catalog','detail','coverageBatch']),
wrap(['visual-data.mjs','visual.mjs'],['visualView','visualApi','coverageReport','imageMeta']),
strip('editorial.mjs'),read('worker.mjs')
]
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',sections.join('\n'))
