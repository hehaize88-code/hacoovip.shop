const measurement='G-ML7HCVDK0R'
const bingKey='5C3F81E3632C3A1AB9E5CF1F80D171BD'
const googleKey=''
const domain='hipobuyxls.com'
const tags=(bingKey?'<meta name="msvalidate.01" content="'+bingKey+'">':'')+(googleKey?'<meta name="google-site-verification" content="'+googleKey+'">':'')+(measurement?'<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurement+'");</script>':'')
async function production(request,env,ctx){
 const u=new URL(request.url)
 if(![domain,'www.'+domain].includes(u.hostname))return new Response('Not found',{status:404})
 if(u.hostname!==domain||u.protocol!=='https:'||u.pathname==='/'){
 u.hostname=domain;u.protocol='https:';u.port='';if(u.pathname==='/')u.pathname='/en/'
 return Response.redirect(u.href,308)
 }
 if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'Content-Type':'text/html; charset=utf-8'}})
 if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: https://'+domain+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}})
 const r=await render(request,env,ctx)
 if(!r.headers.get('content-type')?.includes('text/html'))return r
 const headers=new Headers(r.headers)
 if(r.ok&&!u.searchParams.has('q')&&!u.searchParams.has('photo')&&!u.searchParams.has('sig')&&!/\/(saved|info|feed|suggest)\//.test(u.pathname))headers.delete('x-robots-tag')
 return new Response((await r.text()).replace('</head>',tags+'</head>'),{status:r.status,headers})
}
export default {fetch:production}
