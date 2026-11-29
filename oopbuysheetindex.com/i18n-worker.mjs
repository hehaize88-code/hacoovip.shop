// The site owner can enable translation of public catalog titles and options.
const allowPublicNameTranslation = false;
const translationLocales = new Set('en de es fr it pl pt zh-CN nl ro sv da fi el cs hu bg sk hr ja ko vi th id'.split(' '));
async function handleServices(request,url){
  if(url.pathname==='/services/rates' && request.method==='GET'){
    try{
      const r=await fetch('https://open.er-api.com/v6/latest/USD',{signal:AbortSignal.timeout(5000),cf:{cacheEverything:true,cacheTtl:3600}});
      if(!r.ok)throw Error();
      const data=await r.json();
      if(data.result!=='success'||data.base_code!=='USD'||data.rates?.USD!==1||!(data.rates.CNY>0)||!Number.isFinite(Date.parse(data.time_last_update_utc)))throw Error();
      return Response.json({date:data.time_last_update_utc,rates:data.rates},{headers:{'Cache-Control':'public,max-age=3600'}});
    }catch{return new Response(null,{status:503});}
  }
  if(url.pathname!=='/services/names')return null;
  if(!allowPublicNameTranslation)return new Response(null,{status:403});
  if(request.method!=='POST')return new Response(null,{status:405});
  if(!request.headers.get('content-type')?.startsWith('application/json'))return new Response(null,{status:415});
  const body=await request.text();
  if(body.length>7000)return new Response(null,{status:413});
  let values,locale;
  try{({values,locale}=JSON.parse(body));}catch{return new Response(null,{status:400});}
  if(!translationLocales.has(locale)||!Array.isArray(values)||!values.length||values.length>16||
    !values.every(v=>typeof v==='string'&&v.length>0&&v.length<=320&&!/[\r\n]/.test(v)))return new Response(null,{status:400});
  const query=new URLSearchParams({client:'gtx',sl:'auto',tl:locale,dt:'t',q:values.join('\n')});
  try{
    const r=await fetch('https://translate.googleapis.com/translate_a/single?'+query,{signal:AbortSignal.timeout(4000),cf:{cacheEverything:true,cacheTtl:86400}});
    if(!r.ok)throw Error();
    const data=await r.json();
    const lines=data[0].map(s=>s[0]).join('').trim().split(/\s*\n\s*/);
    if(lines.length!==values.length)throw Error();
    return Response.json(lines);
  }catch{return new Response(null,{status:503});}
}
