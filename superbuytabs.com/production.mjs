import {languages} from './i18n.mjs'
import {posts} from './editorial.mjs'
import {imageNames} from './visual-data.mjs'
const root='https://superbuytabs.com'
const routes={sheet:'spreadsheet',cats:'categories',image:'image-search',articles:'articles',faq:'faq'}
export function path({lang='en',id,view,article,...extra}){
 let url=lang==='en'?'/':'/'+lang+'/'
 if(id)url+='product/'+encodeURIComponent(id)+'/'
 else if(Object.hasOwn(routes,view))url+=routes[view]+'/'+(view==='articles'&&article?encodeURIComponent(article)+'/':'')
 const q=new URLSearchParams(extra)
 return url+(q.size?'?'+q:'')
}
export function prepare(u){
 if(u.origin!==root&&u.hostname!=='example.test')return Response.redirect(root+u.pathname+u.search,308)
 if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'Content-Type':'text/html; charset=utf-8'}})
 if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})
 if(u.pathname==='/sitemap.xml'){
 const links=new Set()
 for(const lang of Object.keys(languages)){
 links.add(path({lang}))
 for(const view of Object.keys(routes))links.add(path({view,lang}))
 for(const p of posts)links.add(path({view:'articles',lang,article:p.slug}))
 }
 for(const id of Object.keys(imageNames))if(/^\d+$/.test(id))links.add(path({id}))
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...links].map(p=>'<url><loc>'+root+p+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=600'}})
 }
 if(/^\/(visual-api|uploads|media|brand)\/|^\/(exchange-rates.json|variant-image|favicon.ico)$/.test(u.pathname))return
 const s=u.searchParams,a=u.pathname.split('/').filter(Boolean)
 if(Object.hasOwn(languages,a[0]))s.set('lang',a.shift())
 const key=a.shift()
 const v=Object.keys(routes).find(k=>routes[k]===key)
 if(key==='product'&&/^\d{1,8}$/.test(a[0]))s.set('id',a.shift())
 else if(v){
 if(s.get('view')!=='count')s.set('view',v)
 if(v==='articles'&&a.length&&posts.some(x=>x.slug===a[0]))s.set('article',a.shift())
 }else if(key)return new Response('Not found',{status:404})
 if(a.length||s.has('article')&&!posts.some(p=>p.slug===s.get('article')))return new Response('Not found',{status:404})
 if(s.get('view')!=='count'&&u.hostname!=='example.test'){
 const next=path(Object.fromEntries(s))
 if(next.split('?')[0]!==u.pathname)return Response.redirect(root+next,308)
 }
 u.pathname='/'
}
export function tags({lang,id,view,cat,page,s,q,status,e,t}){
 const params=id?{id}:{view,...(s.get('article')?{article:s.get('article')}:{})}
 if(!id&&view==='sheet'){if(cat)params.cat=cat;if(page>1)params.page=page}
 const url=lang=>e(root+path({...params,lang}))
 return '<meta name="robots" content="'+(q||status!==200?'noindex,follow':'index,follow,max-image-preview:large')+'"><link rel="canonical" href="'+url(lang)+'">'+[...Object.keys(languages),'x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+url(l==='x-default'?'en':l)+'">').join('')+'<meta name="google-site-verification" content="HH4iSqtpENsoxdFLeEQtNKpK9_Xp8AubZIW4rtlWAFY"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id=G-THFY1QCSBL"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-THFY1QCSBL")</script>'
}
