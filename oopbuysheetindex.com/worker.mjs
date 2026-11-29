export default {
  async fetch(request) {
    const url=new URL(request.url);
    if(url.hostname==='www.oopbuysheetindex.com'||url.protocol==='http:'){url.hostname='oopbuysheetindex.com';url.protocol='https:';return Response.redirect(url.href,308)}
    const seo=seoResponse(url);
    if(seo)return seo;
    const file=publicFiles[url.pathname];
    if(file && typeof file.body==='string') {
      const body=file.binary?Uint8Array.from(atob(file.body),c=>c.charCodeAt(0)):file.body;
      return new Response(body,{headers:{'Content-Type':file.type,'Cache-Control':'no-cache'}});
    }
    const services=await handleServices(request,url);
    if(services) return services;
    const result=await oopCatalogRequest(request);
    if(result) return result;
    if(url.pathname!=='/catalog') return new Response('Not found',{status:404});
    const path=url.searchParams.get('path')||'';
    if(!/^\/AllProducts\/\d{1,8}\.html$/.test(path))return new Response('',{status:400});
    let status=502;
    for(const origin of ['https://www.cnfanshp.com','https://cnfanshp.com']){
      try {
        const response=await fetch(origin+path,{signal:AbortSignal.timeout(8500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':120,'400-599':0}}});
        if(!response.ok){status=response.status;continue}
        const html=await response.text();
        if(!html.includes('class="product-detail"'))continue;
        return new Response(html,{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public,max-age=120'}});
      } catch {}
    }
    return new Response('',{status});
  }
};
