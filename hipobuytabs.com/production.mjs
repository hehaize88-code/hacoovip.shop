const canonicalRoot='https://hipobuytabs.com'
const analyticsId='G-T1HGMQTCSQ'
function publicTags(){
 return '<meta name="google-site-verification" content="XgjHgbCZ62Dh6Np2T1jPjhPlXIS7iC-0I71F0o1a7CI"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id='+analyticsId+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+analyticsId+'")</script>'
}
function publicRoute(u){
 const path=u.pathname
 if(u.origin!==canonicalRoot)return Response.redirect(canonicalRoot+(path==='/en/'?'/':path)+u.search,308)
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: '+canonicalRoot+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})
 if(path==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html'}})
 if(path==='/BingSiteAuth.xml')return new Response('<?xml version="1.0"?><users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>',{headers:{'content-type':'application/xml'}})
 if(path==='/sitemap.xml'){
 const urls=new Set(['/'])
 for(const lang of Object.keys(languages)){
  const base='/'+lang+'/'
  if(lang!=='en')urls.add(base)
  for(const section of ['spreadsheet/','categories/','faq/','image-search/','articles/'])urls.add(base+section)
  for(const key of content.keys)urls.add(base+'articles/'+key+'/')
 }
 for(const id of Object.keys(imageNames))if(/^\d+$/.test(id)&&id!=='2510')urls.add('/en/product/'+id+'/')
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Array.from(urls,p=>'<url><loc>'+canonicalRoot+p+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=600'}})
 }
}
