(async function () {
  const ui = window.OopLocale, fx = window.OopFX;
  const t = label => ui.t(label);
  const query = new URLSearchParams(location.search), locale = ui.locale;
  const oldPath = query.get('path') || '';
  const item = query.get('item') || oldPath.match(/\/(\d+)\.html$/)?.[1];
  const view = item ? 'detail' : query.get('view') || (oldPath ? 'catalog' : 'home');
  const category = query.get('cat') || '', keyword = query.get('q') || '';
  const page = Math.max(1, Number.parseInt(query.get('page')) || 1);
  const main = document.getElementById('main');
  const escape = value => String(value ?? '').replace(/[&<>"']/g, s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  function url(view, values = {}) {
    const p = new URLSearchParams({lang:locale,view});
    for (const [k,v] of Object.entries(values)) if(v) p.set(k,v);
    return '/?'+p;
  }
  const itemUrl = id => url('detail',{item:id});
  const catalogUrl = (p=1, cat=category, q=keyword) => url('catalog',{cat,q,page:p});
  const selectors = document.querySelector('.tools');
  selectors.querySelector('#register').textContent=t('Join Oopbuy');
  for (const [id,name] of Object.entries(ui.languages)) language.add(new Option(name,id,id===locale,id===locale));
  language.onchange=()=>{query.set('lang',language.value);location.search=query};
  for(const code of fx.currencies) currency.add(new Option(code,code,code===fx.currency,code===fx.currency));
  currency.onchange=()=>fx.set(currency.value);
  document.documentElement.lang=locale;
  language.ariaLabel=t('Language');currency.ariaLabel=t('Currency');
  document.querySelector('.brand').href=url('home');
  document.querySelector('.brand small').textContent=t('Spreadsheet');
  const menus=[['home','Home'],['catalog','Spreadsheet'],['categories','Categories'],['image','Image search']];
  nav.innerHTML=menus.map(([id,label])=>'<a href="'+url(id)+'" class="'+(view===id?'active':'')+'">'+escape(t(label))+'</a>').join('');
  document.title='Oopbuy · '+t(menus.find(([id])=>id===view)?.[1]||'Products');
  const camera='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  const search=()=>'<form class="searchform" method="get" action="/"><input type="hidden" name="view" value="catalog"><input type="hidden" name="lang" value="'+locale+'"><input type="search" name="q" value="'+escape(keyword)+'" placeholder="'+escape(t('Search products'))+'" aria-label="'+escape(t('Search products'))+'"><a class="camera" href="'+url('image')+'" aria-label="'+escape(t('Image search'))+'">'+camera+'</a><button class="button">'+escape(t('Search'))+'</button></form>';
  function notice(node, key) { node.innerHTML='<p class="notice">'+escape(t(key))+' · <a class="under" href="'+escape(location.href)+'">'+escape(t('Retry'))+'</a></p>'; }
  async function listings(p=1,cat='',q='') {
    const r=await fetch('/api/catalog?'+new URLSearchParams({page:p,cat,q:ui.sourceQuery(q)}));
    if(!r.ok) throw Error('catalog');
    const data=await r.json();if(!Array.isArray(data.items)) throw Error('items');return data;
  }
  const catNames={'shoes':'Shoes','hoodies-sweaters':'Sweatshirts','t-shirts':'T-shirts','jackets':'Jackets','pants-shorts':'Pants & shorts','headwear':'Headwear','accessories':'Accessories','jersey':'Jerseys','electronics':'Electronics','other-stuff':'Other'};
  function categoryName(c){return catNames[c.id]?t(catNames[c.id]):ui.localName(c.name)}
  function chips(groups){return '<nav class="chips"><a href="'+catalogUrl(1,'','')+'" class="'+(!category?'active':'')+'">'+escape(t('All'))+'</a>'+groups.map(c=>'<a class="'+(category===c.id?'active':'')+'" href="'+catalogUrl(1,c.id,'')+'">'+escape(categoryName(c))+'</a>').join('')+'</nav>'}
  async function cards(items,node){
    const names=await ui.names(items.map(v=>v.name));
    node.innerHTML=items.map((v,i)=>'<a class="card" href="'+itemUrl(v.id)+'">'+(v.image?'<img loading="lazy" src="'+escape(v.image)+'" alt="'+escape(names[i])+'">':'<div class="blank"></div>')+'<span>'+escape(names[i])+'</span><strong data-cny="'+escape(v.price)+'">'+escape(v.price!==''&&v.price!=null?fx.format(Number(v.price),'CNY'):'')+'</strong></a>').join('');
  }
  fx.ready();
  const asOf=document.createElement('time');asOf.dateTime=new Date(fx.date).toISOString();asOf.textContent=' · '+new Intl.DateTimeFormat(locale).format(new Date(fx.date));document.querySelector('footer a').append(asOf);
  window.addEventListener('oopcurrencychange',()=>{
    for(const price of main.querySelectorAll('[data-cny]'))price.textContent=fx.format(price.dataset.cny,'CNY');
    asOf.dateTime=new Date(fx.date).toISOString();asOf.textContent=' · '+new Intl.DateTimeFormat(locale).format(new Date(fx.date));
  });
  try {
    if(view==='image'){
      main.className='visual';await window.OopCatalog.image(main,{lang:locale,href:itemUrl});return;
    }
    if(view==='detail'){
      main.innerHTML='<div class="crumb"><a href="'+catalogUrl(1,'','')+'">'+escape(t('Spreadsheet'))+'</a></div><section id="product"></section>';
      if(!/^\d{1,8}$/.test(item))throw Error('id');
      const path='/AllProducts/'+item+'.html';
      const r=await fetch('/catalog?'+new URLSearchParams({path}));
      if(!r.ok) throw Error('detail');
      const doc=new DOMParser().parseFromString(await r.text(),'text/html');
      if(!doc.querySelector('.product-detail'))throw Error('detail');
      await renderDetail(doc,{root:document.getElementById('product'),locale,path,translate:async s=>(await ui.names([s]))[0],formatPrice:(a,b)=>fx.format(a,b)});return;
    }
    if(view==='home'){
      main.innerHTML='<section class="hero"><div><h1>Oopbuy <br>'+escape(t('Spreadsheet'))+'</h1><p>'+escape(t('Your next find starts here.'))+'</p>'+search()+'<a class="under" href="'+catalogUrl(1,'','')+'">'+escape(t('Open spreadsheet'))+'</a></div><section><div class="line"><h2>'+escape(t('Latest finds'))+'</h2><a href="'+catalogUrl(1,'','')+'">'+escape(t('View all'))+'</a></div><div id="latest" class="grid feature"></div></section></section><div id="groups"></div><div id="collections"></div>';
      const data=await listings();await cards(data.items.slice(0,3),latest);groups.innerHTML=chips(data.categories);
      const sections=data.categories.slice(0,3).map(c=>{const section=document.createElement('section');section.className='collection';section.innerHTML='<div><h2>'+escape(categoryName(c))+'</h2><a class="under" href="'+catalogUrl(1,c.id,'')+'">'+escape(t('View all'))+'</a></div><div class="grid"></div>';collections.append(section);return {c,node:section.lastElementChild}});
      await Promise.all(sections.map(async({c,node})=>{try{await cards((await listings(1,c.id)).items.slice(0,4),node)}catch{notice(node,'Catalog unavailable')}}));return;
    }
    main.className='catalog';main.innerHTML='<h1>'+escape(t(view==='categories'?'Categories':'Spreadsheet'))+'</h1>'+search()+'<div id="groups"></div><div class="heading" id="count"></div><div id="list" class="grid"></div><form class="pager" id="pager"></form>';
    const data=await listings(page,category,keyword);groups.innerHTML=chips(data.categories);
    count.textContent=new Intl.NumberFormat(locale).format(data.total)+' · '+t('Products');
    if(!data.items.length){list.textContent=t('No results');return}
    await cards(data.items,list);
    const current=Number(data.page)||page, max=Number(data.pages)||1;
    pager.innerHTML=(current>1?'<a href="'+catalogUrl(current-1)+'">'+escape(t('Previous'))+'</a>':'')+'<label>'+escape(t('Page'))+' <input type="number" id="jump" min="1" max="'+max+'" value="'+current+'"> / '+max+'</label><button>'+escape(t('Go'))+'</button>'+(current<max?'<a href="'+catalogUrl(current+1)+'">'+escape(t('Next'))+'</a>':'');
    pager.onsubmit=e=>{e.preventDefault();location.assign(catalogUrl(Number(jump.value)))};
  } catch {notice(document.getElementById('product')||document.getElementById('latest')||main,view==='detail'?'Product unavailable':'Catalog unavailable')}
})();
