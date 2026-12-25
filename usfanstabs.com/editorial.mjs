const slugs=['compare-usfans-finds','weidian-sku-links','sneaker-qc','shipping-calculator','image-search','hoodie-size-guide','currency-costs','parcel-consolidation','tracking','returns-exchanges']
const translatedPages=new Map()
async function paragraphs(i,lang){
 const lines=guides[i].map(x=>x.replace(/^## /,''))
 if(pretranslated[lang]?.[i])return pretranslated[lang][i]
 if(lang==='en')return lines
 if(lang==='zh-CN'&&chinese[i])return chinese[i]
 const key=lang+i
 if(translatedPages.has(key))return translatedPages.get(key)
 const batches=[]
 for(const line of lines){
  if(!batches.length||batches.at(-1).join('').length+line.length>1850)batches.push([])
  batches.at(-1).push(line)
 }
 const translate=async block=>{
  try{
   const p=new URLSearchParams({client:'gtx',sl:'en',tl:lang,dt:'t',q:block.join('\n').replaceAll('USFans','ZXQ77QXZ')})
   const res=await fetch('https://translate.googleapis.com/translate_a/single?'+p,{signal:AbortSignal.timeout(5200),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':86400,'400-599':0}}})
   const out=(await res.json())[0].map(x=>x[0]).join('').trim().replace(/ZXQ\s*77\s*QXZ/gi,'USFans').split(/\n+/)
   if(out.length===block.length&&out.every(x=>x.trim()))return out
  }catch{}
  return block
 }
 const result=(await Promise.all(batches.map(translate))).flat()
 if(result.every((x,n)=>x!==lines[n]||x.length<45))translatedPages.set(key,result)
 return result
}
function sections(lang,base,t){
 const a=words[lang],qa=Array.from({length:24},(_,i)=>[a[11+i*2],a[12+i*2]])
 const faq=(limit=24)=>'<section class="faq" id="faq"><h2><a href="'+base+'faq/">'+escape(t.faq)+'</a></h2>'+qa.slice(0,limit).map(([q,r])=>'<details><summary>'+escape(q)+'</summary><p>'+escape(r)+'</p></details>').join('')+(limit<24?'<a class="more" href="'+base+'faq/">'+escape(t.faq)+' (24)</a>':'')+'</section>'
 const card=i=>'<a href="'+base+'articles/'+slugs[i]+'/">'+escape(a[i+1])+'</a>'
 const list='<section class="stories"><h2><a href="'+base+'articles/">'+escape(a[0])+'</a></h2><div>'+slugs.map((_,i)=>card(i)).join('')+'</div></section>'
 return {a,qa,faq,list,card}
}
async function articlePage(i,lang,base,t,section){
 const lines=await paragraphs(i,lang)
 const h=section.a[i+1]
 const links=['spreadsheet','product/6045','product/6045','faq','image-search','categories','spreadsheet','faq','faq','faq']
 const labels=[t.sheet,t.styles,t.qc,t.faq,t.imgSearch,t.categories,t.sheet,t.faq,t.faq,t.faq]
 const needsBrief=briefs[lang]?.[i]&&lines.some((x,j)=>x===guides[i][j].replace(/^## /,'')&&x.length>60)
 const related=[[6,3,1],[12,13,14],[16,17],[19,9],[4,5,6],[18,10],[7,8,9],[20,19],[21,23],[22,23,17]][i]
 const abridged=needsBrief?'<p>'+escape(briefs[lang][i])+'</p>'+related.map(j=>'<h2>'+escape(section.qa[j][0])+'</h2><p>'+escape(section.qa[j][1])+'</p>').join('')+'<a lang="en" href="/en/articles/'+slugs[i]+'/">English · '+escape(words.en[i+1])+'</a>':''
 const body='<article class="reading"><a href="'+base+'articles/">'+escape(section.a[0])+'</a><h1>'+escape(h)+'</h1>'+(abridged||lines.map((x,n)=>guides[i][n].startsWith('## ')?'<h2>'+escape(x)+'</h2>':'<p>'+escape(x)+'</p>').join(''))+'<div class="resources"><a href="'+base+links[i]+'/">'+escape(labels[i])+'</a><a href="https://www.usfans.com/faq" rel="external">USFans · '+escape(t.faq)+'</a></div>'+section.card((i+1)%10)+'</article>'
 return {body,title:h,description:needsBrief?briefs[lang][i]:lines[0],schema:{'@context':'https://schema.org','@type':'Article',headline:h,inLanguage:lang,description:needsBrief?briefs[lang][i]:lines[0]}}
}