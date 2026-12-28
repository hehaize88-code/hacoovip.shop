import {packedPages,packedDetails} from './source-pages.mjs'
import fs from 'node:fs'
const read=f=>fs.readFileSync('src/'+f,'utf8')
const json=f=>JSON.parse(read(f+'.json'))
const strings={en:json('en')}
for(let f of fs.readdirSync('src/locale'))strings[f.slice(0,-5)]=json('locale/'+f.slice(0,-5))
for(let l in strings)Object.assign(strings[l],json('guide-'+l))
const palettes=Object.fromEntries(read('palette.txt').trim().split('\n').map(row=>{const [l,...words]=row.split('|');if(words.length!==21)throw Error(l);return [l,words]}))
import {parseCards} from '../src/source.js'
import {execFileSync} from 'node:child_process'
const firstPage='https://cnfanshp.com/index.php?m=home&c=Lists&a=index&tid=1&sort=click&sort_asc=desc&ZXljbXM=1'
const initialRows=parseCards(process.env.CATALOG_HTML?fs.readFileSync(process.env.CATALOG_HTML,'utf8'):execFileSync('curl',['-fsSL','--retry','2','--max-time','35',firstPage],{encoding:'utf8'}))
if(initialRows.length!==60||initialRows.some(x=>!x.image||!Number.isFinite(+x.price)))throw Error('Incomplete cnfanshp first page')
fs.mkdirSync('worker',{recursive:true})
const newRows=parseCards(process.env.NEW_HTML?fs.readFileSync(process.env.NEW_HTML,'utf8'):execFileSync('curl',['-fsSL','--retry','2',firstPage.replace('sort=click','sort=new')],{encoding:'utf8'}))
const fxSeed=JSON.parse(process.env.RATES?fs.readFileSync(process.env.RATES,'utf8'):execFileSync('curl',['-fsSL','https://open.er-api.com/v6/latest/CNY'],{encoding:'utf8'}))
const brand=Object.fromEntries(['logo','favicon'].map(k=>[k,fs.readFileSync('brand/'+k+'.png','base64')]))
const vars={packedPages,packedDetails,brand,fxSeed,newRows,initialRows,productIds:json("ids"),palettes,strings,fixes:json('fixes'),words:Object.fromEntries(['ar','ru','no','tr'].map(l=>[l,json(l+'words')])),classic:json('trad'),fingerprints:json('fingerprints'),hints:{1:101,4:25,5:17,6:12,7:10,8:11,9:4,10:6,11:1,12:3,13:14,15:2},css:read('style.css')+'\n'+read('palette.css')+'\n'+read('shop.css'),client:['photo','book','client','palette','shop'].map(f=>read(f+'.js')).join('\n')}
const code=['catalog-locales.mjs','locale-east.mjs','locale-west.mjs','i18n.mjs','source.js','catalog.js','page-cache.js','store.js','stories.js','render.js','live.js'].map(read).join('\n').replace(/^import .*|^export \{.*$/gm,'').replace(/^export /gm,'')
fs.writeFileSync('worker/index.js',"import {gaCode,verification} from './settings.js';\n"+Object.entries(vars).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').join('\n')+'\n'+code+'\nexport default {async fetch(req,env,ctx){try{return await render(req,ctx)}catch(e){console.error(e.message);let l=new URL(req.url).pathname.split("/")[1];let t=ui(langs.includes(l)?l:"en");return new Response(\'<meta charset="utf-8"><main style="padding:10%;font:22px system-ui">LitBuy XLS<p>\'+t.error+\'</p><button onclick="location.reload()">\'+t.retry+\'</button></main>\',{status:503,headers:{"content-type":"text/html;charset=utf-8"}})}}}\n')

