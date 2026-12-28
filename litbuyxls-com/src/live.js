const root='https://litbuyxls.com'
const sitePages=['','finds/','how-to-buy/','links/','spreadsheet/','articles/',...guideSlugs.map(s=>'articles/'+s+'/'),...cats.map(c=>c[0]+'/'),'tools/','guides/','faq/','qc/','shipping/','link-converter/','download/',...guideSlugs.map(s=>'guides/'+s+'/')]
const canonicalPath=(l,path)=>l==='en'&&!path?'/':'/'+l+'/'+path
const xmlBody=(tag,rows)=>new Response('<?xml version="1.0" encoding="UTF-8"?>\n<'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+rows.join('\n')+'\n</'+tag+'>',{headers:{'Content-Type':'application/xml; charset=UTF-8','Cache-Control':'public,max-age=900'}})
async function mapK(path){
 if(path==='/sitemap.xml')return xmlBody('sitemapindex',langs.map(l=>'<sitemap><loc>'+root+'/sitemap-'+l+'.xml</loc></sitemap>'))
 const l=path.match(/^\/sitemap-([A-Za-z-]+)\.xml$/)?.[1]
 if(!langs.includes(l))return new Response('Not found',{status:404})
 const ids=new Set(productIds)
 try{
 const r=await fetch(origin+'/sitemap.xml',{cf:{cacheTtl:3600,cacheEverything:true},signal:AbortSignal.timeout(3000)})
 if(r.ok)for(const m of (await r.text()).matchAll(/\/AllProducts\/(\d+)\.html<\/loc>/gi))if(+m[1]>productIds[0])ids.add(+m[1])
 }catch{}
 return xmlBody('urlset',[...sitePages,...[...ids].map(n=>'product/'+n+'/')].map(p=>'<url><loc>'+root+canonicalPath(l,p)+'</loc></url>'))
}
function seoPage(page,l,part,id,sp,status,product){
 if(status!==200)return new Response('Not found',{status});const path=part?part+'/'+(id?id+'/':''):''
 let p=Number(sp.get('page')),suffix=p>1&&Number.isInteger(p)?'?page='+p:''
 const url=root+canonicalPath(l,path)+suffix,exclude=sp.has("budget")||status!==200||part==='my-list'||sp.has('q')||sp.has('sort')
 let head='<link rel="canonical" href="'+url+'">'+[...langs,'x-default'].map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+root+canonicalPath(c==='x-default'?'en':c,path)+suffix+'">').join('')
 if(gaCode)head+='<script async src="https://www.googletagmanager.com/gtag/js?id='+gaCode+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+gaCode+'");</script>'
 page=page.replace('<head>','<head>'+verification)
 const structured={'@context':'https://schema.org','@type':!part?'WebSite':['guides','articles'].includes(part)&&id?'Article':part==='faq'?'FAQPage':'WebPage',name:page.match(/<title>(.*?)<\/title>/)?.[1],url,inLanguage:l}
 if(!part)structured.potentialAction={'@type':'SearchAction',target:root+'/'+l+'/finds/?q={search_term_string}','query-input':'required name=search_term_string'}
 if(part==='faq'){const t=ui(l);structured.mainEntity=Array.from({length:22},(_,i)=>({'@type':'Question',name:t['q'+(i+1)],acceptedAnswer:{'@type':'Answer',text:t['a'+(i+1)]}}))}
 if(['guides','articles'].includes(part)&&id)structured.headline=structured.name
 if(product)Object.assign(structured,{'@type':'Product',name:product.name,sku:product.wid||id,image:product.image,offers:{'@type':'Offer',priceCurrency:'CNY',price:product.price,url:product.wid?'https://litbuy.com/product/2/'+product.wid:url}})
 if(part)head+='<script type="application/ld+json">'+js({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'LitBuy XLS',item:root+canonicalPath(l,'')},{'@type':'ListItem',position:2,name:structured.name,item:url}]})+'</script>'
 if(status===200)head+='<script type="application/ld+json">'+js(structured)+'</script>'
 return new Response(page.replace('</head>',head+'</head>').replace('href="/en/"','href="/"'),{status,headers:{'content-type':'text/html;charset=utf-8','X-Robots-Tag':exclude?'noindex, follow':'index, follow, max-image-preview:large','Cache-Control':'public, max-age=60'}})
}
