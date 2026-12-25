const savedLabels="Saved|Gemerkt|Guardados|Favoris|Salvati|Zapisane|Salvos|收藏|Opgeslagen|Salvate|Sparade|Gemte|Tallennetut|Αποθηκευμένα|Uložené|Mentett|Запазени|Uložené|Spremljeno|お気に入り|저장됨|Đã lưu|รายการโปรด|Tersimpan".split('|')
const sketch=(path,w=20)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
const motif=[
 [/^all/i,'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
 [/shoe/i,'M3 7l5 3 2-4 5 6 5 2q2 1 1 5H3zM3 16h18M11 11l2-2M14 13l2-2'],
 [/sweat|hood/i,'M8 7Q7 2 12 2T16 7L21 10v10h-4V11v11H7V11v9H3V10zM8 7l4 3 4-3M9 19l1-3h4l1 3'],
 [/jacket/i,'M9 3h6l1 3 5 3v11h-4V10v12H7V10v10H3V9l5-3zM8 6l4 4 4-4M12 10v12'],
 [/pant|short/i,'M6 3h12l2 18h-6l-2-11-2 11H4zM6 6h12M12 6v3'],
 [/head|cap/i,'M3 14a8 8 0 1 1 16 0zm0 0 8 4q6 2 11-1l-3-3M11 6q-3 3-3 8'],
 [/access/i,'M8 8l1-6h6l1 6M8 16l1 6h6l1-6M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 9v3l2 1'],
 [/elect/i,'M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z'],
 [/shirt|jersey/i,'M8 3a4 4 0 0 0 8 0l6 4-3 5-2-1v10H7V11l-2 1-3-5z'],
 [/.*/,'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10']
]
const categoryIcon=x=>sketch(motif.find(([r])=>r.test(x))[1])
const bookmark=sketch('M6 3h12v18l-6-4-6 4z',19)
function gallery({items,categoryLabels,d,lang,t,name,image,link,idlink,search}){
 const saved=savedLabels[Object.keys(languages).indexOf(lang)]
 const side=d.categories.filter(c=>!['all','allproducts'].includes(c.id)).map(c=>'<a href="'+link({cat:c.id})+'">'+categoryIcon(c.name)+escape(categoryLabels.get(c.name))+'</a>').join('')
 const posters=[],available=items.filter(p=>p.image)
 for(const re of [/shoe/i,/sweat|hood|jacket/i]){
  const pick=available.find(x=>re.test(x.name)&&!posters.includes(x))||available.find(x=>!posters.includes(x))
  if(pick)posters.push(pick)
 }
 const note=(p,i)=>'<a class="print print'+i+'" href="'+idlink(p.id)+'">'+image(p.image,name(p),false)+'<span>'+escape(name(p))+' <b>↗</b></span></a>'
 const compact=lang==='en'?search.replace(escape(t.placeholder),'Search products…'):search;const heading=lang==='en'?'LitBuy <em>Spreadsheet</em>':escape(t.hero).replace('LitBuy','<em>LitBuy</em>')
 const lines='<svg class="orbits" viewBox="0 0 1600 380" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#ffe06c" stroke-width="1" opacity=".52"><ellipse cx="175" cy="170" rx="360" ry="115" transform="rotate(-27 175 170)"/><ellipse cx="1440" cy="195" rx="370" ry="126" transform="rotate(-29 1440 195)"/></g></svg>'
 const galleryItems=items.filter(p=>!posters.includes(p)).slice(0,12)
 const tile=p=>'<div class="tile" data-entry="'+p.id+'"><a href="'+idlink(p.id)+'"><div class="photo">'+image(p.image,name(p),false)+'</div><div class="caption"><h3>'+escape(name(p))+'</h3>'+priceTag(p.price,lang)+'</div></a><button class="pin" type="button" aria-pressed="false" aria-label="'+escape(saved+' · '+name(p))+'" title="'+saved+'">'+bookmark+'</button></div>'
 return '<section class="cover">'+lines+'<div class="stage">'+posters.map(note).join('')+'<div class="center"><h1>'+heading+'</h1><p>'+escape(t.intro)+'</p>'+compact+'<a class="see" href="'+link()+'">'+escape(t.browse)+' ↗</a></div></div></section><section class="collection"><aside><h2>'+t.categories+'</h2><div class="rail"><a class="selected" href="'+link()+'">'+categoryIcon("All")+t.all+'</a>'+side+'</div></aside><div class="feed"><div class="controls"><h2>'+t.latest+'</h2><button id="kept" aria-pressed="false">'+bookmark+' '+saved+' <span>0</span></button><a href="'+link()+'">'+t.all+' ↗</a></div><div class="tiles">'+galleryItems.map(tile).join('')+'</div><a class="open-sheet" href="'+link()+'">'+t.browse+' →</a></div></section><script>('+pins.toString()+')()</script>'
}
function pins(){
 const key='litbuy.pinned',show=document.getElementById('kept'),tiles=[...document.querySelectorAll('.tile')]
 let ids=new Set(),filtered=false
 try{ids=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
 function refresh(){
  let total=0
  for(const tile of tiles){
   const on=ids.has(tile.dataset.entry)
   if(on)total++
   tile.querySelector('.pin').setAttribute('aria-pressed',on)
  }
  if(!total)filtered=false
  show.querySelector('span').textContent=total
  show.disabled=total===0
  show.setAttribute('aria-pressed',filtered)
  for(const tile of tiles)tile.hidden=filtered&&!ids.has(tile.dataset.entry)
 }
 for(const tile of tiles)tile.querySelector('.pin').onclick=()=>{
  const id=tile.dataset.entry
  if(ids.has(id))ids.delete(id);else ids.add(id)
  try{localStorage.setItem(key,JSON.stringify([...ids]))}catch{}
  refresh()
 }
 show.onclick=()=>{filtered=!filtered;refresh()}
 refresh()
}
