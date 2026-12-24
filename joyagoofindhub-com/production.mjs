function discover(path,primary){
 const send=(s,type='text/plain')=>new Response(s,{headers:{'content-type':type+'; charset=utf-8','cache-control':'public, max-age=300','x-content-type-options':'nosniff'}})
 if(path==='/googledec2538cb510c9a8.html')return send('google-site-verification: googledec2538cb510c9a8.html','text/html')
 if(path==='/BingSiteAuth.xml')return send('<?xml version="1.0"?><users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>','application/xml')
 if(path==='/robots.txt')return send('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: '+primary+'/sitemap.xml\n')
 if(path==='/sitemap.xml'){
 const pages=Object.keys(languages).flatMap(k=>['','spreadsheet/','categories/','image-search/','faq/'].map(s=>k==='en'&&!s?'/':'/'+k+'/'+s))
 for(const id of catalogIDs)pages.push('/en/product/'+id+'/')
 return send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'<url><loc>'+primary+p+'</loc></url>').join('\n')+'\n</urlset>','application/xml')
 }
}
const headTags='<script async src="https://www.googletagmanager.com/gtag/js?id=G-BV81BV0BQP"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-BV81BV0BQP")</script><meta name="google-site-verification" content="2DViViXhO6fE10P5g3mrh4fC_VjGLXN_QkY2z7EixQ0"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD">'
