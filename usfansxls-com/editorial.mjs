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
 const start=lang==='en'?'<h2>'+focus[i][0]+'</h2><p>'+focus[i][1]+'</p>':''
 const body='<article class="reading"><a href="'+base+'articles/">'+escape(section.a[0])+'</a><h1>'+escape(h)+'</h1>'+start+(abridged||lines.map((x,n)=>guides[i][n].startsWith('## ')?'<h2>'+escape(x)+'</h2>':'<p>'+escape(x)+'</p>').join(''))+'<div class="resources"><a href="'+base+links[i]+'/">'+escape(labels[i])+'</a><a href="https://www.usfans.com/faq" rel="external">USFans · '+escape(t.faq)+'</a></div>'+section.card((i+1)%10)+'</article>'
 return {body,title:h,description:needsBrief?briefs[lang][i]:lines[0],schema:{'@context':'https://schema.org','@type':'Article',headline:h,inLanguage:lang,description:needsBrief?briefs[lang][i]:lines[0]}}
}
const focus=[
['A 60-second test for a duplicate listing','Save the first find with the heart button. On the second page, copy the Weidian link and read the number after itemID. If that number matches but the pictures differ, compare the selected options before treating the two prices as competing offers. A set and a single piece can share one listing. Keep a note of what is included, then remove the duplicate from Saved. That gives you a shortlist you can reopen without relying on the order of search results.'],
['Keep three identifiers separate','The number in a spreadsheet page address points to a catalog entry. The marketplace number identifies a listing. A SKU identifies an option inside that listing. To check your saved choice, open the copied link in another tab and read back the colour and size. When those fields reset, save the option text alongside the link. The agent may need you to make the selection again. A screenshot of your highlighted size helps settle questions when two sellers use different size conventions.'],
['Ask for one photograph that resolves a doubt','If one shoe appears taller, ask for both heels in the same frame with the soles flat on a level surface. A second angled photograph of the taller shoe adds little. For sizing, ask for a tape reading along the removable insole where available. Record where the tape begins and ends. A photograph from a previous order may explain the construction, but it cannot establish which size has been picked for yours. Check the order identifier before acting on a warehouse image.'],
['Try a second box size before committing','Enter a two-kilogram parcel measuring 40 × 30 × 20 cm with a hypothetical divisor of 6,000. That gives a volumetric weight of four kilograms. Change only the height to 15 cm and it falls to three kilograms. Now replace the divisor and rate with those for your own route. If the service uses weight bands, compare the two official quotes as well. The difference between those quotes is the useful budget for repacking.'],
['Run the same photo through two crops','Start with the whole product and keep the edges visible. For your second search, remove the shop watermark, the price strip and any neighbouring products. Compare the overlap between the two result sets. A listing that appears in both deserves a closer look at the stitching or panel layout. In a collage of four colours, crop each colour separately. The largest patch of background can otherwise dominate the visual match.'],
['Measure the layer you actually wear','Take a hoodie that fits over your usual base layer. Lay it flat, close the zip, straighten the hem and record the distance between the underarm seams. Repeat at the lower ribbing. A boxy cut can match your chest measurement and still sit too high when the ribbing contracts. For a dropped shoulder, measure from the centre back of the neck to the cuff so a different shoulder seam does not distort the comparison.'],
['Reconcile a converted price with checkout','Keep the original yuan amount in your note. When the cart is ready, divide the amount charged in your currency by the yuan subtotal for the same items. Exclude separately listed delivery charges and coupons before dividing. Compare that result with the display conversion on the product page. If the gap is larger than you expected, look for a change in quantity, a priced option or a minimum service charge before assuming the exchange rate caused it.'],
['Test whether one item changes the parcel','Write down the packed dimensions before adding the largest item. Ask for the revised dimensions after it goes in. A lightweight box can force the entire shipment into a larger size band. Compare the combined quote with the sum of two smaller quotes, including both starting charges. A split is only useful when both parcels qualify for suitable routes and the saving is enough to justify tracking two deliveries.'],
['Build a timeline from the two tracking numbers','Label one row seller to warehouse and another warehouse to destination. Record a carrier, the last physical scan and its time zone for each. The first number can show delivery while the second has yet to receive a parcel. Paste the international number into the tracking shortcut when it becomes available. If the destination carrier issues a replacement, keep both references so support can connect the handoff events.'],
['Send a comparison that support can reproduce','Put the option you ordered and the label you received next to each other in one message. Include the order reference, the seller selection and a warehouse image showing the mismatch. If the disputed issue is a measurement, show both ends of the tape. Ask which return window applies to that order and when it closes. A replacement may take longer than a refund followed by a separate purchase, so check availability before choosing.']
]
