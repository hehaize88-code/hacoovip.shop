const primary='https://eastmallbuysheetindex.com'
function sitemap(){
 const urls=new Set()
 for(const code of Object.keys(languages))for(const path of ['','spreadsheet/','categories/','faq/','image-search/'])urls.add('/'+code+'/'+path)
 const ids=Object.keys(imageNames)
 for(let page=2;page<=Math.ceil(ids.length/pageSize);page++)urls.add('/en/spreadsheet/?page='+page)
 for(const id of ids)urls.add('/en/product/'+id+'/')
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...urls].map(path=>'<url><loc>'+primary+path+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'content-type':'application/xml; charset=UTF-8','cache-control':'public, max-age=900','x-content-type-options':'nosniff'}})
}
function alternates(url){
 const path=url.pathname.split('/').slice(2).join('/')+url.search
 return [...Object.keys(languages),'x-default'].map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+escape(primary+'/'+(code==='x-default'?'en':code)+'/'+path)+'">').join('')
}
