// Parse only the current listing; suggested products and platform logos have their own galleries.
function readDetail(doc, path) {
  const source = 'https://cnfanshp.com';
  const detail = doc.querySelector('.product-detail');
  if (!detail) throw Error('Product unavailable');
  const text = element => element?.textContent.trim() || '';
  const safeURL = value => {
    try {
      if (!value) return null;
      const u = new URL(value, source);
      return /^https?:$/.test(u.protocol) && !u.username && !u.password ? u : null;
    } catch { return null; }
  };
  const weidianURL = value => {
    const u = safeURL(value);
    return u && /^(www\.)?weidian\.com$/.test(u.hostname) && u.pathname === '/item.html' && /^\d+$/.test(u.searchParams.get('itemID') || u.searchParams.get('itemId') || '') ? u : null;
  };
  const sourceImage = element => {
    const value = element.getAttribute('data-original') || element.getAttribute('data-src') || element.getAttribute('src');
    const u = safeURL(value);
    return u && /^(www\.)?cnfanshp\.com$/.test(u.hostname) && u.pathname.startsWith('/uploads/') ? u.href : '';
  };
  const originalLinks = [...detail.querySelectorAll('a[href]')].map(a => weidianURL(a.getAttribute('href'))).filter(Boolean);
  const printedID = text(detail.querySelector('.product-id')).match(/\b\d+\b/)?.[0] || '';
  const idOf = u => u.searchParams.get('itemID') || u.searchParams.get('itemId');
  const canonical = originalLinks.find(u => !printedID || idOf(u) === printedID);
  const itemId = canonical ? idOf(canonical) : printedID;
  const agents = [];
  const recognized = new Map(('Oopbuy CNFans Mulebuy AllChinaBuy Kakobuy ACBuy OOTDBuy HubbuyCN EastMallBuy Loongbuy Superbuy Sugargoo Orientdig BBDBuy Hoobuy Joyagoo PonyBuy Lovegobuy Panglobalbuy Basetao CSSBuy Itaobuy FansBuy LoloBuy RizzitGO Hipobuy USFans Litbuy').split(' ').map(name => [name.toLowerCase()+'.com', name]));
  for (const a of doc.querySelectorAll('a.platform-option[href]')) {
    const u = safeURL(a.getAttribute('href'));
    if (!u || !itemId) continue;
    const name = recognized.get(u.hostname.replace(/^(www|m|link)\./,''));
    let target;
    try { target = decodeURIComponent(u.href); } catch { continue; }
    if (!name || !new RegExp('(?:^|[^0-9])'+itemId+'(?:$|[^0-9])').test(target) || agents.some(agent => agent.name === name)) continue;
    u.protocol = 'https:';
    agents.push({name,url:u.href});
  }
  const photos=[],qc=[],details=[],styles=[];
  for (const image of detail.querySelectorAll('img')) {
    if (image.closest('.product-card,.related-products,.platform-option')) continue;
    const src = sourceImage(image);
    if (!src) continue;
    const style = image.closest('[data-sku-id], [data-style-id], .sku-item, .style-item, .variant-option, .variant-item, .style-gallery, .styles, .variants, .sku-list');
    if (style) {
      const record = image.closest('[data-weidian-url],[data-sku-id],[data-url],a[href]') || style;
      const skuId = record.getAttribute('data-sku-id') || '';
      const rawLink = weidianURL(record.getAttribute('data-weidian-url') || record.getAttribute('data-url') || record.getAttribute('href'));
      const name = record.getAttribute('data-name') || image.alt || style.getAttribute('title') || '';
      let url='';
      if (rawLink && idOf(rawLink)===itemId && (rawLink.searchParams.has('skuId') || rawLink.hash.startsWith('#sku_'))) url=rawLink.href;
      else if (canonical && /^\d+$/.test(skuId)) {
        const target = new URL(canonical.href);
        target.hash='sku_'+itemId+'_'+encodeURIComponent(name).replaceAll('_','%5F')+'_'+skuId;
        url=target.href;
      }
      if (!styles.some(s => s.image===src && s.skuId===skuId && s.url===url)) styles.push({name,url,image:src,skuId});
      continue;
    }
    const target = image.closest('.qc-photos,.qc-images,.qc-gallery,.quality-control,[data-role="qc"]') ? qc :
      image.closest('.main-image,.thumbnail,.product-gallery') ? photos :
      image.closest('.product-description,.product-content,.detail-images,.product-details-content,.product-detail-content') ? details : null;
    if (target && !target.includes(src)) target.push(src);
  }
  const price = detail.querySelector('.product-price');
  const raw = text(price).replace(/[,\s]/g,'').match(/\d+(?:\.\d+)?/);
  return {path,title:text(detail.querySelector('.product-title,h1')),amount:raw?Number(raw[0]):null,currency:price?.getAttribute('data-currency') || 'CNY',
    photos,qc,details,styles,agents,weidian:canonical?.href || '',itemId};
}

