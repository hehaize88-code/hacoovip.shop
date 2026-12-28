const $=id=>document.getElementById(id),get=(k,f)=>{try{return JSON.parse(localStorage.getItem('oopxls.'+k))??f}catch{return f}},save=(k,v)=>{try{localStorage.setItem('oopxls.'+k,JSON.stringify(v))}catch{}}
const state={haul:get('haul',{}),saved:get('saved',[]),sel:[],table:get('table',false),cur:get('cur','CNY'),cost:get('cost',[0,0,0]),qc:get('qc',{}),details:{...setup.cover},failed:{}}
if(!currencies.includes(state.cur))state.cur='CNY'
let V,fingerprints,searchMode='',lastInput='',pending=new Set(),announce,active=-1
const t=k=>V.t(k),num=id=>Math.max(0,+$(id)?.value||0)
const toast=s=>{let e=$('toast');e.textContent=s;e.style.display='block';clearTimeout(announce);announce=setTimeout(()=>e.style.display='none',2300)}
function draw(){
 V=view(setup,new URL(location.href),state)
 $('app').innerHTML=V.html;document.title=V.title
 if(V.route==='product')loadDetails(+location.pathname.split('/')[3])
 updateSum()
 if(V.route==='spreadsheet'&&V.visible.length&&!location.search.match(/q=|sort=|min=|max=|qc=/))refresh(Math.max(1,Math.min(101,parseInt(new URL(location).searchParams.get('page'))||1)))
}
async function loadDetails(id,force=false){
 if(!V.items.has(id)||pending.has(id)||(!force&&(state.failed[id]||state.details[id]?.live)))return
 pending.add(id)
 try{
 let r=await fetch('/item/'+id,{credentials:'omit'});if(!r.ok)throw Error()
 let d=await r.json();if(!d?.name)throw Error()
 state.details[id]={...d,live:true}
 let x=V.items.get(id);x[1]=d.name;if(d.price)x[2]=+d.price;x[7]=d.marketplaceId
 if(d.media.qc.length)state.qc[id]=d.media.qc;else delete state.qc[id]
 save('qc',state.qc)
 }catch{state.failed[id]=true}
 pending.delete(id)
 if(location.pathname.endsWith('/product/'+id))draw()
}
function closeAll(){for(let d of document.querySelectorAll('dialog[open]'))d.close()}
function go(dest){
 const x=new URL(dest,location.href)
 closeAll()
 if(x.origin!==location.origin||x.pathname.split('/')[1]!==setup.lang){location.assign(x);return}
 history.pushState({},'',x);draw();window.scrollTo(0,0)
}
window.onpopstate=()=>{closeAll();draw()}
function modal(title,html){
 closeAll();$('tool').innerHTML='<div class="row"><h2>'+title+'</h2>'+button('close','×','close')+'</div>'+html
 $('tool').showModal()
}
function updateSum(){
 if(!$('sum'))return
 let cost=V.total(V.visible),s=state.cost,v=cost+s[1]+s[2]
 $('sum').innerHTML=['Subtotal','Total','Remaining'].map((k,i)=>i===2&&!s[0]?'':'<div class="row '+(i===2&&s[0]<v?'danger':'')+'">'+t(k)+'<b>'+V.amount([cost,v,s[0]-v][i])+'</b></div>').join('')
}
function estimate(){
 let [kg,l,w,h,d,unit,first,add]=Array.from({length:8},(_,i)=>num('ship'+i))
 let volume=l*w*h/d,bill=Math.max(volume,kg),n=Math.max(1,Math.ceil(bill/unit))
 $('estimate').innerHTML=!d||!unit||!bill||!$('ship6').value||!$('ship7').value?t('Enter the rates for your shipping route.'):t('Volumetric weight')+' '+volume.toFixed(2)+' kg<br>'+t('Chargeable weight')+' '+(n*unit).toFixed(2)+' kg<br><b>'+t('Estimate')+' '+state.cur+' '+(first+(n-1)*add).toFixed(2)+'</b>'
}
function compare(){
 const a=V.pick(state.sel.length?state.sel:Object.keys(state.haul))
 if(a.length<2)return modal(t('Compare prices'),'<p>'+t('Select at least two products to compare.')+'</p>')
 let min=Math.min(...a.map(r=>r[2]))
 modal(t('Compare prices'),'<div class="scroll"><table><tr><th>'+t('Product')+'</th><th>'+t('Price')+'</th><th>Δ</th></tr>'+a.sort((a,b)=>a[2]-b[2]).map(r=>'<tr><td>'+link(V.detailUrl(r[0]),'<img src="'+esc(originImg+r[3])+'">'+esc(V.name(r[1])))+'</td><td>'+V.amount(r[2])+'</td><td>+'+V.amount(r[2]-min)+'</td></tr>').join('')+'</table></div><br>'+button('put',ic('plus')+t('My haul'),'btn primary'))
}
function exportFile(haul){
 const a=haul?V.pick(Object.keys(state.haul)):state.sel.length?V.pick(state.sel):V.visible
 if(!a.length)return toast(t('No products selected'))
 const round=n=>Math.round(n*100)/100
 let cells=[['ID',t('Product'),state.cur,t('Category'),t('Quantity'),t('Subtotal'),t('Link'),t('Image')],...a.map(r=>{let id=r[0],n=state.haul[id]||1,price=round(r[2]*setup.fx[state.cur]);return [String(id),V.name(r[1]),price,V.cat(r[4]),n,round(n*r[2]*setup.fx[state.cur]),location.origin+V.detailUrl(id),originImg+r[3]]})]
 let total=round(cells.slice(1).reduce((a,b)=>a+b[5],0))
 cells.push(['',t('Subtotal'),'','','',total])
 if(haul){for(let i of [1,2]){let v=round(state.cost[i]*setup.fx[state.cur]);cells.push(['',t(i===1?'International shipping':'Other fees'),'','','',v]);total+=v}cells.push(['',t('Total'),'','','',round(total)])}
 const b=URL.createObjectURL(book(cells)),aEl=document.createElement('a');aEl.download='OopBuy-'+state.cur+'.xlsx';aEl.href=b;document.body.append(aEl);aEl.click();aEl.remove();setTimeout(()=>URL.revokeObjectURL(b),30000)
}
function agents(){
 modal(t('Agent Comparison'),'<p>'+t('Use your own quotes in the selected currency.')+' · '+state.cur+'</p><div class="fields">'+entry('baseprice',t('Item cost'),+(V.total(V.pick(Object.keys(state.haul)))*setup.fx[state.cur]).toFixed(2))+'</div><div class="fields">'+[0,1].map(i=>'<div>'+entry('agent'+i,t('Agent'),i?'':'OopBuy','text')+entry('fee'+i,t('Service fee'),0)+entry('freight'+i,t('Shipping quote'),'')+'<div class="sum" id="result'+i+'">—</div></div>').join('')+'</div><p id="difference"></p>')
}
function agentSum(){let x=[0,1].map(i=>num('baseprice')+num('fee'+i)+num('freight'+i));x.forEach((n,i)=>$('result'+i).textContent=state.cur+' '+n.toFixed(2));$('difference').textContent=t('Price difference')+' · '+state.cur+' '+Math.abs(x[0]-x[1]).toFixed(2)}
function convertLink(s){
 try{
 let u=new URL(s.trim()),h=u.hostname,k,id
 if(!/^https?:$/.test(u.protocol))return
 if(/(^|\.)weidian\.com$/.test(h)){k='weidian';id=u.searchParams.get('itemID')||u.searchParams.get('itemId')}
 if(/(^|\.)(taobao|tmall)\.com$/.test(h)){k='taobao';id=u.searchParams.get('id')}
 if(/(^|\.)1688\.com$/.test(h)){k='1688';id=u.pathname.match(/offer\/(\d+)/)?.[1]}
 if(/(^|\.)oopbuy\.com$/.test(h)){let m=u.pathname.match(/^\/product\/(weidian|1688|taobao)\/(\d+)/);k=m?.[1];id=m?.[2]}
 if(k&&/^\d{5,20}$/.test(id))return agent+'/product/'+k+'/'+id+'?inviteCode=U68CWQBN5'
 }catch{}
}
function linkTool(track=false,s=''){
 modal(t(track?'Track a parcel':'Link Converter'),'<form id="linktool">'+entry('raw',t(track?'Tracking number':'Paste a product link'),s,'text','autocomplete="off" maxlength=1500')+'<br>'+button(track?'tracking':'convertNow',t(track?'Search':'Convert'),'btn primary')+'<div id="output"></div></form><br>'+(track?link(agent+'/user/shipment',t('Open shipment history')+' ↗','more'):'Weidian · Taobao · Tmall · 1688'))
 $('raw').focus();if(s)linkResult(track)
}
function linkResult(track){
 let value=$('raw').value.trim()
 let dest=track?(/^[a-zA-Z\d -]{5,50}$/.test(value)?'https://t.17track.net/en#nums='+encodeURIComponent(value):''):convertLink(value)
 $('output').innerHTML=!dest?'<p>'+t('Invalid link')+'</p>':'<div class="sum">'+link(dest,t(track?'Open tracking site':'Open on OopBuy')+' ↗')+'<p class="muted">'+esc(dest)+'</p>'+button('copy',ic('link')+t('Copy link'),'btn',dest)+'</div>'
}
const shortcuts=()=>'<div class="searchgrp">'+t('Shortcuts')+'</div><div class="options shortcuts">'+link(V.find(),ic('box')+t('Product Base'))+button('agents',ic('compare')+t('Agent Comparison'),'')+button('convert',ic('link')+t('Link Converter'),'')+'</div>'
function openSearch(value=''){
 closeAll();let d=$('search');d.innerHTML='<div class="searchbar">'+ic('search')+'<input id="query" maxlength="1000" autocomplete="off" placeholder="'+t('Search items, brands, categories...')+'" value="'+esc(value)+'">'+button('upload',ic('cam'),'')+button('close','Esc','')+'</div><div id="options"></div><div class="keys"><kbd>↑ ↓</kbd>'+t('Navigate')+'<kbd>↵</kbd>'+t('Open')+'<kbd>Esc</kbd>'+t('Close')+'<kbd class="right">Ctrl V</kbd>'+t('Paste image to search')+'</div>'
 d.showModal();options();$('query').focus()
}
function options(){
 let q=$('query').value.trim();active=-1
 let cats=[['shoe','Shoes',4],['tee','T-shirts',6],['tee','Hoodies',5],['tee','Jackets',7],['pants','Pants',8],['pants','Shorts'],['bag','Bags'],['watch','Watches']]
 let info='<div id="drop" class="drop"><div class="accent">'+ic('cam')+'</div><div><b>'+t('Search by image')+'</b><small>'+t('Paste an image (Ctrl+V) or drag it here')+'</small></div>'+button('upload',t('Choose image'),'')+'</div>'+button('paste','<span class="accent">'+ic('scan')+'</span>'+t('Got a link or tracking number? Click to paste it'),'paste')
 if(!q)info+='<div class="searchgrp">'+t('Popular')+'</div><div class="tags">'+topTerms.map(k=>button('keyword',k,'',k)).join('')+'</div><div class="searchgrp">'+t('Categories')+'</div><div class="options">'+cats.map(([icon,k,id])=>link(id?V.base+'category/'+slugs[id]:V.find(k==='Bags'?'bag':k==='Watches'?'watch':k),ic(icon)+t(k))).join('')+'</div>'
 else if(/^https?:/i.test(q)||/^[a-z0-9-]{10,50}$/i.test(q)&&/\d/.test(q))info=button('detect',ic('link')+t('Open')+' '+esc(q.slice(0,48)),'option',q)
 else{
 let found=setup.rows.filter(matcher(q,V.name,V.cat)).slice(0,5)
 info=link(V.find(q),ic('search')+t('Search')+' “'+esc(q.slice(0,50))+'”','option')+found.map(r=>link(V.detailUrl(r[0]),'<img referrerpolicy="no-referrer" src="'+esc(originImg+r[3])+'"><span>'+esc(V.name(r[1]))+'</span><b>'+V.amount(r[2])+'</b>','option')).join('')
 }
 $('options').innerHTML=info+shortcuts()
}
function detect(s){s=s.trim();if(!s)return
 let m=setup.rows.find(r=>String(r[0])===s||r[7]===s)
 if(m)return go(V.detailUrl(m[0]))
 if(/^\d{10}$/.test(s))return linkTool(false,'https://weidian.com/item.html?itemID='+s)
 if(/^https?:\/\//i.test(s)){let u;try{u=new URL(s)}catch{}if(u?.origin===location.origin&&/^\/[a-z]{2}\/product\/\d+$/.test(u.pathname))return go(u.pathname);return linkTool(false,s)}
 if(/^[a-z0-9-]{10,50}$/i.test(s)&&/\d/.test(s))return linkTool(true,s)
 go(V.find(s))
}
async function photoFind(f){
 if(!f||!f.type.startsWith('image/'))return
 let src=URL.createObjectURL(f);if(!$('search').open)openSearch()
 $('options').innerHTML='<div class="drop"><img style="width:80px" src="'+src+'">'+t('Search by image')+' …</div>'
 try{const sig=await signature(src)
 if(!fingerprints){
  for(let url of ['/photos-v5.json','/fingerprints.json']){
   try{let r=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(15000)});if(!r.ok)continue
   let a=await r.json();if(Array.isArray(a[0])&&typeof a[1]==='string'){fingerprints=a;break}}catch{}
  }
  if(!fingerprints)throw Error('network')
 }
 let ids=photoMatches(sig)
 if($('search').open)go(V.base+'similar?ids='+ids.join(','))
 }catch(e){$('options').innerHTML='<p style="color:white">'+t(e.message==='network'?'Retry':'Select a valid image')+'</p>'+button('upload',t('Choose image'),'paste')}
 finally{URL.revokeObjectURL(src);$('upload').value=''}
}
function toggle(a,i){if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i)}
async function action(a,v,b){
 let id=+v
 switch(a){
 case 'menu':modal('OopBuy XLS','<div class="flex">'+V.nav+link(V.base+'categories',t('Categories'))+link(V.base+'saved',t('Saved'))+link(reg,t('Sign up')+' ↗')+'</div><br>'+V.tools()+'<br>'+button('search',ic('search')+t('Search')));return
 case 'verifyQC':{
 const id=+$('qcId').value
 if(!V.items.has(id)){$('qcResult').textContent=t('No matches found');return}
 $('qcResult').textContent='…'
 await loadDetails(id,true)
 if(!$('qcResult'))return
 if(state.qc[id]){draw();return}
 $('qcResult').innerHTML=(state.failed[id]?t('Source unavailable'):t('Only seller photos are available for this item.'))+' '+link(V.detailUrl(id),t('View details'),'more');return}
 case 'close':closeAll();return
 case 'search':openSearch();return
 case 'camera':openSearch();$('upload').click();return
 case 'upload':$('upload').click();return
 case 'keyword':go(V.find(v));return
 case 'detect':detect(v);return
 case 'paste':try{let s=(await navigator.clipboard.readText()).trim();if(s){$('query').value=s;options();$('query').focus();return}}catch{}$('query').placeholder=t('Paste here');$('query').focus();return
 case 'convert':linkTool();return
 case 'track':linkTool(true);return
 case 'convertNow':linkResult(false);return
 case 'tracking':linkResult(true);return
 case 'agents':agents();return
 case 'compare':compare();return
 case 'copy':try{await navigator.clipboard.writeText(v);b.textContent=t('Copied')}catch{window.prompt(t('Copy link'),v)}return
 case 'grid':case 'table':state.table=a==='table';save('table',state.table);break
 case 'photo':$('mainpic').src=v;return
 case 'retry':loadDetails(+location.pathname.split('/')[3],true);return
 case 'export':case 'exportHaul':exportFile(a==='exportHaul');return
 case 'select':toggle(state.sel,id);break
 case 'clear':state.sel=[];break
 case 'all':{let all=V.visible.map(r=>r[0]);state.sel=all.every(i=>state.sel.includes(i))?state.sel.filter(i=>!all.includes(i)):[...new Set([...state.sel,...all])];break}
 case 'put':for(let i of state.sel)state.haul[i]||=1;save('haul',state.haul);state.sel=[];go(V.base+'haul');return
 case 'add':if(state.haul[id])delete state.haul[id];else state.haul[id]=1;save('haul',state.haul);break
 case 'fav':toggle(state.saved,id);save('saved',state.saved);break
 case 'qc':{let x=new URL(location);if(x.searchParams.has('qc'))x.searchParams.delete('qc');else x.searchParams.set('qc','1');x.searchParams.delete('page');go(x);return}
 }
 draw()
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-act]'),a=e.target.closest('a')
 if(b){e.preventDefault();action(b.dataset.act,b.dataset.v,b);return}
 if(a&&a.origin===location.origin&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();go(a.href)}
 if(e.target.tagName==='DIALOG'){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeAll()}
})
function filters(){
 let u=new URL(location);u.searchParams.delete('page')
 for(let k of ['min','max','sort']){
 let value=$(k).value;if(value)u.searchParams.set(k,k==='sort'?value:num(k)/setup.fx[state.cur]);else u.searchParams.delete(k)
 }
 go(u)
}
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='filters')filters()
 if(e.target.id==='pages'){let u=new URL(location);u.searchParams.set('page',$('page').value);go(u)}
 if(e.target.id==='linktool')linkResult(!!$('tool').querySelector('[data-act=tracking]'))
})
document.addEventListener('change',e=>{
 let {id,value,dataset}=e.target
 if(id==='lang')location.assign('/'+value+'/'+location.pathname.split('/').slice(2).join('/')+location.search)
 if(id==='cur'){state.cur=value;save('cur',value);draw()}
 if(id==='cat')go(value?V.base+'category/'+value:V.find())
 if(id==='sort')filters()
 if(id==='upload')photoFind(e.target.files[0])
 if(dataset.qty){state.haul[dataset.qty]=Math.max(1,Math.min(999,parseInt(value)||1));save('haul',state.haul);draw()}
})
document.addEventListener('input',e=>{
 let {id}=e.target
 if(id==='query')options()
 if(id.startsWith('ship'))estimate()
 if(id.startsWith('cost')){state.cost[+id[4]]=num(id)/setup.fx[state.cur];save('cost',state.cost);updateSum()}
 if($('baseprice'))agentSum()
})
document.addEventListener('keydown',e=>{
 if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))){e.preventDefault();openSearch();return}
 if(!$('search').open)return
 let list=[...$('options').querySelectorAll('button,a')]
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();list[active]?.classList.remove('focus');active=(active+(e.key==='ArrowDown'?1:-1)+list.length)%list.length;list[active].classList.add('focus');list[active].scrollIntoView({block:'nearest'})}
 if(e.key==='Enter'&&e.target.id==='query'){e.preventDefault();if(active>=0)list[active].click();else detect($('query').value)}
})
document.addEventListener('paste',e=>{let f=e.clipboardData?.files[0];if(f?.type.startsWith('image/')){e.preventDefault();photoFind(f)}})
document.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();if(!$('search').open)openSearch();$('drop')?.classList.add('drag')}})
document.addEventListener('drop',e=>{e.preventDefault();$('drop')?.classList.remove('drag');photoFind(e.dataTransfer.files[0])})
function missing(img){if(img.tagName==='IMG'&&img.src.startsWith(originImg+'/uploads/'))img.src=img.src.replace(originImg,'https://www.cnfanshp.com')}
document.addEventListener('error',e=>missing(e.target),true)
const refreshed=new Set()
draw()
fetch('/rates',{credentials:'omit'}).then(r=>r.json()).then(r=>{if(r.USD&&r.CNY===1)setup.fx=r}).catch(()=>{})
function refresh(n){
 if(refreshed.has(n))return
 refreshed.add(n)
 fetch('/feed/'+n,{credentials:'omit'}).then(r=>r.json()).then(rows=>{
 if(!Array.isArray(rows)||!rows.length)return
 const map=new Map(rows.map(r=>[r[0],r]))
 for(let r of setup.rows){let x=map.get(r[0]);if(x){r[2]=x[2];r[3]=x[3];r[5]=x[5];map.delete(r[0])}}
 if(map.size&&n===1){setup.rows.unshift(...map.values());if(!V.route)draw()}
}).catch(()=>{})

}
refresh(1)
