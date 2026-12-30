const translations=new Map()
async function paragraphs(g,lang){
 if(lang==='en')return g.lines
 if(words[lang.split('-')[0]+'-'+g.slug])return words[lang.split('-')[0]+'-'+g.slug]
 const chunks=[]
 for(let line of g.lines){
  if(!chunks.length||chunks.at(-1).join('\n').length+line.length>2000)chunks.push([])
  chunks.at(-1).push(line)
 }
 return (await Promise.all(chunks.map(async (lines,i)=>{
  const key=lang+g.slug+i
  if(translations.has(key))return translations.get(key)
  try{
   const params=new URLSearchParams({client:'gtx',sl:'en',tl:lang,dt:'t',q:lines.join('\n')})
   const r=await fetch('https://translate.googleapis.com/translate_a/single?'+params,{signal:AbortSignal.timeout(6000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':604800,'400-599':0}}})
   const data=await r.json(),out=data[0].map(x=>x[0]).join('').trim().split(/\s*\n\s*/)
   if(out.length===lines.length && out.every(Boolean)){translations.set(key,out);return out}
  }catch{}
  return lines
 }))).flat()
}
async function editorialView(lang,route,slug,base,e,t){
 const a=words[lang],label=a[0],root=base+'articles/',link=i=>root+guides[i].slug+'/'
 const out={label:['Articles','Artikel','Artículos','Articles','Articoli','Artykuły','Artigos','选购文章','Artikelen','Articole','Artiklar','Artikler','Artikkelit','Άρθρα','Články','Cikkek','Статии','Články','Članci','記事','기사','Bài viết','บทความ','Artikel'][Object.keys(languages).indexOf(lang)]}
 const schema=o=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...o}).replace(/</g,'\\u003c')+'</script>'
 if(route==='home'||route==='faq'){
 const faqs=Array.from({length:24},(_,i)=>[a[21+2*i],a[22+2*i]])
 const entries=faqs.map(([q,r])=>'<details><summary>'+e(q)+'</summary><p>'+e(r)+'</p></details>')
 out.faq='<section class="faq"><h1>'+e(t.faq)+'</h1>'+entries.join('')+'</section>'+schema({'@type':'FAQPage',mainEntity:faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})
 out.shortFaq='<section class="faq"><h2>'+t.faq+'</h2>'+entries.slice(0,4).join('')+'<a class="explore" href="'+base+'faq/">'+t.faq+' (24) →</a></section>'
 }
 if(route!=='articles'&&route!=='home')return out
 const cards=guides.map((g,i)=>'<a class="story" href="'+link(i)+'"><small>'+String(i+1).padStart(2,'0')+' ↗</small><h3>'+e(a[2*i+1])+'</h3><p>'+e(a[2*i+2])+'</p></a>')
 out.teaser='<section class="library"><div class="sectionhead"><h2>'+e(label)+'</h2><a href="'+root+'">'+e(label)+' (10) →</a></div><div class="stories">'+cards.slice(0,10).join('')+'</div></section>'
 out.title=label
 if(!slug){out.body='<section class="library"><h1>'+e(label)+'</h1><div class="stories">'+cards.join('')+'</div></section>';return out}
 const i=guides.findIndex(g=>g.slug===slug)
 if(i<0)return out
 const g=guides[i],title=a[2*i+1],intro=a[2*i+2],lines=await paragraphs(g,lang)
 out.title=title;out.description=intro
 const post=lines.map((l,n)=>g.headings.includes(n)?'<h2>'+e(l)+'</h2>':'<p>'+e(l)+'</p>').join('')
 const refs=['how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy','how-to-buy-from-weidian','sugargoo-qc-service-quality-check-guide','sugargoo-pre-shipment-package-simulation-guide','sugargoo-superbuy-mulebuy-kakobuy-check-qc-photos','how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy','how-to-buy-from-weidian','sugargoo-pre-shipment-package-simulation-guide','sugargoo-customer-service-ordering-to-shipping','sugargoo-customer-service-ordering-to-shipping']
 out.body='<article class="reading"><a href="'+root+'">← '+e(label)+'</a><h1>'+e(title)+'</h1><p class="lead">'+e(intro)+'</p>'+post+'<aside><a href="https://blog.sugargoo.com/'+refs[i]+'/" target="_blank" rel="noopener">Sugargoo Blog ↗</a> · <a href="'+base+(i===5?'image-search/':'spreadsheet/')+'">'+e(i===5?t.imgSearch:t.browse)+'</a></aside><a class="story" href="'+link((i+1)%10)+'">'+t.next+' → '+e(a[((i+1)%10)*2+1])+'</a></article>'+schema({'@type':'Article',headline:title,description:intro,inLanguage:lang})
 return out
}
