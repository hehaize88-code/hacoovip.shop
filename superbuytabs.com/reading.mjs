import {chinese} from './chinese.mjs'
import {posts,questions} from './editorial.mjs'
const sections={en:'Articles',de:'Artikel',es:'Artículos',fr:'Articles',it:'Articoli',pl:'Artykuły',pt:'Artigos','zh-CN':'选购文章',nl:'Artikelen',ro:'Articole',sv:'Artiklar',da:'Artikler',fi:'Artikkelit',el:'Άρθρα',cs:'Články',hu:'Cikkek',bg:'Статии',sk:'Články',hr:'Članci',ja:'記事',ko:'가이드',vi:'Bài viết',th:'บทความ',id:'Artikel'}
const saved=new Map()
async function translated(rows,lang){
 if(lang==='en'||!rows.length)return rows
 let groups=[],size=0
 for(const row of rows){
  if(!groups.length||size+row.length>1200){size=0;groups.push([])}
  groups.at(-1).push(row);size+=row.length+1
 }
 return (await Promise.all(groups.map(async part=>{
 const key=lang+'|'+part.join('\n')
 if(saved.has(key))return saved.get(key)
 try{
 const params=new URLSearchParams({client:'gtx',sl:'en',tl:lang,dt:'t',q:part.join('\n')})
 const r=await fetch('https://translate.googleapis.com/translate_a/single?'+params,{signal:AbortSignal.timeout(4000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':86400,'400-599':0}}})
 if(!r.ok){console.warn('Public copy translation status',r.status);return part}
 const data=await r.json()
 const lines=data[0].map(x=>x[0]||'').join('').trim().split(/\s*\n\s*/)
 if(lines.length===part.length&&lines.every(Boolean)){saved.set(key,lines);return lines}
 }catch(err){console.warn('Public copy translation',err.name)}
 return part
 }))).flat()
}
export async function reading({lang,t,href,e,view,slug}){
 const label=sections[lang],zh=lang==='zh-CN',show=view==='home'||view==='articles',post=posts.find(x=>x.slug===slug)
 const url=p=>href({view:'articles',article:p.slug})
 const [titles,qa,paragraphs]=await Promise.all([
  !show?[]:zh?posts.map(x=>x.zh):translated(posts.map(x=>x.title),lang),
  view!=='faq'?[]:zh?questions.flatMap(x=>x.slice(2)):translated(questions.flatMap(x=>x.slice(0,2)),lang),
  view==='articles'&&post&&zh?chinese[posts.indexOf(post)]:view==='articles'&&post?translated(post.lines.map(x=>x.replace(/^#/,'')),lang):[]
 ])
 const faq=view==='faq'?questions.map((_,i)=>[qa[i*2],qa[i*2+1]]):[1,2,3].map(i=>[t['q'+i],t['a'+i]])
 const tag=(name,value,original)=>'<'+name+(lang!=='en'&&value===original?' data-translate':'')+'>'+e(value)+'</'+name+'>'
 const accordion='<section id="faq"><div class="row"><h2>'+t.faq+'</h2>'+(view==='faq'?'<b>24</b>':'<a href="'+href({view:'faq'})+'">'+t.faq+' (24) →</a>')+'</div>'+faq.map(([question,answer],i)=>'<details>'+tag('summary',question,questions[i][0])+tag('p',answer,questions[i][1])+'</details>').join('')+'</section>'
 const cards='<section class="journal"><div class="row"><h2>'+label+'</h2><a href="'+href({view:'articles'})+'">10 ↗</a></div><div class="stories">'+posts.map((p,i)=>'<a href="'+url(p)+'"><small>'+String(i+1).padStart(2,'0')+'</small>'+tag('strong',titles[i],p.title)+'<span>↗</span></a>').join('')+'</div></section>'
 const schema=v=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...v}).replace(/</g,'\\u003c')+'</script>'
 if(view==='faq')return {label,title:t.faq,html:accordion+schema({'@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})}
 if(view==='articles'&&post){
 const i=posts.indexOf(post),next=(i+1)%10,title=titles[i]
 const refs=['https://www.superbuy.com/en/page/shopguidelines/','https://www.superbuy.com/en/page/buy/selfservice/','https://www.superbuy.com/en/page/query/freight/','https://www.superbuy.com/en/page/help/']
 const ref=refs[[0,1,0,0,0,2,2,2,3,0][i]]
 return {label,title,html:'<section class="reader"><a href="'+href({view:'articles'})+'">← '+label+'</a>'+tag('h1',title,post.title)+''+paragraphs.map((x,k)=>tag(post.lines[k].startsWith('#')?'h2':'p',x,post.lines[k].replace(/^#/,''))).join('')+'<div class="refs"><a target="_blank" rel="noopener" href="'+ref+'">Superbuy ↗</a><a href="'+href({view:i===2?'image':'sheet'})+'">'+(i===2?t.imgSearch:t.browse)+' →</a></div><a class="nextstory" href="'+url(posts[next])+'">'+t.next+' · '+tag('span',titles[next],posts[next].title)+' →</a></section>'+schema({'@type':'Article',headline:title,description:paragraphs[0],inLanguage:lang,author:{'@type':'Organization',name:'Superbuy Tabs'}})}
 }
 return {label,title:label,html:view==='articles'?cards:cards+accordion}
}
