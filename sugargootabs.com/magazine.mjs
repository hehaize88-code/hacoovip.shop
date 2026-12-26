function cover(items,t,name,priceTag,lang,escape,image,idlink,link){
 const photos=items.filter(p=>p.image)
 const picks=[3,6,2,0,8].map(n=>photos[n]).filter(Boolean)
 if(!picks.length)return ''
 const frames=picks.map((p,i)=>'<a class="frame" href="'+idlink(p.id)+'" '+(i?'hidden':'')+'>'+image(p.image,name(p),!!i)+'<span class="cap"><strong>'+escape(name(p))+'</strong>'+priceTag(p.price,lang)+'<b>↗</b></span></a>').join('')
 const prev='<button type="button" aria-label="'+escape(t.prev)+'" data-shift="-1">←</button>'
 const next='<button type="button" aria-label="'+escape(t.next)+'" data-shift="1">→</button>'
 return '<section class="cover"><div class="mast"><div class="edition"><i></i> '+escape(t.latest)+'</div><h1>Sugargoo<br><em>'+escape(t.sheet)+'</em></h1><a class="toSheet" href="'+link()+'">'+escape(t.browse)+' <b>↗</b></a><div class="dial">'+prev+'<output>01</output><span></span>0'+picks.length+next+'</div></div><div class="stage" aria-live="polite">'+frames+'</div><div class="proofs">'+picks.map((p,i)=>'<button type="button" aria-pressed="'+(!i)+'" data-index="'+i+'">'+image(p.image,name(p),false)+'</button>').join('')+'</div></section><script>('+switchCoverSource+')()</script>'
}
function navigation(base,route,t,editorial){
 const icons=['M3 10 12 3l9 7v11h-6v-7H9v7H3Z','M3 4h18v16H3ZM3 10h18M3 15h18M10 4v16','M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z','M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M4 3h16v18H4ZM8 8h8M8 12h8M8 16h5','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 3q-1 0-1 2M12 17v.1']
 return '<nav>'+['home','spreadsheet','categories','image-search','articles','faq'].map((v,i)=>'<a '+(route===v?'aria-current="page"':'')+' href="'+base+(i?v+'/':'')+'"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.65" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'+[t.home,t.sheet,t.categories,t.imgSearch,editorial.label,t.faq][i]+'</a>').join('')+'</nav>'
}
