const siteHost="https://litbuysheetbox.com"
function sitemap(host){
 const urls=new Set([host+'/'])
 for(const lang of Object.keys(languages))for(const page of ['','spreadsheet/','categories/','faq/','image-search/']){
 if(lang==='en'&&!page)continue
 urls.add(host+'/'+lang+'/'+page)
 }
 for(const id of Object.keys(imageNames))if(/^\d+$/.test(id))urls.add(host+'/en/product/'+id+'/')
 const body='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Array.from(urls,u=>'<url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>'
 return new Response(body,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=600'}})
}
function tags(){return '<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="google-site-verification" content="0hIlhSQxibvjEy7fMckMRV4dHs6b3ld3af5tU8zE4BM"><script async src="https://www.googletagmanager.com/gtag/js?id=G-LZLX9WSBS0"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-LZLX9WSBS0")</script>'}

