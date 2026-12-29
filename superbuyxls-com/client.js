const {base,t,route,pid,results,lang}=state,$=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s)),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const buy=id=>'https://www.superbuy.com/en/page/buy/?url='+encodeURIComponent('https://weidian.com/item.html?itemID='+id)
function convert(raw){
 if(/^\d{8,13}$/.test(raw))return buy(raw)
 try{
 let u=new URL(raw)
 if(/(^|\.)superbuy\.com$/i.test(u.hostname))u=new URL(u.searchParams.get('url'))
 if(!/^https?:$/.test(u.protocol))return ''
 const h=u.hostname,params=u.searchParams
 const id=params.get('itemID')||params.get('itemId')||params.get('id')||u.pathname.match(/\/offer\/(\d+)\.html/)?.[1]
 if(!/^\d{5,16}$/.test(id))return ''
 if(/(^|\.)weidian\.com$/.test(h))return buy(id)
 const url=/(^|\.)taobao\.com$/.test(h)?'https://item.taobao.com/item.htm?id='+id:/(^|\.)tmall\.com$/.test(h)?'https://detail.tmall.com/item.htm?id='+id:/(^|\.)1688\.com$/.test(h)?'https://detail.1688.com/offer/'+id+'.html':''
 return url?'https://www.superbuy.com/en/page/buy/?url='+encodeURIComponent(url):''
 }catch{return ''}
}
let curr=$('currency').value
$('currency').addEventListener('change',()=>{curr=$('currency').value;filter();total()})
const rate=()=>hipoRates[curr]/hipoRates.CNY,money=p=>new Intl.NumberFormat(lang,{style:'currency',currency:curr}).format(+p*rate())
const photoURL=r=>'<img src="'+esc(r.image)+'" width="42" height="42" alt="" referrerpolicy="no-referrer">'
const retrieve=({sig})=>fetch('/visual-api/search?sig='+sig+'&lang='+lang).then(r=>{if(!r.ok)throw Error();return r.json()})
function notify(s){$('toast').textContent=s;$('toast').hidden=false;setTimeout(()=>$('toast').hidden=true,2000)}
const get=k=>{try{return JSON.parse(localStorage.getItem('hipo-'+k)||'[]').filter(v=>/^\d{1,8}$/.test(v))}catch{return []}}
const put=(k,v)=>{try{localStorage.setItem('hipo-'+k,JSON.stringify(v))}catch{}}
let saved=get('saved'),historyIds=get('recent')
if(pid)put('recent',[pid,...historyIds.filter(x=>x!==pid)].slice(0,15))
function hearts(){
 document.querySelector('.saved sup').textContent=saved.length||''
 for(const btn of all('[data-save]')){const active=saved.includes(btn.dataset.save);btn.setAttribute('aria-pressed',active);btn.title=active?t.remove:t.save}
}
function filter(){
 if(!$('min'))return
 let n=0
 for(const c of all('.products .item')){const p=+c.dataset.price*rate();c.hidden=p<+$('min').value||($('max').value!==''&&p>+$('max').value);if(!c.hidden)n++}
 $('none').hidden=n>0
}
if($('order')){
 $('order').onchange=()=>{const u=new URL(location.href);u.searchParams.set('sort',$('order').value);u.searchParams.delete('page');location.assign(u)}
 $('min').oninput=$('max').oninput=filter
 $('layout').onclick=()=>{$('layout').textContent=document.querySelector('.products').classList.toggle('dense')?t.grid:t.table}
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-save]');if(!btn)return
 const id=btn.dataset.save
 if(saved.includes(id)){saved=saved.filter(x=>x!==id);notify(t.remove)}else{saved.unshift(id);notify(t.saved)}
 put('saved',saved);hearts()
 if(route==='saved')personal()
})
const pool=new Map()
function info(id){
 if(!pool.has(id))pool.set(id,fetch(base+'info/'+id+'/').then(r=>r.ok?r.json():null).catch(()=>null))
 return pool.get(id)
}
const refresh=()=>window.dispatchEvent(new Event('currency-refresh'))
const mini=(r,save=true)=>'<article class="item" data-id="'+r.id+'"><a class="photo" href="'+base+'product/'+r.id+'/">'+photoURL(r)+'</a><div class="caption"><a href="'+base+'product/'+r.id+'/">'+esc(r.name)+'</a><b data-cny="'+esc(r.price)+'"></b></div>'+(save?'<button class="heart" data-save="'+r.id+'">♡</button>':'')+'</article>'
let savedData=[]
function total(){if($('sum'))$('sum').textContent=t.subtotal+' · '+money(savedData.filter(Boolean).reduce((s,p)=>s+Number(p.price||0),0))}
async function personal(){
 for(const [id,ids] of [['savedRows',saved],['historyRows',historyIds]]){
 const box=$(id);box.textContent=ids.length?'…':t.zero
 const data=[]
 for(let j=0;j<ids.length;j+=5)data.push(...await Promise.all(ids.slice(j,j+5).map(info)))
 if(ids.length)box.innerHTML='<div class="cards">'+data.map((r,i)=>r?mini(r):'<a href="'+base+'product/'+ids[i]+'/">#'+ids[i]+' · '+t.retry+'</a>').join('')+'</div>'
 if(id==='savedRows'){savedData=data;total()}
 hearts();refresh()
 }
}
if(route==='saved'){
 personal()
 $('csv').onclick=()=>{
 if(!savedData.length)return notify(t.zero)
 const rows=[['ID','Name','CNY',curr,'Superbuy','Page'],...savedData.map((r,i)=>[saved[i],r?.name||'',r?.price||'',r?money(r.price):'',r?.buy||'',location.origin+base+'product/'+saved[i]+'/'])]
 const data=rows.map(row=>row.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+data],{type:'text/csv'}));a.download='Superbuy.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
}
if($('converter')){
 $('converter').onsubmit=e=>{e.preventDefault();const f=e.target,s=f.elements.source.value.trim(),out=f.querySelector('output');const dest=convert(s)
 if(!dest)return out.textContent=t.invalid
 out.innerHTML='<a href="'+esc(dest)+'" target="_blank" rel="noopener">'+esc(t.buy)+'</a>'

 }
 $('compare').onclick=()=>{$('search').click();$('compareAgents').click()}
 $('freight').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),out=e.target.querySelector('output')
 if(+v.divisor<=0||+v.increment<=0||+v.kg<=0||([v.L,v.W,v.H].some(Number)&&!([v.L,v.W,v.H].every(Number))))return out.textContent=lang==='zh-CN'?'请检查重量、尺寸和计费参数':'Check weight, dimensions and billing units.'
 const kg=Math.ceil(Math.max(+v.kg,v.L*v.W*v.H/v.divisor)/v.increment)*v.increment;out.textContent=kg.toFixed(2)+' kg · '+curr+' '+(kg*v.rate+Number(v.fee)).toFixed(2)}
}
async function enrich(c){
 const p=await info(c.dataset.id);if(!p)return
 const label=c.querySelector('.itemname')
 if(label&&p.name.length>=label.textContent.length)label.textContent=p.name
 const qc=c.querySelector('.check')
 if(qc)qc.textContent='QC · '+p.qc.length
 if(p.buy&&c.querySelector('.shop'))Object.assign(c.querySelector('.shop'),{href:p.buy,target:'_blank',rel:'nofollow noopener'})
 if(p.qc.length&&$('qcFeed')&&$('qcFeed').children.length<5){
 $('noQC').hidden=true;$('qcFeed').insertAdjacentHTML('beforeend','<a href="'+base+'product/'+p.id+'/#qc"><div class="photo">'+photoURL({...p,image:p.qc[0]})+'</div>'+esc(p.name)+' · QC '+p.qc.length+'</a>')}
 if(route==='qc'&&p.qc.length)c.querySelector('.photo img').src=p.qc[0]
}
const queue=[];let workers=0
function drain(){while(workers<3&&queue.length){workers++;enrich(queue.shift()).finally(()=>{workers--;drain()})}}
const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){io.unobserve(e.target);queue.push(e.target)}drain()},{rootMargin:'250px'})
function observe(root){root.querySelectorAll('.products .item').forEach(x=>io.observe(x));hearts();refresh()}
observe(document)
const lazy=new IntersectionObserver(entries=>entries.forEach(async e=>{
 if(!e.isIntersecting)return
 const box=e.target;lazy.unobserve(box);box.innerHTML='<div class="cards waiting">'+('<div class="photo"></div>'.repeat(5))+'</div>'
 try{
 if(box.id==='looks'){
 const groups=await Promise.all(['t-shirts','pants-shorts','shoes'].map(c=>fetch(base+'feed/?cat='+c).then(r=>r.json())))
 box.innerHTML=[0,1,2].map(i=>{const look=groups.map(g=>g[i]).filter(Boolean);return '<div class="look">'+look.map(p=>mini(p)).join('')+'<strong>'+t.subtotal+' <b data-cny="'+look.reduce((a,p)=>a+(+p.price||0),0)+'"></b></strong></div>'}).join('')
 }else{
 const items=await fetch(base+'feed/?sort='+box.dataset.feed).then(r=>r.json())
 if(!items.rows.length)throw Error()
 box.innerHTML=items.html;results.push(...items.rows)
 }
 observe(box)
 }catch{box.innerHTML='<button class="soft">'+esc(t.retry)+' ↻</button>';box.firstChild.onclick=()=>lazy.observe(box)}
}),{rootMargin:'450px'})
all('[data-feed],#looks').forEach(x=>lazy.observe(x))
  const hex=v=>(v&255).toString(16).padStart(2,'0')
  const bits=values=>{
    let s=''
    for(let i=0;i<values.length;i+=8){let byte=0;for(let j=0;j<8;j++)byte=byte*2+Number(values[i+j]);s+=hex(byte)}
    return s
  }
  async function signature(src){
    const image=new Image();image.src=src;await image.decode()
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
    function pixels(w,h) {
      canvas.width=w;canvas.height=h;ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)
      ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,w,h)
      return ctx.getImageData(0,0,w,h).data
    }
    const gray=data=>Array.from({length:data.length/4},(_,i)=>Math.round(.299*data[4*i]+.587*data[4*i+1]+.114*data[4*i+2]))
    const lum=gray(pixels(32,32)),dct=[],cos=Array.from({length:8},(_,k)=>Array.from({length:32},(_,n)=>Math.cos(Math.PI*(2*n+1)*k/64)))
    for(let y=0;y<8;y++)for(let x=0;x<8;x++){
      let sum=0
      for(let i=0;i<32;i++)for(let j=0;j<32;j++)sum+=lum[i*32+j]*cos[y][i]*cos[x][j]
      dct.push(sum)
    }
    const median=dct.slice(1).sort((a,b)=>a-b)[31],gradient=gray(pixels(9,8)),diff=[]
    for(let y=0;y<8;y++)for(let x=0;x<8;x++)diff.push(gradient[y*9+x+1]>gradient[y*9+x])
    const color=pixels(4,4),channels=[]
    for(let y=0;y<4;y+=2)for(let x=0;x<4;x+=2)for(let k=0;k<3;k++){
      let sum=0
      for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++)sum+=color[((y+dy)*4+x+dx)*4+k]
      channels.push(hex(Math.round(sum/4)))
    }
    return bits(dct.map(v=>v>median))+bits(diff)+channels.join('')+hex(Math.max(-127,Math.min(127,Math.round(Math.log(image.naturalWidth/image.naturalHeight)*32))))
  }
