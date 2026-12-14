const releaseIds=[[6060,6054],[6051,5875],[5873,5873],[5874,5874],[5872,5385],[5383,5156],[5154,4268],[4266,4210],[4208,4012],[4010,4010],[4011,4011],[4009,3473],[3471,3366],[3364,2640],[2638,2619],[2617,2478],[2476,2354],[2352,2350],[2348,2180],[2178,2141],[2139,2117],[2115,2105],[2103,2073],[2071,2051],[2049,2000],[1998,1908],[1906,1874],[1870,1865],[1863,1823],[1821,1821],[1822,1822],[1820,1708],[1706,875],[873,491],[489,489],[490,490],[488,122],[120,8],[6,4]].flatMap(([high,low])=>Array.from({length:high-low+1},(_,i)=>String(high-i)))
function analyticsMarkup(id){
 if(typeof id!=='string'||!/^G-[A-Z0-9]+$/.test(id))return ''
 return '<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+id+'");</script>'
}
const primary='https://cssbuysheetindex.com'
const sections=['','spreadsheet/','categories/','image-search/','faq/']
const cacheHeaders={'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=300,s-maxage=1800','x-content-type-options':'nosniff'}
function sitemapXml(ids){
 const paths=[...menuLanguages.flatMap(lang=>sections.map(section=>'/'+lang+'/'+section)),...ids.map(id=>'/en/product/'+id+'/')]
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(path=>'<url><loc>'+primary+path+'</loc></url>').join('\n')+'\n</urlset>'
}
async function refreshMap(cache,key){
 const first=await catalog()
 let ids=first.items.map(i=>i.id)
 // Refresh the leading pages and merge only an unambiguous unchanged tail.
 for(let page=2;page<=Math.min(first.pages,8);page++){
   const from=releaseIds.indexOf(ids.at(-1))
   if(from>=15 && ids.length+releaseIds.length-from-1===first.total && ids.slice(-16).join()===releaseIds.slice(from-15,from+1).join()){
     ids.push(...releaseIds.slice(from+1));break
   }
   ids.push(...(await catalog({page,count:false})).items.map(i=>i.id))
 }
 if(ids.length!==first.total||new Set(ids).size!==first.total)return
 await cache.put(key,new Response(sitemapXml(ids),{headers:cacheHeaders}))
}
async function sitemap(ctx){
 const cache=globalThis.caches?.default,key=new Request(primary+'/sitemap.xml')
 if(cache){
   const hit=await cache.match(key)
   if(hit)return hit
   ctx.waitUntil(refreshMap(cache,key).catch(()=>{}))
 }
 return new Response(sitemapXml(releaseIds),{headers:cacheHeaders})
}
const verificationC='<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD">'
