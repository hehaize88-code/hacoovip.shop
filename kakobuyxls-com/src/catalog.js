
const cats=[['shoes',4,'shoes'],['hoodies-sweaters',5,'sweats'],['t-shirts',6,'shirts'],['jackets',7,'jackets'],['pants-shorts',8,'pants'],['accessories',10,'acc'],['headwear',9,'hats'],['short-sets',11,'sets'],['electronics',12,'elec'],['jersey',15,'jersey'],['other-stuff',13,'other']]
const langs='en zh-CN zh-TW es fr de it pt nl pl ru ja ko ar tr sv da no fi cs ro el th vi'.split(' ')
const locales={...languages,'zh-TW':'繁體中文',ar:'العربية',no:'Norsk',tr:'Türkçe',ru:'Русский'}
const trad=s=>String(s).replace(/[\u3400-\u9fff]/gu,ch=>classic[ch]||ch)
function ui(l){
 const lang=l==='zh-TW'?'zh-CN':l
 const t={...strings[lang],...copy[lang],...fixes[l]}
 if(l!=='en'&&!l.startsWith('zh'))t.guide10=t.export+' · Excel / CSV'
 if(l==='en'||l.startsWith('zh'))t.intro=strings[lang].intro
 if(l==="zh-TW")for(const k in t)t[k]=trad(t[k])
 return t
}
const regexes={}
function extraName(s,l){
 let d=words[l],reg=regexes[l]||=wordPattern(Object.keys(d))
 let value=localOption(s,'en')
 if(/^laurent short sleeved shirt$/i.test(value))return 'Laurent '+d['short sleeved shirt']
 if(l==='ru'&&/^gray$/i.test(value))return 'Серый'
 return value.replace(reg,w=>d[w.toLowerCase()]||w)
}
async function translateLabels(names,l,kind='title'){
 const lang=l==='zh-TW'?'zh-CN':l
 const values=[...new Set(names.filter(Boolean))]
 const map=words[l]?new Map(values.map(s=>[s,extraName(s,l)])):await pageNames(values,lang,kind)
 return s=>{
  let a=map.get(s)||s||''
  if(l==='zh-TW')a=trad(a)
  return a
 }
}
const feedUrl=(tid,sort,page)=>defaultList.replace('tid=1&','tid='+tid+'&').replace('sort=new&sort_asc=desc','sort='+({asc:'price&sort_asc=asc',desc:'price&sort_asc=desc',popular:'click&sort_asc=desc',new:'new&sort_asc=desc'}[sort]||'new&sort_asc=desc'))+(page>1?'&page='+page:'')
const loadPage=async(tid,sort,page)=>parseCards(await read(feedUrl(tid,sort,page),true))
const totals=new Map()
async function countCatalog(tid){
 if(totals.get(tid)?.expires>Date.now())return totals.get(tid).n
 let p=hints[tid]||1
 let items=await loadPage(tid,'new',p)
 while(!items.length&&p>1)items=await loadPage(tid,'new',--p)
 while(items.length===60&&p<200){

 const next=await loadPage(tid,'new',p+1)
 if(!next.length||next[0]?.id===items[0]?.id)break
 p++;items=next;
 }
 const n=(p-1)*60+items.length
 if(n)totals.set(tid,{n,expires:Date.now()+300000})
 return n
}
const popbits=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length)
let bytes
function photoMatches(sig){
 if(!/^[a-f0-9]{58}$/i.test(sig))return []
 const d=Uint8Array.from(sig.match(/../g),q=>parseInt(q,16)),best=new Map()
 bytes||=Uint8Array.from(atob(fingerprints[1]),x=>x.charCodeAt(0))
 for(let i=0,j=0;i<fingerprints[0].length;i++,j+=29){
 let score=0
 for(let k=0;k<16;k++)score+=popbits[d[k]^bytes[j+k]]*(k<8?.65:.35)
 if(score>28)continue
 for(let k=16;k<28;k++)score+=Math.abs(d[k]-bytes[j+k])/153
 score+=Math.min(5,3*Math.abs((d[28]<<24>>24)-(bytes[j+28]<<24>>24))/32)
 if(score<29)for(let id of fingerprints[0][i])best.set(id,Math.min(best.get(id)??100,score))
 }
 return [...best].sort((a,b)=>a[1]-b[1]).slice(0,10).map(i=>i[0])
}
async function getItems(ids){
 const list=[]
 for(let i=0;i<ids.length;i+=5)list.push(...await Promise.all(ids.slice(i,i+5).map(async id=>{
 const d=await detail(id).catch(()=>null)
 return d&&{name:d.name,image:d.image,id:d.id,price:d.price,wid:d.marketplaceId}
 })))
 return list.filter(Boolean)
}
async function fetchRows({l,cat,q,page,sort,ids,signature}){
 let rows,n,tid=cats.find(c=>c[0]===cat)?.[1]||1
 if(ids||signature){
 rows=await getItems(signature?photoMatches(signature):ids);n=rows.length
 }else if(q){
 let keyword=sourceQuery(q,l==='zh-TW'?'zh-CN':l);const catKey=cats.find(c=>ui(l)[c[2]]===q);if(catKey)keyword=catKey[0].split('-')[0]
 let html=await read('/search.html?'+new URLSearchParams({channelid:2,keywords:keyword,page}),true)
 rows=parseCards(html);n=Number(html.match(/id="search-count">\s*([\d,]+)/)?.[1].replaceAll(',',''))||rows.length
 if(sort==='asc'||sort==='desc')rows.sort((a,b)=>(sort==='asc'?1:-1)*(+a.price-b.price))
 }else{
 ;[rows,n]=await Promise.all([loadPage(tid,sort,page),countCatalog(tid).catch(()=>0)])
 }
 let label=await translateLabels(rows.map(x=>x.name),l)
 return {rows:rows.map(x=>({...x,name:label(x.name)})),n,pages:Math.max(1,Math.ceil(n/60))}
}

