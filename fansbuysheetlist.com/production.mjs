const primary='https://fansbuysheetlist.com'
const tracking='<meta name="google-site-verification" content="reRFSalw4d-n2CvYE4hvbjUVRC9ma0Zd7kIxIgCkjzY"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id=G-2P0QY0XENT"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-2P0QY0XENT");</script>'
function sitemap(){
 const paths=Object.keys(languages).flatMap(k=>['','spreadsheet/','categories/','image-search/','faq/'].map(p=>!p&&k==='en'?'':k+'/'+p))
 for(const id of Object.keys(imageNames))paths.push('en/product/'+id+'/')
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(p=>'<url><loc>'+primary+'/'+p+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=600'}})
}
