const origin = 'https://www.cnfanshp.com';
const pageSize = 20;
const sourcePageSize = 60;
const defaultList = '/index.php?m=home&c=Lists&a=index&tid=1&sort=new&sort_asc=desc&ZXljbXM=1';

const hot=new Map()
const newest=new Map()
function capture(items){
 for(const p of items)if(p.image)newest.set(String(p.id),p)
 while(newest.size>300)newest.delete(newest.keys().next().value)
}
function currentItems(){return [...newest.values()]}
async function read(path,allowMissing=false){
 const cache=hot.get(path)
 if(cache&&Date.now()<cache.until)return cache.html

 const job=upstream(path,allowMissing).then(html=>{
 if(html&&html.length<900000){if(hot.size>15)hot.delete(hot.keys().next().value);hot.set(path,{html,until:Date.now()+300000})}
 return html})
 return job
}
async function upstream(path, allowMissing=false) {
  let lastError;
  for (const host of [origin,'https://cnfanshp.com']) {
    try {
      const response = await fetch(new URL(path, host), {
        headers: { Accept: 'text/html', 'User-Agent': 'SuperbuyXLSPreview/1.0' },
        cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 300, '400-599': 0 } },
        signal: AbortSignal.timeout(16000)
      });
      if(allowMissing && response.status===404)return '';
      if (!response.ok) throw new Error('Catalog returned ' + response.status);
      const html = await response.text();
      if (!html.includes('list-container') && !html.includes('class="product-detail"')) throw new Error('Unexpected catalog page');
      return html;
    } catch (error) { lastError = error; }
  }
  throw lastError;
}

function clean(text = '') {
  return text.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g,' ').trim();
}

function imageUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value, origin);
    if (!['cnfanshp.com','www.cnfanshp.com'].includes(url.hostname) || !/^\/(uploads|media)\//.test(url.pathname)) return '';
    return origin + url.pathname;
  } catch { return ''; }
}

function categoriesFrom(html) {
  return [...html.matchAll(/window\.location\.href='\/([a-z0-9-]+)\/'">\s*<span class="btn-text">([^<]+)</g)].map(m => ({id:m[1], name:clean(m[2])}));
}

function parseCards(html) {
  return html.split(/<div class="product-card\b/).slice(1).map(card => ({
    id: card.match(/data-id="(\d+)"/)?.[1],
    views:Number(card.match(/class="product-views">[\s\S]*?<span>(\d+)/)?.[1]||0),
    name: clean(card.match(/class="product-name">([\s\S]*?)<\/h3>/)?.[1]),
    price: clean(card.match(/class="product-price">([^<]*)</)?.[1]),
    image: imageUrl(card.match(/data-src="([^"]+)"/)?.[1])
  })).filter(item => item.id && item.name);
}

const counts = new Map();

function listingPage(path, number) {
  if (number === 1) return path;
  const url = new URL(path, origin);
  url.searchParams.set('page', number);
  return url.pathname + url.search;
}

