import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f)),lines=f=>read(f).trim().split('\n').flatMap(l=>l.split('|'))
const dicts={},readers={},langs=json('langs.json'),en=[...lines('faq.txt'),...lines('content.txt')],labels=lines('labels.txt')
const linesNav=Object.fromEntries(read("nav.txt").trim().split("\n").map(x=>{let [l,...v]=x.split("|");return [l,v]}))
for(const r of langs){
 let lang=r[0],file='i18n/'+lang+'.json',d=fs.existsSync(file)?json(file):{}
 if(fs.existsSync('i18n/custom-'+lang+'.txt')){let a=lines('i18n/custom-'+lang+'.txt');a.forEach((x,i)=>{if(x)d[labels[i]]=x})}
 for(const k in d)if(!d[k]||/<unk>|⁇|(.{4})\1{3}/.test(d[k]))delete d[k]
 Object.assign(d,{'Spreadsheet':r[2],'Categories':r[4],'Saved':r[6],'Retry':r[20],'No matches found':r[19]})
 ;['Shoes','Hoodies','T-shirts','Jackets','Pants','Hats','Accessories','Sets','Electronics','Other','Jerseys'].forEach((k,i)=>d[k]=r[8+i])
 const nav=linesNav[lang];if(nav)[1,4,5,6,7,8,36,26,27,28,29,30,33,180,121].forEach((k,i)=>d[labels[k-1]]=nav[i]);if(nav)d[labels[10]]=r[5]+"…" 
 if(lang==='en')d={}
 const terms=labels.slice(labels.indexOf('Color')).sort((a,b)=>b.length-a.length)
 for(let k of terms)if(d[k])d[k.toLowerCase()]=d[k]
 dicts[lang]=d
 const f='i18n/reader-'+lang+'.json',reader=fs.existsSync(f)?json(f):en
 readers[lang]=reader.map((x,i)=>!x||/<unk>|⁇|(.{4})\1{3}/.test(x)?en[i]:x)
}
const resources={langs,dicts,readers,terms:labels.slice(labels.indexOf('Color')).sort((a,b)=>b.length-a.length).join('|'),rows:json('catalog.json'),cover:json('cover.json'),fx:json('fx.json'),logo:read('logo.svg'),icon:fs.readFileSync('icon.png').toString('base64'),template:read('index.html').replace('CSS_HERE',()=>read('style.css')),js:['view.js','photo.js','match.js','book.js','client.js'].map(read).join('\n;\n'),fp:read('fingerprints.json')}
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js','const R='+JSON.stringify(resources)+';\n'+read('source.js').replace('export async','async')+'\n'+read('view.js')+'\n'+read('worker.mjs'))
