const origin='https://oopbuysheetindex.com';
const locales='en de es fr it pl pt zh-CN nl ro sv da fi el cs hu bg sk hr ja ko vi th id'.split(' ');
const views=['home','catalog','categories','image'];
const ids=new Set(productIds);
const xmlEscape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function canonical(lang,view,item){
  const params=new URLSearchParams();
  if(lang!=='en')params.set('lang',lang);
  if(view!=='home')params.set('view',view);
  if(item)params.set('item',item);
  return origin+'/'+(params.size?'?'+params:'');
}
function seoResponse(url){
  if(url.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'Content-Type':'text/html'}});
  if(url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain'}});
  const xml=body=>new Response('<?xml version="1.0" encoding="UTF-8"?>'+body,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=1800'}});
  const ns=' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
  if(url.pathname==='/sitemap.xml')return xml('<sitemapindex'+ns+'>'+locales.map(l=>'<sitemap><loc>'+origin+'/sitemaps/'+l+'.xml</loc></sitemap>').join('')+'</sitemapindex>');
  const child=url.pathname.match(/^\/sitemaps\/([\w-]+)\.xml$/);
  if(child&&locales.includes(child[1])){
    const links=views.map(v=>canonical(child[1],v)).concat(productIds.map(id=>canonical(child[1],'detail',id)));
    return xml('<urlset'+ns+'>'+links.map(s=>'<url><loc>'+xmlEscape(s)+'</loc></url>').join('')+'</urlset>');
  }
  if(url.pathname!=='/')return null;
  const p=url.searchParams,item=p.get('item'),view=item?'detail':p.get('view')||'home',lang=p.get('lang')||'en';
  if(!locales.includes(lang)||!(views.includes(view)||view==='detail'&&ids.has(Number(item))))return new Response('Not found',{status:404});
  const indexable=!p.get('q')&&!p.get('page')&&!p.get('cat');
  const meta=(indexable?'':'<meta name="robots" content="noindex,follow">')+'<link rel="canonical" href="'+xmlEscape(canonical(lang,view,item))+'">'+locales.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+xmlEscape(canonical(l,view,item))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+xmlEscape(canonical('en',view,item))+'">';
  return new Response(publicFiles['/'].body.replace('<html lang="en">','<html lang="'+lang+'">').replace('</head>',meta+'</head>'),{headers:{'Content-Type':'text/html; charset=utf-8'}});
}
