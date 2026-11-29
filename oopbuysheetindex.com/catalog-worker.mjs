import { imageMeta, imageReferences, imageSignatures } from './catalog-fingerprints.mjs';

const upstream = 'https://www.cnfanshp.com';
const listPath = '/index.php?m=home&c=Lists&a=index&tid=1&sort=new&sort_asc=desc&ZXljbXM=1';
const viewSize = 20;
const counts = new Map();

async function sourcePage(path, allowMissing = false) {
  let failure;
  for (const host of [upstream, 'https://cnfanshp.com']) {
    try {
      const response = await fetch(new URL(path, host), {
        headers: {Accept:'text/html'},
        signal: AbortSignal.timeout(9000),
        cf: {cacheEverything:true, cacheTtlByStatus:{'200-299':180,'400-599':0}}
      });
      if (allowMissing && response.status === 404) return '';
      if (!response.ok) throw Error('Catalog unavailable');
      const html = await response.text();
      if (!/list-container|product-grid|search-count|product-card/.test(html)) throw Error('Invalid catalog response');
      return html;
    } catch (error) { failure = error; }
  }
  throw failure;
}

function plain(html = '') {
  return html.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ').trim();
}

function parseCards(html) {
  return html.split(/<div\s+class=["']product-card\b/i).slice(1).map(card => {
    const id = card.match(/data-id=["'](\d+)["']/)?.[1];
    const name = plain(card.match(/class=["']product-name["'][^>]*>([\s\S]*?)<\/h3>/i)?.[1]);
    const price = plain(card.match(/class=["']product-price["'][^>]*>([^<]*)</i)?.[1]);
    const tag = card.match(/<img\b[^>]*>/i)?.[0] || '';
    const raw = tag.match(/(?:data-src|data-original)=["']([^"']+)["']/i)?.[1] || tag.match(/\ssrc=["']([^"']+)["']/i)?.[1];
    let image = '';
    if (raw) {
      const u = new URL(raw, upstream);
      if (['cnfanshp.com','www.cnfanshp.com'].includes(u.hostname) && /^\/(uploads|media)\//.test(u.pathname)) image = upstream + u.pathname;
    }
    return {id,name,price,image};
  }).filter(card => card.id && card.name);
}

function getGroups(html) {
  return [...html.matchAll(/window\.location\.href='\/([a-z0-9-]+)\/'">\s*<span class="btn-text">([^<]+)/g)].map(m=>({id:m[1],name:plain(m[2])}));
}

function pageUrl(base, page) {
  const u = new URL(base,upstream);
  u.searchParams.set('page',String(page));
  return u.pathname + u.search;
}

function hasNext(html) {
  return /<a\b(?=[^>]*\bhref=)[^>]*>\s*(?:下一页|Next|Next page)\s*<\/a>/i.test(html);
}

async function catalogCount(base, first, sourceSize, whole) {
  const reported = first.match(/id=["']search-count["'][^>]*>\s*([\d,]+)/);
  if (reported) return Number(reported[1].replaceAll(',',''));
  if (!hasNext(first)) return parseCards(first).length;
  const cached = counts.get(base);
  if (cached?.until > Date.now()) return cached.total;
  async function probe(n) {
    const body = await sourcePage(pageUrl(base,n),true);
    const selected = body.match(/<li\s+class=["']active["'][^>]*>\s*<a[^>]*>\s*(\d+)/i);
    if (selected && Number(selected[1]) !== n) return {size:0,more:false};
    return {size:parseCards(body).length,more:hasNext(body)};
  }
  let low=1, high=whole?Math.ceil(imageMeta.sourceProducts/sourceSize):2;
  let candidate=await probe(high);
  while(candidate.size && candidate.more) {
    low=high;high*=2;
    if(high>100000) throw Error('Invalid catalog pagination');
    candidate=await probe(high);
  }
  let last = high, tail = candidate.size;
  if (!tail) {
    while(high-low>1) {
      const mid=Math.floor((low+high)/2);
      if((await probe(mid)).size) low=mid;else high=mid;
    }
    last=low;
    tail = low===1 ? sourceSize : (await probe(low)).size;
  }
  const total = (last-1)*sourceSize+tail;
  if(counts.size>=128) counts.delete(counts.keys().next().value);
  counts.set(base,{until:Date.now()+180000,total});
  return total;
}

async function catalogPage(params) {
  const requested=Math.max(1,Math.min(100000,Number.parseInt(params.get('page'),10)||1));
  const group=(params.get('cat')||'').trim();
  const q=(params.get('q')||'').trim().slice(0,100);
  let base=listPath;
  const home=await sourcePage(listPath);
  const categories=getGroups(home);
  if(q) {
    base='/search.html?'+new URLSearchParams({channelid:'2',keywords:q});
  } else if(group && !['all','AllProducts'].includes(group)) {
    if(!categories.some(c=>c.id===group))return Response.json({error:'Unknown category'},{status:400});
    const feed=await sourcePage('/'+group+'/');
    const id=feed.match(/c=Lists(?:&|&amp;)a=index(?:&|&amp;)tid=(\d+)/)?.[1];
    if(!id)throw Error('Category unavailable');
    base=listPath.replace('tid=1&','tid='+id+'&');
  }
  const first=base===listPath?home:await sourcePage(base);
  const firstCards=parseCards(first), sourceSize=firstCards.length;
  const total=await catalogCount(base,first,sourceSize||60,base===listPath);
  const pages=Math.max(1,Math.ceil(total/viewSize)), page=Math.min(requested,pages);
  const offset=(page-1)*viewSize,start=Math.floor(offset/(sourceSize||60))+1;
  const local=offset%(sourceSize||60);
  const cards=start===1?firstCards:parseCards(await sourcePage(pageUrl(base,start)));
  let items=cards.slice(local,local+viewSize);
  if(items.length<viewSize && offset+items.length<total) {
    items=items.concat(parseCards(await sourcePage(pageUrl(base,start+1))).slice(0,viewSize-items.length));
  }
  return Response.json({items,page,pages,total,categories},{headers:{'Cache-Control':'public,max-age=120'}});
}
let signatures, urlPositions
const sourceUrl=path=>path.startsWith('/')?'https://www.cnfanshp.com'+path:path
const bitCounts=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length)
const stride=29

// A resized seller duplicate can differ by less than half a distance point from the source photo.
function compareMatches(left,right){
  const gap=Math.floor(left.distance*2)-Math.floor(right.distance*2)
  if(gap)return gap
  const firstOrigin=left.image.startsWith('https://www.cnfanshp.com/')
  const secondOrigin=right.image.startsWith('https://www.cnfanshp.com/')
  return Number(secondOrigin)-Number(firstOrigin)||left.distance-right.distance||left.id-right.id
}
function matchesForSignature(descriptor) {
  if(!signatures) signatures=Uint8Array.from(atob(imageSignatures),value=>value.charCodeAt(0))
  const results=new Map()
  for(let i=0,offset=0;i<imageReferences.length;i++,offset+=stride) {
    let ph=0,dh=0
    for(let k=0;k<8;k++) {
      ph+=bitCounts[descriptor[k]^signatures[offset+k]]
      dh+=bitCounts[descriptor[k+8]^signatures[offset+8+k]]
    }
    const hashDistance=.65*ph+.35*dh
    if(hashDistance>28)continue
    let rgb=0
    for(let k=16;k<28;k++)rgb+=Math.abs(descriptor[k]-signatures[offset+k])
    const aspect=signatures[offset+28]
    const distance=hashDistance+rgb*20/(12*255)+Math.min(5,3*Math.abs(descriptor[28]-(aspect>127?aspect-256:aspect))/32)
    if(distance>28)continue
    const ref=imageReferences[i]
    for(let k=1;k<ref.length;k++){
      const previous=results.get(ref[k])
      const candidate={id:ref[k],image:sourceUrl(ref[0]),distance}
      if(!previous||compareMatches(candidate,previous)<0)results.set(ref[k],candidate)
    }
  }
  return [...results.values()].sort(compareMatches).slice(0,20)
}

function matchesForUrl(value) {
  let u
  try{u=new URL(value)}catch{return []}
  if(!['http:','https:'].includes(u.protocol))return []
  const source=['cnfanshp.com','www.cnfanshp.com'].includes(u.hostname)?u.pathname:'https://'+u.hostname+u.pathname
  if(!urlPositions){
    urlPositions=new Map()
    for(const row of imageReferences)urlPositions.set(row[0].split('?')[0],row)
  }
  const row=urlPositions.get(source)
  return row?row.slice(1).map(id=>({id,image:sourceUrl(row[0])})):[]
}

export async function oopCatalogRequest(request) {
  const u = new URL(request.url);
  if (!['/api/catalog','/api/visual','/api/visual/coverage'].includes(u.pathname)) return null;
  if (request.method !== 'GET') return new Response(null,{status:405});
  if(u.pathname==='/api/visual/coverage') return Response.json(imageMeta);
  if(u.pathname==='/api/catalog') {
    try { return await catalogPage(u.searchParams); }
    catch { return Response.json({error:'Source unavailable'},{status:502}); }
  }
  let matches;
  if (u.searchParams.has('url')) matches=matchesForUrl(u.searchParams.get('url').slice(0,2048));
  else {
    const sig=u.searchParams.get('sig')||'';
    if(!/^[a-f0-9]{58}$/i.test(sig))return new Response(null,{status:400});
    const descriptor=Array.from(sig.match(/../g),part=>Number.parseInt(part,16));
    if(descriptor[28]>127)descriptor[28]-=256;
    matches=matchesForSignature(descriptor);
  }
  return Response.json(matches,{headers:{'Cache-Control':'private,max-age=300'}});
}
