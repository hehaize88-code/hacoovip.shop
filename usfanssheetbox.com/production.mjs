const primaryOrigin='https://usfanssheetbox.com'
const headTags='<meta name="google-site-verification" content="zlXkyIIcBi6_kO4JbPaXZuGnS5CYT-vcGj77DmrRip8"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id=G-1Z2GCSBCGD"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-1Z2GCSBCGD")</script>'
function discovery(path){
 const response=(body,type='text/plain')=>new Response(body,{headers:{'Content-Type':type+'; charset=utf-8','Cache-Control':'public,max-age=300','X-Content-Type-Options':'nosniff'}})
 if(path==='/robots.txt')return response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nDisallow: /catalog-check\nSitemap: '+primaryOrigin+'/sitemap.xml\n')
 if(path==='/googledec2538cb510c9a8.html')return response('google-site-verification: googledec2538cb510c9a8.html','text/html')
 if(path==='/sitemap.xml'){
 const urls=Object.keys(languages).flatMap(l=>['','spreadsheet/','categories/','image-search/','faq/'].map(p=>l==='en'&&!p?'/':'/'+l+'/'+p))
 for(const id of Object.keys(imageNames).reverse())if(/^\d+$/.test(id))urls.push('/en/product/'+id+'/')
 return response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(p=>'<url><loc>'+primaryOrigin+p+'</loc></url>').join('\n')+'\n</urlset>','application/xml')
 }
}
