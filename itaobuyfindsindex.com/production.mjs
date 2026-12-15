const host='https://itaobuyfindsindex.com'
const siteTags={ga:'G-C1697QQEQP',google:'',bing:'5C3F81E3632C3A1AB9E5CF1F80D171BD'}
const tagHtml=()=>[
 siteTags.google?'<meta name="google-site-verification" content="'+siteTags.google+'">':'',
 siteTags.bing?'<meta name="msvalidate.01" content="'+siteTags.bing+'">':'',
 siteTags.ga?'<script async src="https://www.googletagmanager.com/gtag/js?id='+siteTags.ga+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+siteTags.ga+'");</script>':''
].join('')
const xmlResponse=paths=>new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(path=>'<url><loc>'+host+path+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'Content-Type':'application/xml; charset=UTF-8','Cache-Control':'public,max-age=600','X-Content-Type-Options':'nosniff'}})
const languagesList=Object.keys(languages)
const mainPages=languagesList.flatMap(lang=>['','spreadsheet/','categories/','image-search/','faq/'].map(p=>'/'+lang+'/'+p))
async function siteMap(request,ctx){
 const paths=[...mainPages],ids=new Set(sitemapIds.flat())
 if(ctx&&globalThis.caches?.default){
 const cache=caches.default
 const key=new Request(host+'/.catalog-map-ids')
 const hit=await cache.match(key)
 if(hit){for(const id of await hit.json())ids.add(id)}
 else ctx.waitUntil((async()=>{
 const rows=await Promise.all([1,2,3,4,5,6].map(page=>catalog({page,count:false})))
 const extra=rows.flatMap(r=>r.items.map(p=>Number(p.id))).filter(Number.isSafeInteger)
 await cache.put(key,Response.json(extra,{headers:{'Cache-Control':'public,max-age=1800'}}))
 })().catch(()=>{}))
 }
 for(const id of ids)paths.push('/en/product/'+id+'/')
 return xmlResponse(paths)
}
