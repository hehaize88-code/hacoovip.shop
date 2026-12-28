
;(()=>{
 const currency=$('currency')
 currency.value=curr
 currency.onchange=()=>{localStorage.litCurrency=curr=currency.value;format()}
 fetch('/rates').then(r=>r.json()).then(v=>{if(v.rates?.[curr]){rates=v.rates;format();$('fx').title=v.date}}).catch(()=>{})
 const slides=all('.slide')
 if(slides.length){
 let i=0, timer
 function change(delta){
 slides[i].hidden=true;i=(i+delta+slides.length)%slides.length;slides[i].hidden=false
 $('slideNo').textContent=String(i+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')
 }
 const play=()=>{clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>change(1),7000)}
 $('prev').onclick=()=>{clearInterval(timer);change(-1)}
 $('next').onclick=()=>{clearInterval(timer);change(1)}
 const deck=document.querySelector('.showcase')
 deck.onmouseenter=deck.onfocusin=()=>clearInterval(timer);deck.onmouseleave=play
 let start;deck.ontouchstart=e=>start=e.touches[0].clientX;deck.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)change(dx<0?1:-1)}
 play()
 }
 if($('qcForm')){
 $('qcForm').onsubmit=e=>{e.preventDefault();location.href=base+'product/'+e.target.querySelector('input').value+'/#qc'}
 fetch(base+'qc-feed/').then(r=>r.json()).then(items=>{$('qcResults').innerHTML=items.length?items.map(x=>`<a href="${base}product/${x.id}/#qc"><img style="width:100%" src="${esc(x.image)}" alt="QC">#${x.id}</a>`).join(''):'<p>'+esc(t.noQc)+'</p>'}).catch(()=>{$('qcResults').textContent=t.error})
 }
 const at=$('mainPic')
 if(at)at.onclick=()=>pop('<img style="max-width:100%" src="'+esc(at.querySelector('img').src)+'">')
 document.querySelectorAll('[data-thumb]').forEach(b=>b.addEventListener('click',()=>{all('[data-thumb]').forEach(k=>k.classList.toggle('chosen',k===b))}))
})()

