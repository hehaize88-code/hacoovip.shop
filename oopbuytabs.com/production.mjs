const originProd='https://oopbuytabs.com'
function production(u){
 const path=u.pathname
 if(path==='/BingSiteAuth.xml')return new Response('<?xml version="1.0"?><users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>',{headers:{'Content-Type':'application/xml'}})
 if(u.origin!==originProd||path==='/')return Response.redirect(originProd+(path==='/'?'/en/':path)+u.search,308)
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: '+originProd+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}})
 if(path==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html')
 function xml(tag,rows){return new Response('<?xml version="1.0" encoding="UTF-8"?><'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+rows.join('')+'</'+tag+'>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=1800'}})}
 if(path==='/sitemap.xml')return xml('sitemapindex',menuLanguages.map(l=>'<sitemap><loc>'+originProd+'/sitemap-'+l+'.xml</loc></sitemap>'))
 const m=path.match(/^\/sitemap-([A-Za-z-]+)\.xml$/)
 if(m&&menuLanguages.includes(m[1]))return xml('urlset',['','spreadsheet/','categories/','faq/','image-search/','articles/',...posts.map(a=>'articles/'+a.slug+'/'),...Object.keys(imageNames).map(id=>'product/'+id+'/')].map(p=>'<url><loc>'+originProd+'/'+m[1]+'/'+p+'</loc></url>'))
 if(menuLanguages.includes(path.split('/')[1])&&!path.endsWith('/'))return Response.redirect(originProd+path+'/'+u.search,308)
}
function headTags(url,lang,status,q,route,cat,page){
 const analytics='<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id=G-J5BQSYJZBG"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-J5BQSYJZBG");</script>'
 if(status!==200||q)return analytics+'<meta name="robots" content="noindex,follow">'
 const params=new URLSearchParams()
 if(route==='spreadsheet'){if(cat)params.set('cat',cat);if(page>1)params.set('page',page)}
 const path=url.pathname.slice(lang.length+1)+(params.size?'?'+params:'')
 const href=l=>escape(originProd+'/'+l+path)
 return analytics+'<link rel="canonical" href="'+href(lang)+'">'+[...menuLanguages,'x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+href(l==='x-default'?'en':l)+'">').join('')
}
