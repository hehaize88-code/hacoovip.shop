const glyphs=[
'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
'M3 4h18v16H3z M3 9h18M3 14h18M9 9v11',
'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
'M4 3h16v18H4z M8 7h8M8 11h8M8 15h5',
'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5M12 17h.01',
'M4 12h16m-7-7 7 7-7 7',
'M5 19 19 5M5 5h14v14',
'M3 4h7v16H3z M14 4h7v16h-7z',
'M3 4h3v16H3z M10.5 4h3v16h-3z M18 4h3v16h-3z'
]
function glyph(i){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+glyphs[i]+'"/></svg>'}
function mast({route,base,guide,t,search,langNav,currency,lang}){
 const nav=['home','spreadsheet','categories','image-search','articles','faq'].map((key,i)=>'<a '+(route===key||route==='product'&&i===1?'aria-current="page" ':'')+'href="'+base+(i?key+'/':'')+'">'+glyph(i)+[t.home,t.sheet,t.categories,t.imgSearch,guide,t.faq][i]+'</a>').join('')
 const brand='<a class="brand" href="'+base+'"><img src="https://oopbuy.com/static/png/qZLRHVBH.logo.1798184383453.png" alt="OopBuy"></a>'
 return '<header class="rail">'+brand+'<nav>'+nav+'</nav><a class="join" href="'+register+'">'+escape(t.register)+glyph(7)+'</a></header><div class="utility">'+brand+search+'<div class="actions">'+langNav+currency+'<a class="join" href="'+register+'">'+escape(t.register)+glyph(7)+'</a></div></div>'
}
function edition({items,t,lang,link,name,image,idlink,cards,chips}){
 const order=[1,3,5,9,0,2,4,6,7,8,10,11,12,13,14,15,16,17,18,19]
 const featured=order.map(i=>items[i]).filter(p=>p?.image).slice(0,6)
 const prints=featured.map((p,i)=>'<a class="print" data-pos="'+i+'" href="'+idlink(p.id)+'">'+image(p.image,name(p),i>1)+'<span>'+escape(name(p))+'</span>'+priceTag(p.price,lang)+'</a>').join('')
 const num=n=>String(n).padStart(2,'0')
 const heading=lang==='en'?'OopBuy <i>Spreadsheet</i>':escape(t.hero).replace(/OopBuy/i,'<i>OopBuy</i>')
 const control=featured.length>1?'<div class="turn"><button aria-label="'+escape(t.prev)+'">'+glyph(6)+'</button><output aria-live="polite">01 / '+num(featured.length)+'</output><button aria-label="'+escape(t.next)+'">'+glyph(6)+'</button></div>':''
 const cover='<section class="cover"><div class="headline"><div class="kicker"><span>✳</span> '+(lang==='en'?'THE OOPBUY EDIT':escape(t.latest))+' </div><h1>'+heading+'</h1><a class="browse" href="'+link()+'">'+escape(t.browse)+glyph(7)+'</a></div><div class="spread">'+prints+'<b aria-hidden="true">✳</b></div>'+control+'</section>'
 const tools='<div class="layout"><button aria-label="'+escape(t.sheet)+' ▮ ▮" aria-pressed="false">'+glyph(8)+'</button><button aria-label="'+escape(t.sheet)+' ▮ ▮ ▮" aria-pressed="true">'+glyph(9)+'</button></div>'
 const list=[...items.filter(p=>!featured.slice(0,2).includes(p)),...featured.slice(0,2)].slice(0,12)
 return cover+'<section class="shelf"><div class="shelfTitle"><h2>'+escape(t.latest)+'</h2>'+tools+'</div>'+chips+cards(list)+'<a class="more" href="'+link()+'">'+escape(t.all)+glyph(6)+'</a></section>'
}
function bindEdition(){
 const frames=Array.from(document.querySelectorAll('.print'))
 let position=0
 document.querySelectorAll('.turn button').forEach((b,i)=>b.onclick=()=>{
   position=(position+(i?1:-1)+frames.length)%frames.length
   frames.forEach((el,j)=>el.dataset.pos=(j-position+frames.length)%frames.length)
   document.querySelector('.turn output').textContent=String(position+1).padStart(2,'0')+' / '+String(frames.length).padStart(2,'0')
 })
 const views=document.querySelectorAll('.layout button')
 views.forEach((b,i)=>b.onclick=()=>{
   document.querySelector('.shelf').classList.toggle('wide',!i)
   views.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
 })
 const active=document.querySelector('.rail nav [aria-current]')
 if(active&&window.innerWidth<981)active.parentNode.scrollLeft=active.offsetLeft-20
}
