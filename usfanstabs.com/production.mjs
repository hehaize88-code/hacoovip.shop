const primaryOrigin='https://usfanstabs.com'
const trackingId='G-H74VBNJ7QG'
const tags='<meta name="google-site-verification" content="F3PkNcNeXoCrop72BmjAeThS2x0LWzEW2BVbfjmeIkU"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id='+trackingId+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+trackingId+'")</script>'
function specialRoute(url){
 const path=url.pathname
 const reply=(body,type='text/plain')=>new Response(body,{headers:{'Content-Type':type+'; charset=utf-8','cache-control':'public,max-age=300','X-Content-Type-Options':'nosniff'}})
 if(url.origin!==primaryOrigin||path==='/en/')return Response.redirect(primaryOrigin+(path==='/en/'?'/':path)+url.search,308)
 if(path==='/robots.txt')return reply('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: '+primaryOrigin+'/sitemap.xml\n')
 if(path==='/googledec2538cb510c9a8.html')return reply('google-site-verification: googledec2538cb510c9a8.html','text/html')
 if(path==='/BingSiteAuth.xml')return reply('<?xml version="1.0"?><users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>','application/xml')
 if(path==='/sitemap.xml'){
 const paths=['/']
 for(const lang of Object.keys(languages)){
  const base='/'+lang+'/'
  if(lang!=='en')paths.push(base)
  for(const page of ['spreadsheet','categories','image-search','faq','articles'])paths.push(base+page+'/')
  for(const [i,slug] of slugs.entries())if(lang==='en'||lang==='zh-CN'||pretranslated[lang]?.[i])paths.push(base+'articles/'+slug+'/')
 }
 for(const id of Object.keys(imageNames).reverse())if(/^\d+$/.test(id)&&id!=='2510')paths.push('/en/product/'+id+'/')
 return reply('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(p=>'<url><loc>'+primaryOrigin+p+'</loc></url>').join('\n')+'\n</urlset>','application/xml')
 }
}
