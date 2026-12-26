const sections={en:'Articles',de:'Artikel',es:'Artículos',fr:'Articles',it:'Articoli',pl:'Artykuły',pt:'Artigos','zh-CN':'选购指南',nl:'Artikelen',ro:'Articole',sv:'Artiklar',da:'Artikler',fi:'Artikkelit',el:'Άρθρα',cs:'Články',hu:'Cikkek',bg:'Статии',sk:'Články',hr:'Članci',ja:'記事',ko:'가이드',vi:'Bài viết',th:'บทความ',id:'Artikel'}
const jsonLD=o=>'<script type="application/ld+json">'+JSON.stringify(o).replaceAll('<','\\u003c')+'</script>'
function editorial(lang,base,t,route){
 const articles=sections[lang],titles=library.titles[lang],list=library.faq[lang],full=route==='faq',mainEntity=[]
 let rows=''
 for(let i=0;i<(full?list.length:10);i+=2){
  rows+='<details><summary>'+escape(list[i])+'</summary><p>'+escape(list[i+1])+'</p></details>'
  mainEntity.push({'@type':'Question',name:list[i],acceptedAnswer:{'@type':'Answer',text:list[i+1]}})
 }
 const faq='<section class="faq" id="faq">'+(full?'<h1>'+t.faq+' · 24</h1>':'<div class="sectionhead"><h2>'+t.faq+'</h2><a href="'+base+'faq/">'+t.faq+' (24) ↗</a></div>')+rows+'</section>'+jsonLD({'@context':'https://schema.org','@type':'FAQPage',mainEntity})
 const articleList=full=>'<section class="reading"><div class="sectionhead">'+(full?'<h1>'+articles+'</h1>':'<h2>'+articles+'</h2><a href="'+base+'articles/">'+articles+' (10) ↗</a>')+'</div><div class="picks">'+library.posts.map(({slug},i)=>'<a href="'+base+'articles/'+slug+'/"><small>'+String(i+1).padStart(2,'0')+'</small><strong>'+escape(titles[i])+'</strong><span>↗</span></a>').join('')+'</div></section>'
 return {articles,titles,faq,articleList}
}
function articlePage(lang,base,i,t,origin){
 const post=library.posts[i],title=library.titles[lang][i],lines=lang==='zh-CN'?post.zh:post.en,next=(i+1)%10
 const url=origin+base+'articles/'+post.slug+'/'
 const article=jsonLD({'@context':'https://schema.org','@type':'Article',headline:title,url,inLanguage:lang,mainEntityOfPage:url})
 const body=lines.map((s,j)=>{const tag=post.h.includes(j)?'h2':'p';return '<'+tag+' id="part'+j+'" data-reading="'+j+'">'+escape(s)+'</'+tag+'>'}).join('')
 return '<article class="story" data-story="'+i+'"><a href="'+base+'articles/">← '+sections[lang]+'</a><h1>'+escape(title)+'</h1>'+body+'<div class="endlinks"><a href="'+base+(i===2?'image-search/':'spreadsheet/')+'">'+(i===2?t.imgSearch:t.sheet)+' ↗</a><a href="https://www.lovegobuy.com/" rel="nofollow noopener" target="_blank">LoveGoBuy ↗</a></div><a href="'+base+'articles/'+library.posts[next].slug+'/">'+t.next+' → '+escape(library.titles[lang][next])+'</a></article>'+article
}
async function translateSection(u){
 const l=u.searchParams.get('lang'),i=Number(u.searchParams.get('post')),j=Number(u.searchParams.get('part'))
 if(!Object.hasOwn(sections,l)||!Number.isInteger(i)||!library.posts[i]||!Number.isInteger(j)||j<0||j%3||!library.posts[i].en[j])return new Response('',{status:404})
 const lines=library.posts[i].en.slice(j,j+3)
 try{
  const params=new URLSearchParams({client:'gtx',sl:'en',tl:l,dt:'t',q:lines.join('\n')})
  const r=await fetch('https://translate.googleapis.com/translate_a/single?'+params,{cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':604800}},signal:AbortSignal.timeout(8500)})
  const result=(await r.json())[0].map(x=>x[0]).join('').trim().split(/\s*\n\s*/)
  if(result.length===lines.length&&result.every(Boolean))return Response.json(result,{headers:{'Cache-Control':'public,max-age=604800'}})
 }catch{}
 return new Response('',{status:503})
}
