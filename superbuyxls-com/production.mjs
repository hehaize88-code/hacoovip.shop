const measurement='G-FMC6T35DRV'
const bingKey='5C3F81E3632C3A1AB9E5CF1F80D171BD'
const googleKey=''
const domain='superbuyxls.com'
const tags=(bingKey?'<meta name="msvalidate.01" content="'+bingKey+'">':'')+(googleKey?'<meta name="google-site-verification" content="'+googleKey+'">':'')+(measurement?'<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurement+'");</script>':'')
async function production(request,env,ctx){
 const u=new URL(request.url)
 if(![domain,'www.'+domain].includes(u.hostname))return new Response('Not found',{status:404})
 if(u.hostname!==domain||u.protocol!=='https:'){
 u.hostname=domain;u.protocol='https:';u.port='';
 return Response.redirect(u.href,308)
 }
 if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: https://'+domain+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}})
 if(u.pathname==='/en/'){u.pathname='/';return Response.redirect(u.href,308)}
 if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'Content-Type':'text/html; charset=utf-8'}})
 const group=/^\/sitemap-group-([123])\.xml$/.exec(u.pathname)
 if(group){
  const start=(Number(group[1])-1)*8
  const ids=[...new Set((await cachedRows()).map(row=>row[0]))].slice(0,6200)
  const parts=[]
  for(const lang of Object.keys(languages).slice(start,start+8)){
   for(const kind of ['','articles-','categories-']){
    const page=await render(new Request(u.origin+'/sitemap-'+kind+lang+'.xml'),env,ctx)
    const xml=await page.text()
    if(!page.ok||!xml.includes('</urlset>'))throw Error('Missing sitemap')
    parts.push(xml.slice(xml.indexOf('<url>'),xml.lastIndexOf('</urlset>')).replace('https://superbuyxls.com/en/</loc>','https://superbuyxls.com/</loc>'))
   }
   const prefix='<url><loc>https://'+domain+'/'+lang+'/product/'
   parts.push(prefix+ids.join('/</loc></url>'+prefix)+'/</loc></url>')
  }
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+parts.join('')+'</urlset>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=3600'}})
 }
 const root=u.pathname==='/'
 if(root)u.pathname='/en/'
 const r=await render(new Request(u,request),env,ctx)
 if(u.pathname==='/sitemap-en.xml')return new Response((await r.text()).replace('https://superbuyxls.com/en/</loc>','https://superbuyxls.com/</loc>'),{headers:r.headers})
 if(!r.headers.get('content-type')?.includes('text/html'))return r
 const headers=new Headers(r.headers)
 if(r.ok&&!u.searchParams.has('q')&&!u.searchParams.has('photo')&&!u.searchParams.has('sig')&&!/\/(saved|info|feed|suggest)\//.test(u.pathname))headers.delete('x-robots-tag')
 return new Response((await r.text()).replaceAll('https://superbuyxls.com/en/"','https://superbuyxls.com/"').replace('</head>',tags+'</head>'),{status:r.status,headers})
}
export default {fetch:production}
