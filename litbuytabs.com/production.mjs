const canonicalRoot='https://litbuytabs.com'
const analyticsId='G-WL3GHLER8D'
function publicTags(){
 return '<meta name="google-site-verification" content="GayAhrtEKhInzRQ5NdutTWw104QKKxQ4iS6q5Z8ZE1U"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id='+analyticsId+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+analyticsId+'")</script>'
}
function publicMap(){
 const urls=new Set(['/'])
 for(const lang of Object.keys(languages)){
  const base='/'+lang+'/'
  if(lang!=='en')urls.add(base)
  for(const path of ['spreadsheet/','categories/','faq/','image-search/','articles/'])urls.add(base+path)
  for(const guide of guides)urls.add(base+'articles/'+guide.slug+'/')
 }
 for(const id of Object.keys(imageNames))if(/^\d+$/.test(id))urls.add('/en/product/'+id+'/')
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Array.from(urls,path=>'<url><loc>'+canonicalRoot+path+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=900'}})
}
