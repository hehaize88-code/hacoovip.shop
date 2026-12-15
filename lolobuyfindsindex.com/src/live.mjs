const host='https://lolobuyfindsindex.com'
const metadata={ga:'G-VHD8XQDSLF',google:'vIQearT2MY4AbPJnC_-FF5r3y-Mz3sScYmAGERZTZQc',bing:'5C3F81E3632C3A1AB9E5CF1F80D171BD'}
function sitemap(){
 const base=Object.keys(languages).flatMap(lang=>['','spreadsheet/','categories/','faq/','image-search/'].map(path=>lang==='en'&&!path?'':lang+'/'+path))
 const products=Object.keys(imageNames).filter(id=>/^\d+$/.test(id)).map(id=>'en/product/'+id+'/')
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...base,...products].map(p=>'<url><loc>'+host+'/'+p+'</loc></url>').join('\n')+'\n</urlset>'
 return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=600'}})
}
function tags(){
 let html=''
 if(metadata.google)html+='<meta name="google-site-verification" content="'+metadata.google+'">'
 if(metadata.bing)html+='<meta name="msvalidate.01" content="'+metadata.bing+'">'
 if(metadata.ga)html+='<script async src="https://www.googletagmanager.com/gtag/js?id='+metadata.ga+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+metadata.ga+'");</script>'
 return html
}
