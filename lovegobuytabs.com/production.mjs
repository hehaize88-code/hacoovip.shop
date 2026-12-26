const host58='https://lovegobuytabs.com'
const langHome=code=>code==='en'?'/':'/'+code+'/'
const metadata='<meta name="google-site-verification" content="nmQ6ncZwxTEFWmHq7cS-npLdeqHTyyhjHLF2-nYybKE"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD">'
function prepare(u){
 const path=u.pathname
 if(u.origin!==host58)return Response.redirect(host58+path+u.search,308)
 if(path==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html; charset=utf-8'}})
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+host58+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})
 if(path==='/sitemap.xml'){
  const addresses=[]
  for(const lang of Object.keys(languages)){
   for(const section of ['','spreadsheet/','categories/','faq/','image-search/','articles/',...library.posts.map(x=>'articles/'+x.slug+'/')])addresses.push(langHome(lang)+section)
  }
  for(const id of Object.keys(imageNames))if(/^\d+$/.test(id))addresses.push('/product/'+id+'/')
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+addresses.map(path=>'<url><loc>'+host58+path+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=300'}})
 }
 if(/^\/(visual-api|uploads|media|brand)\/|^\/(exchange-rates\.json|variant-image|favicon\.ico|read-section)$/.test(path))return
 if(/^\/en(\/|$)/.test(path))return Response.redirect(host58+(path.slice(3)||'/')+u.search,308)
 if(!path.endsWith('/')&&!path.includes('.'))return Response.redirect(host58+path+'/'+u.search,308)
}
const trackingId='G-PTDTD4VQDB'
