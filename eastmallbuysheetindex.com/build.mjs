import fs from 'node:fs'
const read=n=>fs.readFileSync(n,'utf8')
const body=f=>read(f).replace(/^import .*$/gm,'').replace(/^export (?!default)/gm,'')
const css=['theme.css','product.css','visual.css','style.css'].map(read).join('\n')
const brandAssets=Object.fromEntries(['logo.png','favicon.jpg'].map(n=>[n,fs.readFileSync(n).toString('base64')]))
const consts='const css='+JSON.stringify(css)+',brandAssets='+JSON.stringify(brandAssets)+',seed='+read('rates-seed.json')+';'
let code=[consts,...['locale.js','source.mjs','money.mjs','index-source.mjs','visual.mjs','product.mjs','seo.js','analytics.js','app.mjs'].map(body)].join('\n')
// Capture standalone browser scripts before Wrangler can add Worker-only helpers.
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
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',code)