// Some storefronts return page one or repeat the last page for an invalid page number.
async function listingSummary(path, firstHtml) {
  const first = parseCards(firstHtml);
  const size = first.length || sourcePageSize;
  const statedCount = firstHtml.match(/id=["']search-count["'][^>]*>\s*([\d,]+)/i);
  if (statedCount && path.startsWith('/search.html')) {
    return {size, total:Number(statedCount[1].replaceAll(',', ''))};
  }
  const now = Date.now();
  const fingerprint = rows => rows.map(row => row.id).join(',');
  const firstKey = fingerprint(first);
  const cached = counts.get(path);
  if (cached && cached.until > now && cached.firstKey === firstKey) return cached.summary;
  const pages = new Map([[1, first]]);
  const rowsAt = async n => {
    if (!pages.has(n)) pages.set(n, parseCards(await read(listingPage(path, n), true)));
    return pages.get(n);
  };
  const exists = async n => {
    const rows = await rowsAt(n);
    if (!rows.length) return false;
    const key = fingerprint(rows);
    return key !== firstKey && key !== fingerprint(await rowsAt(n - 1));
  };
  if(/tid=1&/.test(path)&&first.length===60){
   const last=await rowsAt(101)
   if(last.length&&last.length<60&&last[0].id!==first[0].id){const summary={size,total:6000+last.length};counts.set(path,{until:now+300000,firstKey,summary});return summary}
  }
  let end = 1;
  // A short first page with no paging links fits on a single source page.
  if (first.length && (first.length >= sourcePageSize || /(?:[?&](?:amp;)?page=2\b|list_\d+_2\/)/i.test(firstHtml))) {
    let high = path === defaultList ? 101 : 2;
    while (await exists(high)) {
      end = high;
      if ((await rowsAt(high)).length < size) break;
      high *= 2;
    }
    while (end + 1 < high) {
      const mid = Math.floor((end + high) / 2);
      if (await exists(mid)) end = mid;
      else high = mid;
    }
  }
  const total = (end - 1) * size + (await rowsAt(end)).length;
  const summary = {size, total};
  counts.set(path, {until:now + 300000, firstKey, summary});
  return summary;
}

async function liveCatalog({page=1, cat='', q='', count=true,sort='new'}={}) {
  const current = Math.max(1, Math.min(25000, parseInt(page,10) || 1));
  const keyword = String(q||'').trim().slice(0,100);
  const category = /^[a-z][a-z0-9-]{0,48}$/.test(cat) && !['all','allproducts'].includes(cat) ? cat : '';
  const tids={'shoes':4,'hoodies-sweaters':5,'t-shirts':6,'jackets':7,'pants-shorts':8,headwear:9,accessories:10,'short-sets':11,electronics:12,'other-stuff':13,jersey:15}
  const order=({asc:'price&sort_asc=asc',desc:'price&sort_asc=desc',popular:'click&sort_asc=desc',new:'new&sort_asc=desc'})[sort]||'new&sort_asc=desc'
  const fast=keyword?'/search.html?'+new URLSearchParams({channelid:'2',keywords:keyword}):defaultList.replace('tid=1&','tid='+(tids[category]||1)+'&').replace('new&sort_asc=desc',order)
  if(!count&&current===1&&(!category||tids[category])){
   const html=await read(fast)
   const items=parseCards(html).slice(0,pageSize)
   return {items,pages:1,total:items.length,categories:categoriesFrom(html)}
  }
  const base = await read(defaultList);
  const categories = categoriesFrom(base);
  if (category && !categories.some(c => c.id===category)) throw new Error('Unknown category');
  let path = defaultList;
  if (keyword) {
    path = '/search.html?' + new URLSearchParams({channelid:'2', keywords:keyword});
  } else if (category) {
    const categoryPage = await read('/'+category+'/');
    const tid = categoryPage.match(/c=Lists(?:&|&amp;)a=index(?:&|&amp;)tid=(\d+)/)?.[1];
    if (!tid) throw new Error('Category feed unavailable');
    path = defaultList.replace('tid=1&','tid='+tid+'&');
  }
  if(!keyword)path=path.replace('sort=new&sort_asc=desc',({asc:'sort=price&sort_asc=asc',desc:'sort=price&sort_asc=desc',popular:'sort=click&sort_asc=desc'})[sort]||'sort=new&sort_asc=desc')
  const firstHtml = path === defaultList ? base : await read(path);
  const first = parseCards(firstHtml);
  const {size, total} = count ? await listingSummary(path, firstHtml) : {size:first.length || sourcePageSize, total:first.length};
  const offset = (current - 1) * pageSize;
  const group = Math.floor(offset / size) + 1;
  const start = offset % size;
  let items = [];
  if (first.length && (!count || offset < total)) {
    const fetchPage = async n => n === 1 ? first : parseCards(await read(listingPage(path,n),true));
    // Search and category pages can use a different number of results per source page.
    const lastGroup = Math.floor((offset + (count ? Math.min(pageSize, total - offset) : pageSize) - 1) / size) + 1;
    const chunks = await Promise.all(Array.from({length:lastGroup-group+1}, (_,i)=>fetchPage(group+i)));
    items = chunks.flat().slice(start, start+pageSize);
  }
  if(keyword&&sort!=='new')items.sort((a,b)=>sort==='popular'?b.views-a.views:(+a.price- +b.price)*(sort==='desc'?-1:1))
  return {items, pages:Math.max(1,Math.ceil(total/pageSize)), total, categories};
}

function attrs(tag) {
  const result = {};
  for (const m of tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) result[m[1].toLowerCase()] = (m[2] ?? m[3]).replace(/&amp;/g,'&');
  return result;
}
function weidianLink(value) {
  if (!value) return null;
  try {
    const url = new URL(value, origin);
    const id = url.searchParams.get('itemID') || url.searchParams.get('itemId');
    if (!['http:', 'https:'].includes(url.protocol) || !/^(?:www\.)?weidian\.com$/.test(url.hostname) ||
        url.pathname !== '/item.html' || !/^\d+$/.test(id) || url.username || url.password) return null;
    url.protocol = 'https:';
    return {url, id};
  } catch { return null; }
}

function styleTarget(link, itemId, skuId, label) {
  if (!itemId) return '';
  // A source can publish a separate marketplace listing for each style.
  if (link && (link.id !== itemId || link.url.searchParams.has('skuId') ||
      link.url.searchParams.has('sku_id') || /^#sku_/.test(link.url.hash))) return link.url.href;
  if (!/^\d+$/.test(skuId || '')) return '';
  const url = new URL(link?.url.href || 'https://weidian.com/item.html?itemID=' + itemId);
  url.searchParams.set('skuId', skuId);
  const encodedLabel = encodeURIComponent(label || '').replace(/_/g, '%5F');
  url.hash = 'sku_' + itemId + '_' + encodedLabel + '_' + skuId;
  return url.href;
}

export function productImages(html, marketplaceId) {
  const result = {gallery:[], details:[], qc:[], styles:[], all:[]};
  const discovered=new Set();
  const itemId = marketplaceId || html.match(/class=["']product-id["']>\s*ID:\s*(\d+)/i)?.[1];
  const body = html.split(/class=["']product-detail["']/)[1]?.split(/class=["'](?:product-list|related-products)["']/)[0] || '';
  const contexts = [];
  const markup = body.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const match of markup.matchAll(/<(\/?)([\w-]+)\b[^>]*>/g)) {
    const [tag, closing, type] = match;
    if (closing) {
      const index = contexts.map(context => context.type).lastIndexOf(type);
      if (index >= 0) contexts.length = index;
      continue;
    }
    const a = attrs(tag), parent = contexts.at(-1) || {};
    const marker = [a.class, a.id, a['data-role']].filter(Boolean).join(' ');
    let kind = parent.kind;
    if (/(?:^|[\s_-])(?:qc|quality[-_ ]control)(?:$|[\s_-])/i.test(marker)) kind = 'qc';
    else if (/\b(?:styles?|variants?|sku[-_](?:list|items?|gallery)|style[-_](?:items?|gallery))\b/i.test(marker) || a['data-sku-id'] || a['data-style-url'] || a['data-variant-id']) kind = 'styles';
    else if (/\b(?:product-description|product-content|detail-images|product-details-content)\b/.test(marker)) kind = 'details';
    else if (/\bproduct-gallery\b/.test(marker)) kind = 'gallery';
    const link = weidianLink(a['data-style-url'] || a['data-weidian-url'] || a['data-url'] || a.href) || parent.link;
    const sku = a['data-sku-id'] || parent.sku;
    const label = a['data-style-name'] || a['data-variant-name'] || a.alt || a.title || parent.label;
    if(type==='img'||type==='source'){
      const candidates=[a['data-src'],a['data-original'],a.src,...String(a['data-srcset']||a.srcset||'').split(',').map(v=>v.trim().split(/\s+/)[0])];
      for(const candidate of candidates){
        const image=imageUrl(candidate);
        if(image)discovered.add(image);
      }
    }
    if (type === 'img' && kind) {
      const image = imageUrl(a['data-src'] || a['data-original'] || a.src);
      if (image && kind === 'styles') {
        const url = styleTarget(link, itemId, sku, label);
        if (!result.styles.some(style => style.url === url && style.image === image)) result.styles.push({image, url, name:label || ''});
      } else if (image && !result[kind].includes(image)) result[kind].push(image);
    }
    if (!/^(?:img|br|input|meta|link|hr|source|wbr|area|base|embed|param|track)$/.test(type) && !tag.endsWith('/>')) {
      contexts.push({type, kind, link, sku, label});
    }
  }
  result.all=[...discovered];
  return result;
}

function agentLinks(html, id) {
  const vendors={'cnfans.com':'CNFans','mulebuy.com':'Mulebuy','oopbuy.com':'Oopbuy','allchinabuy.com':'AllChinaBuy','kakobuy.com':'Kakobuy','acbuy.com':'ACBuy','ootdbuy.com':'OOTDBuy','hubbuycn.com':'HubBuyCN','eastmallbuy.com':'EastMallBuy','loongbuy.com':'Loongbuy','superbuy.com':'Superbuy','sugargoo.com':'Sugargoo','orientdig.com':'Orientdig','bbdbuy.com':'BBDBuy','hoobuy.com':'Hoobuy','joyagoo.com':'Joyagoo','ponybuy.com':'PonyBuy','lovegobuy.com':'Lovegobuy','panglobalbuy.com':'PanGlobalBuy','basetao.com':'Basetao'};
  const agents=[];
  for (const match of html.matchAll(/<a\b[^>]*class="platform-option"[^>]*>/g)) {
    try {
      const url=new URL(attrs(match[0]).href);
      const label=vendors[url.hostname.replace(/^www\./,'')];
      if(!label || url.username || url.password || agents.some(agent=>agent.name===label) || !['https:','http:'].includes(url.protocol) || !new RegExp('(?:^|[^0-9])'+id+'(?:$|[^0-9])').test(decodeURIComponent(url.href)))continue;
      url.protocol='https:';
      agents.push({name:label,url:url.href});
    } catch { /* Malformed source URL. */ }
  }
  const item=encodeURIComponent('https://weidian.com/item.html?itemID='+id);
  const templates={
    Oopbuy:'https://oopbuy.com/goods/details?channel=weidian&id='+id,
    Hipobuy:'https://hipobuy.com/product/weidian/'+id,
    USFans:'https://www.usfans.com/product/3/'+id,
    Litbuy:'https://litbuy.com/product/2/'+id,
    Superbuy:'https://www.superbuy.com/en/page/buy/?url='+item,
    Lovegobuy:'https://www.lovegobuy.com/product?shop_type=weidian&id='+id,
    Sugargoo:'https://www.sugargoo.com/products?productLink='+item,
    Joyagoo:'https://joyagoo.com/product/?shop_type=weidian&id='+id,
    Orientdig:'https://orientdig.com/product/?shop_type=weidian&id='+id,
    CNShopper:'https://cnshopper.com/goods/detail?platform=weidian&keyword='+id,
    BBDBuy:'https://link.bbdbuy.com/goods/WEIDIAN/'+id,
    CSSBuy:'https://www.cssbuy.com/shop/goodsDetail?type=micro&id='+id,
    OOTDBuy:'https://www.ootdbuy.com/goods/details?channel=weidian&id='+id,
    FansBuy:'https://fansbuy.com/item-micro-'+id+'.html',
    VigorBuy:'https://vigorbuy.com/product/2/'+id
  };
  for(const [name,url] of Object.entries(templates)){
    if(!agents.some(a=>a.name.toLowerCase()===name.toLowerCase()))agents.push({name,url});
  }
  return agents;
}

async function liveDetail(id, withSeller=false) {
  if (!/^\d{1,8}$/.test(String(id))) throw new Error('Invalid catalog ID');
  const html = await read('/AllProducts/'+id+'.html',true);
  if(!html)return null;
  const section = html.split('<div class="product-detail">')[1]?.split(/<section class="product-list"|<div class="related-products"/)[0] || '';
  const itemLink = [...section.matchAll(/<a\b[^>]*>/gi)].map(match=>weidianLink(attrs(match[0]).href)).find(Boolean);
  const marketId = itemLink?.id || '';
  const media=productImages(html,marketId);
  const images=media.gallery;
  const name = clean(section.match(/class="product-title">([^<]+)</)?.[1]);
  if (!name) throw new Error('Product unavailable');
  const seller={available:false,groups:[],skus:[],sellerGallery:[]};
  return {id:String(id),name,price:clean(section.match(/class="product-price">([^<]*)</)?.[1]),image:images[0]||'',images,media,seller,
    agents:marketId?agentLinks(html,marketId):[],marketplaceId:marketId,weidian:marketId ? 'https://weidian.com/item.html?itemID='+marketId : '',
    buy:marketId ? 'https://www.superbuy.com/en/page/buy/?url='+encodeURIComponent('https://weidian.com/item.html?itemID='+marketId) : ''};
}


let oldRows
const sections=['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','short-sets','electronics','other-stuff','jersey'].map((id,i)=>({id,name:['Shoes','Sweatshirts','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Short Sets','Electronics','Other Stuff','Jersey'][i]}))
async function cachedRows(){
 if(!oldRows){
 const bytes=Uint8Array.from(atob(originCache),x=>x.charCodeAt(0))
 oldRows=await new Response(new Response(bytes).body.pipeThrough(new DecompressionStream('gzip'))).json()
 }
 return oldRows
}
const cardFromRow=r=>({id:r[0],name:r[2],image:imageUrl(r[3]),price:String(r[4]),views:r[6],cached:true})
async function cachedList({page=1,cat='',q='',sort='new'}={}){
 const n=sections.findIndex(c=>c.id===cat)
 const keys=q.trim().toLowerCase().split(/\s+/)
 const model=q.match(/^(?:air\s*)?(?:jordan|aj)\s*0?(\d{1,2})$/i)
 const modelPattern=model?new RegExp('(?:jordan|\\baj)\\s*[- ]?0?'+Number(model[1])+'(?![0-9])','i'):null
 const matches=name=>modelPattern?modelPattern.test(name):keys.every(k=>/^\d+$/.test(k)?new RegExp('(?:^|[^0-9])'+k+'(?![0-9])').test(name):name.toLowerCase().includes(k))
 const a=(await cachedRows()).filter(r=>(n<0||r[5]&(1<<n)||(!r[5]&&r[2].toLowerCase().startsWith(cat.split('-')[0])))&&(!q||q===r[0]||q===r[1]||matches(r[2])))
 if(sort==='popular')a.sort((a,b)=>b[6]-a[6])
 if(sort==='asc'||sort==='desc')a.sort((a,b)=>(a[4]-b[4])*(sort==='asc'?1:-1))
 return {items:a.slice((page-1)*pageSize,page*pageSize).map(cardFromRow),pages:Math.max(1,Math.ceil(a.length/pageSize)),total:a.length,categories:sections,cached:true}
}
async function cachedProduct(id){
 const r=(await cachedRows()).find(r=>r[0]===String(id))
 if(!r)return null
 const p=cardFromRow(r),mid=r[1],images=[...new Set([p.image,...(r[7]||[]).map(imageUrl)].filter(Boolean))],qc=(r[8]||[]).map(imageUrl)
 return {...p,images,media:{gallery:images,details:[],styles:[],all:images.concat(qc),qc},seller:{groups:[],skus:[],sellerGallery:[]},agents:mid?agentLinks('',mid):[],marketplaceId:mid,weidian:mid?'https://weidian.com/item.html?itemID='+mid:'',buy:mid?'https://www.superbuy.com/en/page/buy/?url='+encodeURIComponent('https://weidian.com/item.html?itemID='+mid):''}
}
async function recover(job,backup,ms){
 const failure=Symbol()
 const r=await Promise.race([job.catch(()=>failure),new Promise(res=>setTimeout(()=>res(failure),ms))])
 if(r!==failure)return r
 const b=await backup()
 return b||job
}
export async function catalog(opts={},ctx){
 if(/^\d{8,13}$/.test(opts.q||'')){const d=await cachedList(opts);if(d.total)return d}
 const job=liveCatalog(opts).then(async d=>{capture(d.items);if(/^(?:air\s*)?(?:jordan|aj)\s*\d{1,2}$/i.test(opts.q||'')){
 const m=opts.q.match(/\d+$/)[0]
 const rx=new RegExp('(?:jordan|\\baj)\\s*[- ]?0?'+Number(m)+'(?![0-9])','i')
 if(!d.items.length||d.items.some(i=>!rx.test(i.name)))return cachedList(opts)
 }return d})
 ctx?.waitUntil(job.catch(()=>null))
 return recover(job,()=>cachedList(opts),opts.count===false?950:2400)
}
export async function detail(id,withSeller=false,ctx){
 const job=liveDetail(id).then(p=>{if(p)capture([p]);return p})
 ctx?.waitUntil(job.catch(()=>null))
 return recover(job,()=>cachedProduct(id),2000)
}
