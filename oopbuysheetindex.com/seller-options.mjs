// Supplemental styles are read exclusively for a marketplace listing verified on cnfanshp.
export async function sellerOptions(catalogId, itemId) {
  const empty={styles:[]};
  if(!/^\d{1,8}$/.test(catalogId) || !/^\d{6,18}$/.test(itemId))return empty;
  const fetchPublic=(url,timeout=7000)=>fetch(url,{headers:{Accept:'text/html, application/json'},signal:AbortSignal.timeout(timeout),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':300,'400-599':0}}});
  let verified=false;
  for(const host of ['cnfanshp.com','www.cnfanshp.com']){
    try{
      const res=await fetchPublic('https://'+host+'/AllProducts/'+catalogId+'.html');
      if(!res.ok)continue;
      const markup=(await res.text()).split(/class=["']product-detail["']/i)[1]?.split(/class=["'](?:product-list|related-products)["']/i)[0] || '';
      verified=[...markup.matchAll(/href=["'](https?:\/\/(?:www\.)?weidian\.com\/item\.html\?[^"']+)/gi)].some(match=>{
        const u=new URL(match[1].replaceAll('&amp;','&'));return (u.searchParams.get('itemID')||u.searchParams.get('itemId'))===itemId;
      });
      if(verified)break;
    }catch{}
  }
  if(!verified)return empty;
  const product='https://weidian.com/item.html?itemID='+itemId;
  function parse(model){
    if(String(model?.item_info?.item_id)!==itemId)throw Error('Listing mismatch');
    const props=model.sku_properties||{};
    const values=new Map();
    for(const group of props.attr_list||[]){
      for(const v of group.attr_values||[])values.set(String(v.attr_id),{name:String(v.attr_value||''),image:photo(v.img)});
    }
    return {styles:Object.entries(props.sku||{}).flatMap(([key,s])=>{
      const skuId=String(s.id||key),ids=String(s.attr_ids||'').split('-').filter(Boolean);
      const attrs=ids.map(id=>values.get(id));
      if(!/^\d+$/.test(skuId)||!attrs.length||attrs.some(v=>!v?.name))return [];
      const name=attrs.map(v=>v.name).join(' / ');
      const image=photo(s.img)||attrs.find(v=>v.image)?.image||'';
      return [{name,image,skuId,url:product+'#sku_'+itemId+'_'+encodeURIComponent(name).replaceAll('_','%5F')+'_'+skuId}];
    })};
  }
  function photo(raw){
    if(!raw)return '';
    try{
      const u=new URL(raw,product);
      if(u.username||u.password||!/(^|\.)geilicdn\.com$/i.test(u.hostname)||!/^https?:$/.test(u.protocol))return '';
      u.protocol='https:';return u.href;
    }catch{return ''}
  }
  try{
    const r=await fetchPublic(product);
    if(r.ok){
      const raw=(await r.text()).match(/id="__rocker-render-inject__"[^>]*data-obj="([^"]+)"/)?.[1];
      if(raw){
        const decoded=raw.replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&#x([\da-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
        return parse(JSON.parse(decoded)?.result?.default_model);
      }
    }
  }catch{}
  try{
    const query=new URLSearchParams({param:JSON.stringify({vitemId:itemId,lang:'en',from:'h5'})});
    const r=await fetchPublic('https://thor.weidian.com/detail/getItemInfo/1.0?'+query,4500);
    if(r.ok)return parse((await r.json())?.result?.default_model);
  }catch{}
  return empty;
}
