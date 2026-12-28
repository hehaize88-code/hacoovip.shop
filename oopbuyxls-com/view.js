const svg={
 search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
 cam:'M3 6h4l2-3h6l2 3h4v14H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 heart:'M12 21 3 12C-3 4 7 0 12 7 17 0 27 4 21 12Z',bag:'M4 7h16l1 14H3z M8 9V6a4 4 0 0 1 8 0v3',
 menu:'M3 5h18M3 12h18M3 19h18',arrow:'M4 12h16m-6-6 6 6-6 6',plus:'M12 5v14M5 12h14',check:'M5 12l4 5L20 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',table:'M2 4h20v16H2zM2 9h20M2 14h20M9 9v11M16 9v11',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',link:'M10 14l4-4M7 11l-2 2a4 4 0 0 0 6 6l2-2m4-4 2-2a4 4 0 0 0-6-6l-2 2',
 compare:'M12 3v17m-5 0h10M3 7l9-2 9 2M6 7l-4 8q4 4 8 0zM18 7l-4 8q4 4 8 0z',
 box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7 5l9 5',
 shoe:'M3 6l5 3 4-2 4 6 6 2v4H2zM2 16h19m-9-6-2 2m4 0-2 2',
 tee:'M8 3l-6 4 3 5 3-2v11h9V10l3 2 2-5-6-4a4 4 0 0 1-8 0z',
 pants:'M6 3h12l2 18h-6l-2-11-2 11H4zM6 6h12',
 watch:'M9 6V2h6v4M9 18v4h6v-4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 8v4l3 1',
 scan:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M6 8v8m4-8v8m3-8v8m4-8v8',
 excel:'M8 3h13v18H8zM8 9h13m-13 6h13m-7-12v18M2 7l8 10m0-10L2 17',external:'M6 18 19 5M7 5h12v12'
}
const ic=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+svg[k]+'"/></svg>'
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const topTerms=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
const slugs={4:'shoes',5:'hoodies',6:'t-shirts',7:'jackets',8:'pants',9:'hats',10:'accessories',11:'sets',12:'electronics',13:'other',15:'jerseys'}
const curated=[5950,5832,5039,5214,5906,4153,5629,5398,5901,6049]
const navs=[['','Home'],['spreadsheet','Spreadsheet'],['qc','QC photos'],['shipping','Shipping'],['guides','Guides'],['articles','Articles'],['faq','FAQ']]
const currencies=['CNY','USD','EUR','GBP','CAD','AUD','PLN','SEK','RON','JPY','BRL','HKD','DKK','CHF','CZK','HUF']
const agent='https://oopbuy.com',reg=agent+'/register'
const originImg='https://cnfanshp.com'
const button=(a,t,cls='btn',v='')=>'<button type="button" class="'+cls+'" data-act="'+a+'" data-v="'+esc(v)+'">'+t+'</button>'
const link=(url,t,cls='')=>'<a class="'+cls+'" href="'+esc(url)+'"'+(url.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'>'+t+'</a>'
const opt=(id,label,current)=>'<option value="'+esc(id)+'" '+(String(id)===String(current)?'selected':'')+'>'+esc(label)+'</option>'
const entry=(id,label,value='',type='number',extra='')=>'<label>'+label+'<input class="field" id="'+id+'" type="'+type+'" value="'+esc(value)+'" '+(type==='number'?'min="0" step="any"':'')+' '+extra+'></label>'
function matcher(q,name,cat){
 const text=q.toLowerCase().trim().replace(/\s+/g,' '),m=text.match(/^(?:nike )?(?:air )?(?:jordan|aj|j)\s*([0-9]+)$/)
 if(m){const model=new RegExp('(?:jordan|\\baj|\\bj)[ -]*'+m[1]+'(?![0-9])','i');return r=>model.test(r[1])}
 if(/^#?\d+$/.test(text))return r=>String(r[0])===text.replace('#','')||String(r[7])===text||r[1].toLowerCase().includes(text)
 const tokens=text.split(' ')
 return r=>{let n=(r[1]+' '+cat(r[4])+' '+slugs[r[4]]).toLowerCase()
 if(!tokens.every(k=>n.includes(k)))n+=' '+name(r[1]).toLowerCase()
 return tokens.every(k=>n.includes(k))}
}
function view(S,u,state){
const {dict,locale,langs,fx,reader,lang,rows,terms}=S
const t=k=>esc(dict[k]||k),path=u.pathname.split('/').filter(Boolean).slice(1),route=path[0]||'',param=path[1],sp=u.searchParams,get=k=>sp.get(k)||'',q=get('q'),base='/'+lang+'/',url=(p='')=>!p&&lang==='en'?'/':base+p
const amount=(n,c=state.cur)=>new Intl.NumberFormat(lang,{style:'currency',currency:c,maximumFractionDigits:2}).format(n*(fx[c]||1))
const pattern=new RegExp('\\b('+terms+')\\b','gi'),name=x=>lang==='en'?x:x.replace(pattern,m=>dict[m.toLowerCase()]||m)
const cat=id=>locale[8+Object.keys(slugs).indexOf(String(id))]
const items=new Map(rows.map(r=>[r[0],r])),pick=ids=>ids.map(x=>items.get(+x)).filter(Boolean)
const detailUrl=id=>url('product/'+id),find=(term='')=>url('spreadsheet'+(term?'?q='+encodeURIComponent(term):''))
const image=(r,lazy=true,alt='')=>'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+esc(originImg+r[3])+'" alt="'+esc(alt||name(r[1]))+'">'
const iconBtn=(a,i,id,label,cls)=>'<button type="button" class="'+cls+'" data-act="'+a+'" data-v="'+id+'" title="'+t(label)+'" aria-label="'+t(label)+'">'+ic(i)+'</button>'
const fav=id=>iconBtn('fav','heart',id,state.saved.includes(id)?'Remove from saved':'Save','heart '+(state.saved.includes(id)?'on':''))
const select=id=>iconBtn('select',state.sel.includes(id)?'check':'compare',id,'Compare','check '+(state.sel.includes(id)?'on':''))
const add=id=>iconBtn('add',state.haul[id]?'check':'plus',id,state.haul[id]?'Added':'Add to haul','plus '+(state.haul[id]?'on':''))
const card=(r,i)=>'<article class="card">'+link(detailUrl(r[0]),image(r,i>4),'pic')+fav(r[0])+select(r[0])+link(detailUrl(r[0]),esc(name(r[1])),'name')+'<div class="row"><b class="price">'+amount(r[2])+'</b>'+add(r[0])+'</div></article>'
const section=(title,body,to='',more='See all')=>'<section class="section"><div class="row"><h2>'+title+'</h2>'+(to?link(to,t(more)+ic('arrow'),'more'):'')+'</div>'+body+'</section>'
const grid=a=>'<div class="grid">'+a.map(card).join('')+'</div>'
const empty=(msg='No matches found')=>'<div class="empty"><p>'+t(msg)+'</p>'+link(find(),t('Browse the spreadsheet'),'btn primary')+'</div>'
const faq=(n=20)=>'<div class="faq">'+Array.from({length:n},(_,i)=>'<details><summary>'+esc(reader[i*2])+'</summary><p>'+esc(reader[i*2+1])+'</p></details>').join('')+'</div>'
const moreCats=[4,6,5,7,8,9,10,15,11,12,13],catImages={4:5039,6:5906,5:5133,7:5981,8:5629,9:5971,10:5952}
const cats=(n=11)=>'<div class="cats">'+moreCats.slice(0,n).map(id=>link(url('category/'+slugs[id]),image(items.get(catImages[id])||rows.find(x=>x[4]===id)||rows[0])+'<span>'+esc(cat(id))+'</span>','cat')).join('')+'</div>'
const tags=(a,cls='pill')=>a.map(v=>link(find(v),esc(v),cls)).join('')
const guides=(ids)=>'<div class="panels">'+ids.map(i=>link(url('articles/'+(i+1)),'<b>'+(i+1).toString().padStart(2,'0')+' ↗</b><h3>'+esc(reader[40+4*i])+'</h3>','panel guide')).join('')+'</div>'
const steps=()=>'<div class="panels">'+['Choose a product','Check the photos and price','Complete your order'].map((x,i)=>'<div class="panel"><h3><span class="green">0'+(i+1)+'</span> '+t(x)+'</h3><p>'+t(['Use the search bar or browse by category. Save items to your haul to compare them.','Review the seller images, sizes and current listing. Confirm the exact variant on OopBuy.','Open the item on OopBuy. Check warehouse photos before paying for international shipping.'][i])+'</p></div>').join('')+'</div>'
const nav=navs.map(([k,l])=>link(url(k),t(l),route===k?'active':'')).join('')
const tools=()=>'<div class="tags">'+button('search',ic('cam')+t('Search by image'))+button('convert',ic('link')+t('Link Converter'))+button('agents',ic('compare')+t('Agent Comparison'))+button('track',ic('box')+t('Track a parcel'))+link(url('shipping'),t('Shipping calculator'),'btn')+'</div>'
const logo=link(url(),'<img src="/logo.svg" alt="OopBuy"><b class="badge">XLS</b>','logo')
const header='<header><div class="wrap">'+logo+'<nav>'+nav+'</nav><div class="bar right">'+(route?iconBtn('search','search','', 'Search','optional'):'')+'<select id="lang" class="settings" aria-label="Language">'+langs.map(r=>opt(r[0],r[0]===lang?r[0].toUpperCase():r[1],lang)).join('')+'</select><select class="settings" id="cur" aria-label="Currency">'+currencies.map(c=>opt(c,c,state.cur)).join('')+'</select>'+link(url('saved'),ic('heart')+(state.saved.length||''),'favbtn')+link(url('haul'),ic('bag')+'<span class="optional">'+t('My haul')+'</span> '+Object.values(state.haul).reduce((a,b)=>a+b,0),'btn primary')+button('menu',ic('menu'),'hamb')+'</div></div></header>'
const footer='<footer><div class="wrap row"><div>'+logo+'<p class="muted">'+t('Independent site. Orders are handled by OopBuy.')+'</p></div><div class="flex">'+link(url('categories'),t('Categories'))+button('menu',t('Tools'))+link(reg,t('Sign up')+ic('external'))+link(agent+'/user/order',t('My orders'))+link('https://www.exchangerate-api.com/','FX · ExchangeRate-API')+'</div></div></footer>'
const heading=(h,sub='')=>'<div class="sub"><h1>'+h+'</h1>'+sub+'</div>'
const hero=()=>'<section class="hero"><div class="lead"><div class="kicker"><i class="dot"></i>'+rows.length.toLocaleString('en')+' '+t('Products')+' &nbsp; / &nbsp; 11 '+t('Categories')+'<span class="hideMobile"> · '+t('Updated')+' '+S.date+'</span>'+'</div><h1>OopBuy<br><span>'+t('Spreadsheet')+'</span></h1><p>'+t('Explore products, compare prices and export your own Excel sheet.')+'</p><div class="finder">'+button('search',ic('search')+t('Search items, brands, categories...'),'')+iconBtn('camera','cam','','Search by image','cam')+button('search',t('Search'),'btn primary')+'</div><div class="quick"><b>'+t('Popular')+'</b>'+topTerms.slice(0,4).map(s=>button('keyword',s,'',s)).join('')+'</div></div><div class="sheetart"><div class="mock"><div class="mockhead">'+ic('table')+' OopBuy.xlsx <span>•••</span></div><div class="mockrow abc"><i></i><b>A</b><b>B</b><b>C</b></div>'+pick([5039,5981,5214]).map((r,i)=>link(detailUrl(r[0]),'<i>'+(i+1)+'</i><span>'+image(r,false)+esc(name(['Adidas Samba','Celine','Trapstar'][i]))+'</span><span>'+amount(r[2])+'</span><strong>'+ic('external')+'</strong>','mockrow')).join('')+'</div><span class="cross">✳</span>'+link(find(),ic('excel')+' .xlsx','excel')+'</div></section>'
const qcRows=()=>pick(Object.keys(state.qc)).filter(r=>state.qc[r[0]]?.length).map(r=>{let n=[...r];n[3]=new URL(state.qc[r[0]][0]).pathname;return n})
const qcSection=()=>qcRows().length?grid(qcRows()):'<div class="panel"><h3>'+t('No verified QC photos are available for this selection.')+'</h3><p>'+t('Only items explicitly marked as quality inspection photos appear here. Seller images are shown separately.')+'</p><br>'+link(url('articles/3'),t('Photo guide')+ic('arrow'),'more')+'</div>'
const brands=()=>'<div class="tags">'+tags(['Nike','Adidas','New Balance','Ralph Lauren','Moncler','Corteiz','Stone Island','Chrome Hearts','Prada','Gucci','Trapstar'])+'</div>'
const layout=()=>'<div class="tags">'+iconBtn('grid','grid','','Grid','btn square '+(!state.table?'on':''))+iconBtn('table','table','','Table','btn square '+(state.table?'on':''))+'</div>'
const table=(a,haul=false)=>'<div class="scroll"><table><thead><tr>'+['Select','Product','Category','Price',...(haul?['Quantity','Subtotal','Remove']:['My haul'])].map(s=>'<th>'+t(s)+'</th>').join('')+'</tr></thead><tbody>'+a.map(r=>'<tr><td>'+select(r[0]).replace('class="check','class="btn square')+'</td><td>'+link(detailUrl(r[0]),image(r)+'<span>'+esc(name(r[1]))+'<br><small>#'+r[0]+'</small></span>')+'</td><td>'+esc(cat(r[4]))+'</td><td>'+amount(r[2])+'</td>'+(haul?'<td><input aria-label="'+t('Quantity')+'" class="field qty" type="number" min="1" max="999" data-qty="'+r[0]+'" value="'+state.haul[r[0]]+'"></td><td>'+amount(state.haul[r[0]]*r[2])+'</td><td>'+button('add','×','btn',r[0])+'</td>':'<td>'+add(r[0])+'</td>')+'</tr>').join('')+'</tbody></table></div>'
const budget=()=>'<div class="tags">'+[100,200,300,500].map(n=>link(find()+'?max='+n,t('Under')+' '+amount(n),'pill')).join('')+'</div>'
let body='',visible=[],title='OopBuy Spreadsheet – Latest Finds, QC Photos & Product Links'
const total=a=>a.reduce((s,r)=>s+r[2]*(state.haul[r[0]]||1),0)
if(!route){
 body=hero()+section(t('Browse by category'),cats(8),url('categories'))+section(t('Featured finds'),grid(pick(curated)),find(),'View spreadsheet')+section(t('Latest finds'),grid(rows.slice(0,5)),find())+section(t('Budget finds'),budget()+'<br>'+grid(rows.filter(r=>r[2]<100).slice(0,5)),find()+'?max=100')+section(t('Popular brands'),brands())+section(t('QC photos'),qcSection(),url('qc'))+section(t('How to buy'),steps(),url('guides'))+section(t('Tools'),tools())+section(t('Articles'),guides([0,1,2,3,4,5,6,7,8,9]),url('articles'))+section(t('Frequently asked questions'),faq(),url('faq'))
}else if(['spreadsheet','category','saved','similar'].includes(route)){
 let id=Object.keys(slugs).find(i=>slugs[i]===param),a=route==='saved'?pick(state.saved):route==='similar'?pick(get('ids').split(',')):rows
 
 if(id)a=a.filter(r=>r[4]==id)
 if(q)a=a.filter(matcher(q,name,cat))
 if(get('max'))a=a.filter(r=>r[2]<=+get('max')+.00001)
 if(get('min'))a=a.filter(r=>r[2]>=+get('min')-.00001)
 if(get('qc'))a=a.filter(r=>state.qc[r[0]]?.length)
 if(get('sort'))a=[...a].sort((r,s)=>get('sort')==='low'?r[2]-s[2]:get('sort')==='high'?s[2]-r[2]:s[5]-r[5])
 const pages=Math.max(1,Math.ceil(a.length/60)),p=Math.max(1,Math.min(Math.floor(+get('page'))||1,pages)),pageUrl=n=>{let x=new URL(u);x.searchParams.set('page',n);return x.pathname+x.search}
 visible=a.slice((p-1)*60,p*60)
 title=(id?cat(id):route==='saved'?t('Saved'):route==='similar'?t('Similar images'):t('Spreadsheet'))+' · OopBuy'
 body='<div class="row sub"><div><h1>'+title.split(' · ')[0]+'</h1><p>'+a.length.toLocaleString(lang)+' '+t('Products')+' · '+t('Page')+' '+p+' / '+pages+'</p></div>'+layout()+'</div><form class="filters" id="filters">'+button('search',ic('search')+esc(q||dict['Search items, brands, categories...']||'Search items, brands, categories...'),'btn query')+'<select id="cat">'+opt('',locale[7],id)+Object.entries(slugs).map(([k,v])=>opt(v,cat(k),param)).join('')+'</select><select id="sort">'+[['','Newest'],['popular','Most viewed'],['low','Lowest price'],['high','Highest price']].map(([k,v])=>opt(k,dict[v]||v,get('sort'))).join('')+'</select>'+['min','max'].map((k,i)=>'<input class="btn" type=number step="any" min=0 id="'+k+'" placeholder="'+(lang==='en'?(i?'Max':'Min'):t(i?'Maximum':'Minimum'))+'" value="'+(get(k)?+(+get(k)*fx[state.cur]).toFixed(2):'')+'">').join('')+'<button class="btn primary">'+t('Filter')+'</button>'+button('qc',t('QC photos'),'btn '+(get('qc')?'on':''))+link(find(),t('Clear filters'),'btn')+'</form><div class="row"><div class="tags">'+button('all',ic('check')+t('Select all on this page'),'more')+'</div>'+button('export',ic('down')+' XLSX','btn')+'</div><br>'+(a.length?(state.table?table(visible):grid(visible)):empty(get('qc')?'No verified QC photos are available for this selection.':route==='saved'?'Your list is empty':'No matches found'))+'<form class="pages" id="pages">'+(p>1?link(pageUrl(p-1),'←','btn'):'')+'<input aria-label="Page" id="page" type="number" min="1" max="'+pages+'" value="'+p+'"> / '+pages+'<button class="btn">'+t('Go')+'</button>'+(p<pages?link(pageUrl(p+1),'→','btn primary'):'')+'</form>'
}else if(route==='product'){
 let r=items.get(+param),d=state.details[param]
 if(r){
 let [id,n,v,src]=r,imgs=d?.media?.all?.length?d.media.all:[originImg+src]
 title=name(d?.name||n)+' | OopBuy Spreadsheet'
 body='<br>'+link(find(),'← '+t('Spreadsheet'),'more')+' / '+link(url('category/'+slugs[r[4]]),esc(cat(r[4])))+' / #'+id+'<div class="split"><div><img class="big" id="mainpic" referrerpolicy="no-referrer" src="'+esc(imgs[0])+'" alt="'+esc(name(n))+'"><div class="thumbs">'+imgs.map((src,i)=>button('photo','<img referrerpolicy="no-referrer" src="'+esc(src)+'" alt="'+(i+1)+'">','',src)).join('')+'</div></div><div><div class="kicker">'+t('Product ID')+' · '+esc(d?.marketplaceId||id)+'</div><h1>'+esc(name(d?.name||n))+'</h1><b class="price">'+amount(+(d?.price||v))+'</b><p>'+t('Shipping is paid separately.')+'</p><div class="flex">'+(d?.buy?link(d.buy,t('Open on OopBuy')+ic('external'),'btn primary'):state.failed[id]?button('retry',t('Retry')):'<span class="muted">'+t('Check availability')+' …</span>')+button('add',ic(state.haul[id]?'check':'plus')+t(state.haul[id]?'Added':'Add to haul'),'btn',id)+button('select',ic('compare')+t('Compare'),'btn '+(state.sel.includes(id)?'on':''),id)+'</div><div class="flex">'+button('fav',ic('heart')+t(state.saved.includes(id)?'Remove from saved':'Save'),'more',id)+button('copy',ic('link')+t('Copy link'),'more',u.origin+detailUrl(id))+(d?.weidian?link(d.weidian,'Weidian ↗','more'):'')+'</div><div class="panel"><h3>'+t('QC photos')+'</h3>'+(d?.media.qc.length?d.media.qc.map(s=>'<img src="'+esc(s)+'">').join(''):'<p>'+t(state.failed[id]?'Source unavailable':d?'Only seller photos are available for this item.':'Check the original listing before paying.')+'</p>')+'</div>'+(d?.media.styles||[]).map(s=>s.url?button('copy',esc(name(s.name))+' '+ic('link'),'btn',s.url):esc(name(s.name))).join('')+'</div></div>'+section(t('Category')+' · '+esc(cat(r[4])),grid(rows.filter(x=>x[4]===r[4]&&x[0]!==id).slice(0,5)),url('category/'+slugs[r[4]]))
 }else body=empty()
}else if(route==='haul'){
 visible=pick(Object.keys(state.haul));body=heading(t('My haul'),'<p>'+t('Saved on this device')+'</p>')+(visible.length?table(visible,true)+'<div class="split"><div><div class="fields">'+['Budget','International shipping','Other fees'].map((k,i)=>entry('cost'+i,t(k)+' · '+state.cur,state.cost[i]?+(state.cost[i]*fx[state.cur]).toFixed(2):'')).join('')+'</div>'+link(url('shipping'),t('Shipping calculator')+' →','more')+'</div><div><div class="sum" id="sum"></div><div class="tags">'+button('exportHaul',ic('down')+t('Export to Excel'),'btn primary')+button('compare',t('Compare'))+link(find(),t('Continue browsing'),'btn')+'</div></div></div>':empty('Your list is empty'))
}else if(route==='categories')body=heading(t('Categories'))+cats()+section(t('Popular brands'),brands())+section(t('Budget finds'),budget())
else if(route==='qc')body=heading(t('QC photos'))+'<div class="flex"><input id="qcId" class="btn" inputmode="numeric" placeholder="'+t('Product ID')+'">'+button('verifyQC',t('Check photos'),'btn primary')+'<span id="qcResult"></span></div><br>'+qcSection()+section(t('Photo guide'),guides([2,4,7]))+section(t('Seller photos'),grid(pick(curated.slice(0,5))))
else if(route==='shipping')body=heading(t('Shipping calculator'))+'<div class="split"><div class="panel"><p>'+t("Use your carrier's rate card. Dimensions are in centimetres and weight is in kilograms.")+'</p><div class="fields">'+['Weight','Length','Width','Height','Volume divisor','Unit weight','First unit fee','Additional unit fee'].map((k,i)=>entry('ship'+i,t(k)+' '+['kg','cm','cm','cm','','kg',state.cur,state.cur][i],['','','','',6000,0.5,'',''][i])).join('')+'</div><div class="sum" id="estimate">'+t('Enter the rates for your shipping route.')+'</div></div><div><h2>'+t('Official shipping rates')+'</h2><p>'+t('This estimate excludes customs duties and optional services.')+'</p><br><div class="tags">'+link(agent+'/estimation',t('Open the official calculator')+ic('external'),'btn primary')+button('track',t('Track a parcel'))+'</div><br>'+guides([3])+'</div></div>'
else if(route==='guides')body=heading(t('How to buy'))+steps()+section(t('Tools'),tools())+section(t('Shopping guides'),guides([0,2,3,4,5,7]))+section(t('Frequently asked questions'),faq(5),url('faq'))
else if(route==='faq')body=heading(t('Frequently asked questions'))+faq()
else if(route==='articles'&&param){let i=40+4*(+param-1);title=reader[i]+' · OopBuy';body='<article class="reader">'+link(url('articles'),'← '+t('Articles'),'more')+'<h1>'+esc(reader[i])+'</h1>'+reader.slice(i+1,i+4).map(s=>'<p>'+esc(s)+'</p>').join('')+link(url(['haul','spreadsheet','qc','shipping','spreadsheet','guides','spreadsheet?max=300','category/hoodies','spreadsheet','shipping'][+param-1]),t(['My haul','Spreadsheet','QC photos','Shipping','Search','Tools','Budget finds','Categories','Spreadsheet','Shipping'][+param-1])+ic('arrow'),'btn primary')+'</article>'+section(t('Shopping guides'),guides([0,1,2,3,4,5,6,7,8,9].filter(j=>j!==+param-1).slice(0,3)))}
else if(route==='articles')body=heading(t('Articles'))+guides([0,1,2,3,4,5,6,7,8,9])
else body=empty()
if(route&&title.startsWith('OopBuy Spreadsheet'))title=(navs.find(x=>x[0]===route)?.[1]||route)+' · OopBuy XLS'
const sticky=state.sel.length?'<div class="row sticky"><b>'+state.sel.length+' · '+amount(pick(state.sel).reduce((a,r)=>a+r[2],0))+'</b>'+button('compare',t('Compare'),'btn primary')+button('export',ic('down')+' XLSX','')+button('put',ic('plus')+t('My haul'),'')+button('clear','×','')+'</div>':''
return {html:header+'<main class="wrap">'+body+sticky+'</main>'+footer,visible,title,route,nav,tools,cat,items,pick,amount,name,t,find,detailUrl,base,total}
}
