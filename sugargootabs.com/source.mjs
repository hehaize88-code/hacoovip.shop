const origin = 'https://www.cnfanshp.com';
const pageSize = 60;
const sourcePageSize = 60;
const defaultList = '/index.php?m=home&c=Lists&a=index&tid=1&sort=new&sort_asc=desc&ZXljbXM=1';

const htmlCache=new Map()
async function read(path,allowMissing=false){
 const entry=htmlCache.get(path)
 if(entry?.expires>Date.now())return entry.html
 const html=await readOrigin(path,allowMissing)
 if(html && html.length<400000 && !path.startsWith('/search')){
   if(htmlCache.size>=42)htmlCache.delete(htmlCache.keys().next().value)
   htmlCache.set(path,{expires:Date.now()+180000,html})
 }
 return html
}
async function readOrigin(path, allowMissing=false) {
  let lastError;
  for (const host of [origin, 'https://cnfanshp.com']) {
    try {
      const response = await fetch(new URL(path, host), {
        headers: { Accept: 'text/html', 'User-Agent': 'SugargooSheetPreview/1.0' },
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
    return key !== firstKey && (n===2 || key !== fingerprint(await rowsAt(n - 1)));
  };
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

export async function catalog({page=1, cat='', q='', count=true}={}) {
  const current = Math.max(1, Math.min(25000, parseInt(page,10) || 1));
  const keyword = String(q||'').trim().slice(0,100);
  const category = /^[a-z][a-z0-9-]{0,48}$/.test(cat) && !['all','allproducts'].includes(cat) ? cat : '';
  // Verified source routes and last-page hints only. Page contents and totals are read live.
  const routes={"jackets": [7, 10], "hoodies-sweaters": [5, 17], "pants-shorts": [8, 11], "short-sets": [11, 1], "shoes": [4, 25], "t-shirts": [6, 12], "headwear": [9, 4], "accessories": [10, 6], "jersey": [15, 2], "other-stuff": [13, 14], "electronics": [12, 3]}
  const route=category&&Object.hasOwn(routes,category)?routes[category]:null
  let path=keyword?'/search.html?'+new URLSearchParams({channelid:'2',keywords:keyword}):route?defaultList.replace('tid=1&','tid='+route[0]+'&'):defaultList
  if(category&&!route&&!keyword){
    const currentPage=await read('/'+category+'/')
    const tid=currentPage.match(/c=Lists(?:&|&amp;)a=index(?:&|&amp;)tid=(\d+)/)?.[1]
    if(!tid)throw Error('Category feed unavailable')
    path=defaultList.replace('tid=1&','tid='+tid+'&')
  }
  const tailPage=route?.[1]||(category?1:101)
  const requests=new Map()
  const once=key=>{
    if(!requests.has(key))requests.set(key,read(key,true))
    return requests.get(key)
  }
  const [base,firstHtml,tail,target]=await Promise.all([
    once(defaultList),once(path),count&&!keyword&&tailPage>1?once(listingPage(path,tailPage)).catch(()=>''):'',
    current>1?once(listingPage(path,current)):''
  ])
  const categories=categoriesFrom(base)
  if(category&&!categories.some(c=>c.id===category))throw Error('Unknown category')
  if(!firstHtml)throw Error('Missing listing')
  const tailRows=parseCards(tail)
  const first = parseCards(firstHtml);
  const usableTail=first.length===sourcePageSize&&tailRows.length>0&&tailRows.length<sourcePageSize&&tailRows[0].id!==first[0].id
  const {size, total} = count ? (usableTail?{size:sourcePageSize,total:(tailPage-1)*sourcePageSize+tailRows.length}:await listingSummary(path, firstHtml)) : {size:first.length || sourcePageSize, total:first.length};
  const offset = (current - 1) * pageSize;
  const group = Math.floor(offset / size) + 1;
  const start = offset % size;
  let items = [];
  if (first.length && (!count || offset < total)) {
    const fetchPage = async n => n === 1 ? first : parseCards(n===current?target:await once(listingPage(path,n)));
    // Search and category pages can use a different number of results per source page.
    const lastGroup = Math.floor((offset + (count ? Math.min(pageSize, total - offset) : pageSize) - 1) / size) + 1;
    const chunks = await Promise.all(Array.from({length:lastGroup-group+1}, (_,i)=>fetchPage(group+i)));
    items = chunks.flat().slice(start, start+pageSize);
  }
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

function variantImage(value) {
  if (!value) return '';
  try {
    const raw = typeof value === 'string' ? value : value.url || value.img || value.src;
    const url = new URL(raw, 'https://weidian.com');
    if (url.username || url.password || !['https:','http:'].includes(url.protocol) ||
        !/(?:^|\.)geilicdn\.com$/.test(url.hostname)) return '';
    url.protocol = 'https:';
    return url.href;
  } catch { return ''; }
}

function sellerVariants(model, id) {
  if (String(model?.item_info?.item_id) !== id) throw Error('Mismatched Weidian item');
  const options = model.sku_properties || {};
  const groups = (options.attr_list || []).map(group => ({
    name: String(group.attr_title || ''),
    values: (group.attr_values || []).filter(v => v.attr_id != null).map(v => ({
      name: String(v.attr_value ?? v.attr_id), id: String(v.attr_id), image: variantImage(v.img)
    }))
  })).filter(group => group.values.length);
  const skus = Object.entries(options.sku || {}).flatMap(([key,sku]) => {
    const skuId = String(sku.id ?? key);
    const attrs = Array.isArray(sku.attr_ids) ? sku.attr_ids.map(String) : String(sku.attr_ids || '').split('-').filter(Boolean);
    if (!/^\d+$/.test(skuId) || !attrs.length) return [];
    const url = styleTarget(null, id, skuId, String(sku.title || ''));
    return [{id:skuId, attrs, image:variantImage(sku.img), url}];
  });
  // Some listings supply the option's picture only on the SKU combinations.
  for (const group of groups) for (const value of group.values) {
    if (value.image) continue;
    const photos = new Set(skus.filter(s=>s.attrs.includes(value.id)).map(s=>s.image).filter(Boolean));
    if (photos.size === 1) value.image = photos.values().next().value;
  }
  return {available:true,groups,skus,sellerGallery:[]};
}

export async function sellerData(id) {
  const empty={available:false,groups:[],skus:[],sellerGallery:[]};
  id=String(id);
  if (!/^\d{6,16}$/.test(id)) return empty;
  const flags={cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':900,'400-599':0}}};
  const api=new URL('https://thor.weidian.com/detail/getItemInfo/1.0');
  api.searchParams.set('param',JSON.stringify({vitemId:id,lang:'en',from:'h5'}));
  try {
    const r=await fetch(api,{...flags,signal:AbortSignal.timeout(5000)});
    if(r.ok)return sellerVariants((await r.json()).result?.default_model,id);
  } catch { /* Try the corresponding public seller page. */ }
  try {
    const r=await fetch('https://weidian.com/item.html?itemID='+id,{...flags,signal:AbortSignal.timeout(4500)});
    if(!r.ok)return empty;
    const html=await r.text();
    const tag=html.match(/<script\b[^>]*\bid="__rocker-render-inject__"[^>]*>/i)?.[0];
    if(!tag)return empty;
    const data=tag.match(/data-obj="([^"]+)"/)?.[1] || '';
    const json=data.replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&#x([\da-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
    return sellerVariants(JSON.parse(json).result?.default_model,id);
  } catch { return empty; }
}



export async function detail(id, withSeller=true) {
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
  const needsSeller = marketId && withSeller && (!media.styles.length || media.styles.some(style=>!style.url));
  const seller=needsSeller ? await sellerData(marketId) : {available:false,groups:[],skus:[],sellerGallery:[]};
  return {id:String(id),name,price:clean(section.match(/class="product-price">([^<]*)</)?.[1]),image:images[0]||'',images,media,seller,
    agents:marketId?agentLinks(html,marketId):[],marketplaceId:marketId,weidian:marketId ? 'https://weidian.com/item.html?itemID='+marketId : '',
    buy:marketId ? agentLinks(html,marketId).find(a=>a.name==='Sugargoo')?.url : ''};
}

