function send(body,type,ttl=300,status=200){
 return new Response(body,{status,headers:{'Content-Type':type,'Cache-Control':'public, max-age='+ttl,'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'}})
}
const asJSON=(x,ttl,status)=>send(JSON.stringify(x),'application/json;charset=utf-8',ttl,status)
const xml=s=>send('<?xml version="1.0" encoding="UTF-8"?>'+s,'application/xml;charset=utf-8')
const tidy=x=>JSON.stringify(x).replaceAll('<','\\u003c')
async function latest(page=1){
 const h=await read(defaultList+'&page='+page)
 return h.split('class="product-card glass-card"').slice(1).map(c=>{
 const id=+c.match(/data-id="(\d+)"/)?.[1],name=clean(c.match(/class="product-name">([^<]+)/)?.[1]),price=+c.match(/class="product-price">([\d.]+)/)?.[1],src=imageUrl(c.match(/data-src="([^"]+)"/)?.[1])
 return [id,name,price,src.slice(origin.length),R.rows.find(x=>x[0]===id)?.[4]||13,+(c.match(/class="product-views">[\s\S]*?<span>\s*(\d+)/)?.[1]||0),+c.match(/data-date="(\d+)"/)?.[1]]
 }).filter(x=>x[0]&&x[1]&&x[2]&&x[3])
}
export default {async fetch(req){
 let u=new URL(req.url),p=u.pathname
 const host='https://oopbuyxls.com'
 if(p==='/en/'||p==='/en')p='/'
 else if(/^\/[a-z]{2}$/.test(p))p+='/'
 else if(p.length>4&&p.endsWith('/'))p=p.replace(/\/+$/,'')
 if(u.origin!==host||p!==u.pathname)return Response.redirect(host+p+u.search,308)
 
 if(p==='/logo.svg')return send(R.logo,'image/svg+xml',86400)
 if(p==='/favicon.png'||p==='/favicon.ico')return send(Uint8Array.from(atob(R.icon),c=>c.charCodeAt(0)),'image/png',86400)
 if(p==='/ui.js'||p==='/oop-v5.js'||p==='/oop-v7.js')return send(R.js,'application/javascript;charset=utf-8',0)
 if(p==='/robots.txt')return send('User-agent: *\nAllow: /\nSitemap: https://oopbuyxls.com/sitemap.xml\n','text/plain')
 if(p==='/fingerprints.json'||p==='/photos-v5.json')return send(R.fp,'application/json',86400)
 if(p==='/rates'){try{let a=await (await fetch('https://open.er-api.com/v6/latest/CNY',{cf:{cacheEverything:true,cacheTtl:21600},signal:AbortSignal.timeout(4500)})).json();return asJSON(a.rates||R.fx,3600)}catch{return asJSON(R.fx,3600)}}
 if(p==='/latest'||/^\/feed\/[0-9]+$/.test(p)){try{return asJSON(await latest(Math.max(1,Math.min(500,parseInt(p.split('/')[2]||u.searchParams.get('page'))||1))))}catch{return asJSON([],60)}}
 if(/^\/item\/\d{1,8}$/.test(p)){
 let id=p.split('/')[2];try{let d=await detail(id);if(d)return asJSON(d)}catch{}
 return R.cover[id]?asJSON(R.cover[id],60):asJSON({error:true},0,404)
 }
 if(p==='/sitemap.xml')return xml('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+R.langs.filter(r=>r[0]!=='zh').map(r=>'<sitemap><loc>'+u.origin+'/'+r[0]+'/sitemap.xml</loc></sitemap>').join('')+'</sitemapindex>')
 let [lang='en',route='',id='',extra]=p.split('/').filter(Boolean)
 let locale=R.langs.find(r=>r[0]===lang)
 if(!locale||extra||!['','category','categories','product','spreadsheet','faq','shipping','guides','articles','saved','haul','qc','similar','sitemap.xml'].includes(route)||route==='category'&&!Object.values(slugs).includes(id)||route==='product'&&!/^\d{1,8}$/.test(id)||route==='articles'&&id&&!/^([1-9]|10)$/.test(id)||id&&!['category','articles','product'].includes(route))return send('Not found','text/plain',30,404)
 if(route==='sitemap.xml')return xml('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','spreadsheet','categories','qc','shipping','guides','articles','faq',...Object.values(slugs).map(x=>'category/'+x),...Array.from({length:10},(_,i)=>'articles/'+(i+1)),...R.rows.map(x=>'product/'+x[0])].map(x=>'<url><loc>'+u.origin+(lang==='en'&&!x?'/':'/'+lang+'/'+x)+'</loc></url>').join('')+'</urlset>')
 if(p.includes('//')||p.endsWith('/en/')||p.includes('/product/0'))return send('Not found','text/plain',60,404)
 if(u.searchParams.has('page')&&!/^[1-9]\d{0,2}$/.test(u.searchParams.get('page')))return send('Not found','text/plain',60,404)
 if((route==='category'||route==='spreadsheet')&&!u.searchParams.has('q')&&+u.searchParams.get('page')>Math.ceil((route==='category'?R.rows.filter(x=>slugs[x[4]]===id):R.rows).length/60))return send('Not found','text/plain',60,404)
 let rows=R.rows,cover={...R.cover}
 if(route==='product'&&!rows.some(r=>r[0]===+id)){
 try{let d=await detail(id);if(!d?.image)return send('Not found','text/plain',30,404);cover[id]=d;rows=[[+id,d.name,+d.price,d.image.slice(origin.length),13,0,0,d.marketplaceId],...rows]}catch{return send('Unavailable','text/plain',10,503)}
 }
 const data={date:'2026-12-28',lang,locale,langs:R.langs,terms:R.terms,dict:R.dicts[lang],reader:R.readers[lang],fx:R.fx,rows,cover}
 const v=view(data,u,{cur:'CNY',sel:[],saved:[],details:cover,failed:{},haul:{},cost:[0,0,0],qc:{}})
 let canonical=u.origin+'/'+lang+'/'+[route,id].filter(Boolean).join('/')+((route==='category'||route==='spreadsheet')&&Number(u.searchParams.get('page'))>1?'?page='+parseInt(u.searchParams.get('page')):''),rel=canonical.slice(u.origin.length+3)
 if(!route&&lang==='en')canonical=host+'/'
 let tags='<link rel="canonical" href="'+canonical+'">'+R.langs.map(r=>'<link rel="alternate" hreflang="'+r[0]+'" href="'+u.origin+(!route&&r[0]==='en'?'/':'/'+r[0]+rel)+'">').join('')
 if(['saved','similar','haul'].includes(route)||[...u.searchParams.keys()].some(k=>['q','max','min','sort','qc','ids'].includes(k)))tags+='<meta name="robots" content="noindex,follow">'
 tags+='<link rel="alternate" hreflang="x-default" href="'+host+(!route?'/':'/en'+rel)+'">'
 let schema={'@context':'https://schema.org','@type':'WebPage',name:v.title,url:canonical}
 if(!route)Object.assign(schema,{'@type':'WebSite',potentialAction:{'@type':'SearchAction',target:host+'/'+lang+'/spreadsheet?q={search_term_string}','query-input':'required name=search_term_string'}})
 if(route==='product'){let r=v.items.get(+id);Object.assign(schema,{'@type':'Product',image:origin+r[3],name:v.name(r[1]),sku:id})}
 if(route==='articles'&&id)Object.assign(schema,{'@type':'Article',headline:v.title})
 if(route==='faq')Object.assign(schema,{'@type':'FAQPage',mainEntity:Array.from({length:20},(_,i)=>({'@type':'Question',name:data.reader[2*i],acceptedAnswer:{'@type':'Answer',text:data.reader[2*i+1]}}))})
 tags+='<script type="application/ld+json">'+tidy(schema)+'</script>'
 if(route&&route!=='sitemap.xml')tags+='<script type="application/ld+json">'+tidy({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'OopBuy XLS',item:lang==='en'?host+'/':host+'/'+lang+'/'},{'@type':'ListItem',position:2,name:v.title,item:canonical}]})+'</script>'
 let html=R.template.replace('lang="LANG"','lang="'+lang+'"').replace('TITLE',()=>esc(v.title)).replace('</head>',()=>tags+'</head>').replace('SSR_HERE',()=>v.html).replace('BOOT_HERE',()=>tidy(data))
 return send(html,'text/html;charset=utf-8',60)
}}
