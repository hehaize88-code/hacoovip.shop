import logo from './logo.svg'
import icon from './favicon.svg'
const artwork='https://cdn.superbuy.com/starit-superbuy/dist/img/homepage-v2/brand/'
const mark=artwork+'dino-mark.png'
const wordmark=artwork+'logo-artwork.svg'
const badge='https://img1.superbuy.com/images/asset/2026/12/09/c5e3b4ac069a43538f0a6ea23ced9a28.png'
export function headerLogo(base){
 const holiday=Date.now()<Date.UTC(2027,0,2)
 return '<a class="brand" href="'+base+'" aria-label="Superbuy"><img class="sb-mark" src="'+mark+'" alt="" width="37" height="56" fetchpriority="high" referrerpolicy="no-referrer" onerror="this.onerror=()=>this.remove();this.src=&quot;/brand/dino-mark.png&quot;"><span class="sb-word"><img src="'+wordmark+'" width="160" height="32" alt="Superbuy" fetchpriority="high" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=&quot;/brand/logo-artwork.svg&quot;">'+(holiday?'<img class="sb-badge" src="'+badge+'" width="29" height="20" alt="" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'</span></a>'
}
export async function asset(url){
 if(['/brand/logo.png','/brand/dino-mark.png','/brand/logo-artwork.svg','/favicon.ico'].includes(url.pathname)){
  const name=url.pathname==='/favicon.ico'?'favicon.svg':'logo.svg'
  const headers={'cache-control':'public,max-age=86400','content-type':'image/svg+xml'}
  try{
   let asset=url.pathname.endsWith('dino-mark.png')?mark:wordmark
   if(name==='favicon.svg'){
    asset='https://www.superbuy.com/favicon.ico'
    const home=await fetch('https://www.superbuy.com/en/page/homepage/',{cf:{cacheEverything:true,cacheTtl:86400},signal:AbortSignal.timeout(2500)})
    const tag=(await home.text()).match(/<link\b[^>]*rel=["'](?:shortcut )?icon["'][^>]*>/i)?.[0]
    const path=tag?.match(/href=["']([^"']+)["']/i)?.[1]
    if(path){const u=new URL(path,home.url);if(u.protocol==='https:'&&u.hostname.endsWith('.superbuy.com'))asset=u.href}
   }
   const file=await fetch(asset,{cf:{cacheEverything:true,cacheTtl:86400},signal:AbortSignal.timeout(3500)})
   if(file.ok&&file.headers.get('content-type')?.startsWith('image/'))return new Response(file.body,{headers:{...headers,'content-type':file.headers.get('content-type')}})
  }catch{}
  if(url.pathname.endsWith('dino-mark.png'))return new Response(null,{status:404})
  return new Response(name==='logo.svg'?logo:icon,{headers})
 }
}