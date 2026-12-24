const primary='https://sugargoofindhub.com'
const tags='<script async src="https://www.googletagmanager.com/gtag/js?id=G-JG3PJ09XQH"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-JG3PJ09XQH");</script><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD">'
function discover(url){
 const path=url.pathname
 const send=(s,type='text/plain',status=200)=>new Response(s,{status,headers:{'content-type':type+'; charset=utf-8','cache-control':'public, max-age=300','x-content-type-options':'nosniff'}})
 if(url.origin!==primary||path==='/en/')return Response.redirect(primary+(path==='/en/'?'/':path)+url.search,308)
 if(path==='/googledec2538cb510c9a8.html')return send('google-site-verification: googledec2538cb510c9a8.html','text/html')
 if(path==='/robots.txt')return send('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: '+primary+'/sitemap.xml\n')
 if(path==='/sitemap.xml'){
 const pages=Object.keys(languages).flatMap(k=>['','spreadsheet/','categories/','image-search/','faq/'].map(s=>k==='en'&&!s?'/':'/'+k+'/'+s))
 for(const id of catalogIDs)pages.push('/en/product/'+id+'/')
 return send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'<url><loc>'+primary+p+'</loc></url>').join('\n')+'\n</urlset>','application/xml')
 }
 if(path==='/'||path.startsWith('/visual-api/')||['/favicon.ico','/brand/logo.png','/exchange-rates.json'].includes(path))return
 const [,locale]=path.split('/')
 if(!Object.hasOwn(languages,locale)||!/^\/[a-zA-Z-]+(?:\/(?:spreadsheet|categories|image-search|faq|product\/\d{1,8}))?\/?$/.test(path))return send('Not found','text/plain',404)
 if(!path.endsWith('/'))return Response.redirect(primary+(path==='/en'?'/':path+'/')+url.search,308)
}