async function renderDetail(doc, helpers) {
  const item = doc instanceof Document ? readDetail(doc,helpers.path) : doc;
  const {root}=helpers;
  if(helpers.sellerOptions && item.weidian && !item.styles.length){
    const catalog=/\/(\d+)\.html$/.exec(helpers.path||item.path||'')?.[1];
    if(catalog){
      try{
        const response=await fetch('/style-options?'+new URLSearchParams({catalog,item:item.itemId}));
        if(response.ok){const payload=await response.json();if(Array.isArray(payload.styles))item.styles=payload.styles;}
      }catch{ /* Keep the source gallery when seller options are unavailable. */ }
    }
  }
  const i18n=window.OopLocale;
  const t=label=>i18n?.t(label) || label;
  const names=[item.title,...item.styles.map(s=>s.name)];
  const translated=i18n ? await i18n.names(names) : names;
  function el(tag, cls, value) {
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(value!=null)node.textContent=value;
    return node;
  }
  function ext(url, cls, label) {
    const a=el('a',cls,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer nofollow';return a;
  }
  function picture(src, label, lazy=true) {
    const img=el('img');img.src=src;img.alt=label||'';img.loading=lazy?'lazy':'eager';return img;
  }
  function labeledSection(title,count){
    const head=el('div','op-media-head');
    head.append(el('h2','',title),el('span','',String(count)));
    return head;
  }
  const article=el('article','op-product');
  const layout=el('div','op-columns'),left=el('section'),right=el('section','op-panel');
  const title=translated[0] || item.title;
  document.title=title+' · Oopbuy';
  const current=el('a','op-main'),mainImage=picture('',title,false);
  mainImage.removeAttribute('src');
  current.target='_blank';current.rel='noopener noreferrer';current.append(mainImage);
  const show=src=>{ if(src){mainImage.src=src;current.href=src;current.hidden=false;} };
  const initial=item.photos[0] || item.styles.find(s=>s.image)?.image || item.details[0] || item.qc[0];
  current.hidden=!initial;show(initial);
  left.append(labeledSection(t('Product photos'),item.photos.length),current);
  if(item.photos.length>1){
    const strip=el('div','op-strip');
    item.photos.forEach((src,i)=>{
      const button=el('button','op-tile');button.type='button';button.ariaLabel=t('Product photos')+' '+(i+1);
      button.setAttribute('aria-pressed',String(src===initial));button.append(picture(src,''));
      button.onclick=()=>{show(src);for(const b of strip.children)b.setAttribute('aria-pressed',String(b===button))};
      strip.append(button);
    });
    left.append(strip);
  }
  right.append(el('h1','op-title',title));
  if(item.itemId)right.append(el('p','op-id',t('Product ID')+' '+item.itemId));
  if(item.amount!==null) {
    const cost=el('p','op-price');right.append(cost);
    const refresh=async()=>{
      if(window.OopFX)await OopFX.ready();
      cost.textContent=window.OopFX ? await OopFX.format(item.amount,item.currency) : item.currency+' '+item.amount;
    };
    refresh().catch(()=>{cost.textContent=item.currency+' '+item.amount;});
    const old=root._oopPriceHandler;if(old)window.removeEventListener('oopcurrencychange',old);
    root._oopPriceHandler=refresh;window.addEventListener('oopcurrencychange',refresh);
  }
  const buy=item.agents.find(a=>a.name==='Oopbuy')?.url || (item.weidian?'https://oopbuy.com/product/weidian/'+item.itemId:'');
  if(buy)right.append(ext(buy,'op-primary',t('Open Oopbuy link')));
  const actions=el('div','op-actions'),other=item.agents.filter(a=>a.name!=='Oopbuy');
  if(other.length){
    const list=el('details','op-menu'),summary=el('summary','',t('Other buying agents')),links=el('div','op-links');
    for(const a of other)links.append(ext(a.url,'',a.name));
    list.append(summary,links);actions.append(list);
  }
  let selected=null;const status=el('p','op-status');status.setAttribute('role','status');
  const copy=el('button','op-copy',t('Copy Weidian link'));copy.type='button';
  if(item.weidian){
    copy.onclick=async()=>{
      const target=selected?selected.url:item.weidian;
      if(!target)return;
      try { await navigator.clipboard.writeText(target);status.textContent=t('Link copied'); }
      catch {const input=el('input');input.readOnly=true;input.value=target;input.ariaLabel=t('Copy link');status.replaceChildren(input);input.select();}
    };
    actions.append(copy);
  }
  right.append(actions,status);
  if(item.styles.length){
    const wrap=el('div','op-choices'),chosen=el('p','op-style-name');
    right.append(labeledSection(t('Styles'),item.styles.length),wrap,chosen);
    item.styles.forEach((s,index)=>{
      const b=el('button','op-tile');b.type='button';
      b.title=translated[index+1] || t('Styles')+' '+(index+1);b.ariaLabel=b.title;b.setAttribute('aria-pressed','false');
      if(s.image)b.append(picture(s.image,''));else b.textContent=b.title;
      b.onclick=()=>{
        const previous=selected===s;selected=previous?null:s;
        for(const choice of wrap.children)choice.setAttribute('aria-pressed',String(!previous && choice===b));
        show(selected?.image || initial);
        chosen.textContent=selected?b.title:'';
        copy.textContent=t(selected?'Copy style link':'Copy Weidian link');
        copy.disabled=Boolean(selected && !selected.url);
        status.textContent=copy.disabled?t('No style link available'):'';
      };
      wrap.append(b);
    });
  }
  layout.append(left,right);article.append(layout);
  for(const [label,urls] of [['QC photos',item.qc],['Product details',item.details]]){
    if(!urls.length)continue;
    const section=el('section','op-gallery'),grid=el('div','op-images');
    urls.forEach((src,i)=>{const a=ext(src);a.append(picture(src,t(label)+' '+(i+1)));grid.append(a);});
    section.append(labeledSection(t(label),urls.length),grid);article.append(section);
  }
  root.replaceChildren(article);
}
window.readDetail=readDetail;
window.renderDetail=renderDetail;
