const origin = 'https://www.cnfanshp.com';
const pageSize = 20;
const sourcePageSize = 60;
const defaultList = '/index.php?m=home&c=Lists&a=index&tid=1&sort=new&sort_asc=desc&ZXljbXM=1';

async function read(path, allowMissing=false) {
  let lastError;
  for (const host of [origin, 'https://cnfanshp.com']) {
    try {
      const response = await fetch(new URL(path, host), {
        headers: { Accept: 'text/html', 'User-Agent': 'LoveGoBuySheetPreview/1.0' },
        cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 300, '400-599': 0 } },
        signal: AbortSignal.timeout(9000)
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
    return origin + url.pathname + url.search;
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
    if (!pages.has(n)) pages.set(n, read(listingPage(path, n), true).then(parseCards));
    return pages.get(n);
  };
  const exists = async n => {
    const [rows, prior] = await Promise.all([rowsAt(n), rowsAt(n - 1)]);
    if (!rows.length) return false;
    const key = fingerprint(rows);
    return key !== firstKey && key !== fingerprint(prior);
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

export async function catalog({page=1, cat='', q='', count=true, sort='new'}={}) {
  // The public-catalog ID mapping comes from previously checked source listings.
  // Every match is revalidated against the current source detail before returning.
  if(!cat && /^\d{9,15}$/.test(q) && Object.hasOwn(marketplaceLookup,q)){
    const rows=await Promise.allSettled(marketplaceLookup[q].slice(0,20).map(id=>detail(id,false)));
    const items=rows.filter(x=>x.status==='fulfilled'&&x.value?.marketplaceId===q).map(x=>x.value)
    if(items.length)return {items,pages:1,total:items.length,categories:categoriesFrom(await read(defaultList))}
  }
  const current = Math.max(1, Math.min(25000, parseInt(page,10) || 1));
  const keyword = String(q||'').trim().slice(0,100);
  const category = /^[a-z][a-z0-9-]{0,48}$/.test(cat) && !['all','allproducts'].includes(cat) ? cat : '';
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
  if(!keyword && ['price','hot'].includes(sort)){const u=new URL(path,origin);u.searchParams.set('sort',sort);u.searchParams.set('sort_asc',sort==='price'?'asc':'desc');path=u.pathname+u.search;}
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
  const vendors={'cnfans.com':'CNFans','mulebuy.com':'Mulebuy','oopbuy.com':'Oopbuy','allchinabuy.com':'AllChinaBuy','kakobuy.com':'Kakobuy','acbuy.com':'ACBuy','ootdbuy.com':'OOTDBuy','hubbuycn.com':'HubBuyCN','eastmallbuy.com':'EastMallBuy','loongbuy.com':'Loongbuy','superbuy.com':'Superbuy','sugargoo.com':'Sugargoo','orientdig.com':'Orientdig','bbdbuy.com':'BBDBuy','hoobuy.com':'Hoobuy','ponybuy.com':'PonyBuy','lovegobuy.com':'Lovegobuy','panglobalbuy.com':'PanGlobalBuy','basetao.com':'Basetao'};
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
  const encoded=encodeURIComponent('https://weidian.com/item.html?itemID='+id)
  const fallback={
    Oopbuy:'https://oopbuy.com/goods/details?id='+id+'&channel=weidian',
    CNFans:'https://cnfans.com/product/?shop_type=weidian&id='+id,
    Lovegobuy:'https://www.lovegobuy.com/product?shop_type=weidian&id='+id,
    Superbuy:'https://www.superbuy.com/en/page/buy/?url='+encoded
  }
  for(const [name,url] of Object.entries(fallback))if(!agents.some(a=>a.name===name))agents.push({name,url})
  return agents;
}

export async function detail(id, withSeller=false) {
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
    buy:marketId ? 'https://www.lovegobuy.com/product?id='+marketId+'&shop_type=weidian&invite_code=161CPG' : ''};
}


// Compare live source pages against the image index in bounded batches.
export async function coverageBatch(batch,last) {
 const pages=[]
 for(let i=batch*10+1;i<=Math.min(last,batch*10+10);i+=2) {
   const rows=await Promise.all([i,i+1].filter(n=>n<=last).map(async n=>parseCards(await read(listingPage(defaultList,n),true))))
   pages.push(...rows)
 }
 return pages
}

