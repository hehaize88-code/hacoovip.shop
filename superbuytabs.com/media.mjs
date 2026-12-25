export async function serveImage(u){
 try{
 const cdn=u.pathname==='/variant-image'
 const target=cdn?new URL(u.searchParams.get('url')):new URL('https://www.cnfanshp.com'+u.pathname)
 if(target.protocol!=='https:'||target.username||target.password||target.port||!(cdn?/^[a-z0-9.-]+\.geilicdn\.com$/.test(target.hostname):target.hostname==='www.cnfanshp.com'&&/^\/(uploads|media)\//.test(target.pathname))||!(/\.(jpg|jpeg|png|webp|gif|avif)(?:!.*)?$/i.test(target.pathname)))throw Error()
 const res=await fetch(target,{redirect:'manual',signal:AbortSignal.timeout(8000),cf:{cacheEverything:true,cacheTtl:86400}})
 const type=res.headers.get('content-type')||''
 if(!res.ok||!/^image\/(jpeg|jpg|png|webp|gif|avif)/i.test(type))throw Error()
 return new Response(res.body,{headers:{'Content-Type':type,'Cache-Control':'public,max-age=86400','X-Content-Type-Options':'nosniff'}})
 }catch{return new Response('Unavailable',{status:404})}
}
