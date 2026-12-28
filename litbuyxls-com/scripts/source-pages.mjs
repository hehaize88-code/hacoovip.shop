import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
import {parseCards,detail} from '../src/source.js'
const pack=v=>gzipSync(JSON.stringify(v)).toString('base64')
const path=process.env.CNFANSHP_HTML
const pages=[],ids=new Set()
for(const [tid,count] of Object.entries({4:25,5:17,6:12,7:10,8:11,9:4,10:6,11:1,12:3,13:14,15:2})){
 for(let p=1;p<=count;p++){
 const url='https://cnfanshp.com/index.php?m=home&c=Lists&a=index&tid='+tid+'&sort=new&sort_asc=desc&ZXljbXM=1&page='+p
 const html=path?fs.readFileSync(path+'/cat'+tid+'-'+p,'utf8'):execFileSync('curl',['-fsSL','--retry','2',url],{encoding:'utf8'})
 const rows=parseCards(html)
 if(!rows.length||rows.some(r=>!Number.isFinite(+r.price)))throw Error(url)
 for(const r of rows)if(!ids.has(r.id)){ids.add(r.id);pages.push([r.id,r.name,r.price,r.image.slice(20),r.views,r.date,+tid])}
 }
}
if(ids.size<6000)throw Error('Incomplete source pages')
const warm={}
if(path){
 const original=global.fetch
 global.fetch=async url=>new Response(fs.readFileSync(path+'/d'+url.pathname.match(/(\d+)\.html/)[1]))
 for(let name of fs.readdirSync(path).filter(f=>/^d\d+$/.test(f))){
 try{let d=await detail(name.slice(1));if(d&&d.image&&d.marketplaceId)warm[d.id]=d}catch{}
 }
 global.fetch=original
}
console.log('Verified cnfanshp source pages',ids.size,'details',Object.keys(warm).length)
for(let a of pages)if(!a[3]&&warm[a[0]])a[3]=warm[a[0]].image.slice(20)
export const packedPages=pack(pages),packedDetails=pack(warm)
