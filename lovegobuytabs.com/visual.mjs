import {imageMeta,imageNames,pendingSellers,imageReferences,imageSignatures} from './visual-data.mjs'
import {pageNames,localName,languages} from './i18n.mjs'
import {read,parseCards,defaultList,detail,sellerData} from './source.mjs'

let signatures, urlPositions, covered
function sourceCoverage(){return covered??=new Set(imageReferences.filter(x=>x[0].startsWith("/uploads/")).flatMap(x=>x.slice(1)))}
const sourceUrl=path=>path.startsWith('/')?'https://www.cnfanshp.com'+path:path
const bitCounts=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length)
const stride=29

// A resized seller duplicate can differ by less than half a distance point from the source photo.
function compareMatches(left,right){
  if(left.distance===0 || right.distance===0)return left.distance-right.distance
  const gap=Math.floor(left.distance*2)-Math.floor(right.distance*2)
  if(gap)return gap
  const firstOrigin=left.image.startsWith('https://www.cnfanshp.com/')
  const secondOrigin=right.image.startsWith('https://www.cnfanshp.com/')
  return Number(secondOrigin)-Number(firstOrigin)||left.distance-right.distance||left.id-right.id
}
function matchesForSignature(descriptor) {
  if(!signatures) signatures=Uint8Array.from(atob(imageSignatures),value=>value.charCodeAt(0))
  const results=new Map()
  for(let i=0,offset=0;i<imageReferences.length;i++,offset+=stride) {
    let ph=0,dh=0
    for(let k=0;k<8;k++) {
      ph+=bitCounts[descriptor[k]^signatures[offset+k]]
      dh+=bitCounts[descriptor[k+8]^signatures[offset+8+k]]
    }
    const hashDistance=.65*ph+.35*dh
    if(hashDistance>28)continue
    let rgb=0
    for(let k=16;k<28;k++)rgb+=Math.abs(descriptor[k]-signatures[offset+k])
    const aspect=signatures[offset+28]
    const distance=hashDistance+rgb*20/(12*255)+Math.min(5,3*Math.abs(descriptor[28]-(aspect>127?aspect-256:aspect))/32)
    if(distance>28)continue
    const ref=imageReferences[i]
    for(let k=1;k<ref.length;k++){
      const previous=results.get(ref[k])
      const candidate={id:ref[k],image:sourceUrl(ref[0]),distance}
      if(!previous||compareMatches(candidate,previous)<0)results.set(ref[k],candidate)
    }
  }
  return [...results.values()].sort(compareMatches).slice(0,20)
}

function matchesForUrl(value) {
  let u
  try{u=new URL(value)}catch{return []}
  if(!['http:','https:'].includes(u.protocol))return []
  const source=u.pathname.startsWith('/uploads/')?u.pathname:['cnfanshp.com','www.cnfanshp.com'].includes(u.hostname)?u.pathname:'https://'+u.hostname+u.pathname
  if(!urlPositions){
    urlPositions=new Map()
    for(const row of imageReferences)urlPositions.set(row[0].split('?')[0],row)
  }
  const row=urlPositions.get(source)
  return row?row.slice(1).map(id=>({id,image:sourceUrl(row[0])})):[]
}

export async function visualApi(request) {
  const u=new URL(request.url)
  if(request.method!=='GET')return new Response(null,{status:405})
  if(u.pathname==='/visual-api/coverage')return Response.json(imageMeta)
  if(u.pathname==='/visual-api/pending'){
    const represented=new Set(Object.values(pendingSellers).flat());const extra=Object.fromEntries(Object.keys(imageNames).filter(id=>!sourceCoverage().has(+id)||!represented.has(+id)).map(id=>["p"+id,[+id]]))
    try{
     for(const row of parseCards(await read(defaultList)))if(!Object.hasOwn(imageNames,row.id)||!sourceCoverage().has(+row.id))extra['p'+row.id]=[+row.id]
    }catch{}
    return Response.json({...extra,...pendingSellers},{headers:{'cache-control':'public,max-age=300'}})
  }
  if(u.pathname==='/visual-api/catalog'){
    const page=Number(u.searchParams.get('page'))
    if(!Number.isInteger(page)||page<1||page>2048)return new Response(null,{status:400})
    const rows=parseCards(await read(page===1?defaultList:defaultList+'&page='+page,true))
    return Response.json(rows.map(x=>[+x.id,sourceCoverage().has(+x.id)&&imageNames[x.id]===x.name]),{headers:{'cache-control':'public,max-age=300'}})
  }
  if(u.pathname==='/visual-api/labels'){
    const requested=u.searchParams.get('lang'),lang=Object.hasOwn(languages,requested)?requested:'en'
    const ids=[...new Set((u.searchParams.get('ids')||'').split(','))].slice(0,20)
    if(!ids.every(id=>/^\d{1,8}$/.test(id)&&Object.hasOwn(imageNames,id)))return new Response(null,{status:400})
    const labels=await pageNames(ids.map(id=>imageNames[id]),lang)
    return Response.json(Object.fromEntries(ids.map(id=>[id,labels.get(imageNames[id])])),{headers:{'cache-control':'public,max-age=3600'}})
  }
  if(u.pathname==='/visual-api/styles'){
    const id=u.searchParams.get('id'),requested=u.searchParams.get('lang'),lang=Object.hasOwn(languages,requested)?requested:'en'
    if(/^p[0-9]{1,8}$/.test(id)){
     const d=await detail(id.slice(1))
     if(!d)return new Response(null,{status:404})
     const photos=[...d.media.all,...d.images,...d.media.details,...d.media.qc,...d.media.styles.map(x=>x.image),...d.seller.groups.flatMap(g=>g.values.map(v=>v.image)),...d.seller.skus.map(v=>v.image)].filter(Boolean)
     const labels=await pageNames([d.name],lang)
     const unindexed=[...new Set(photos)].filter(photo=>!matchesForUrl(photo).some(m=>m.id===Number(d.id)))
     return Response.json({incomplete:!!d.marketplaceId&&!d.media.styles.length&&!d.seller.available,products:[{id:+d.id,name:labels.get(d.name)}],photos:unindexed})
    }
    if(!Object.hasOwn(pendingSellers,id))return new Response(null,{status:404})
    const gallery=await sellerData(id)
    if(!gallery.available)return new Response(null,{status:503})
    const photos=[...gallery.groups.flatMap(g=>g.values.map(v=>v.image)),...gallery.skus.map(s=>s.image)].filter(Boolean)
    const owners=pendingSellers[id]
    const products=owners.map(id=>({id,name:localName(imageNames[id],lang)}))
    return Response.json({products,photos:[...new Set(photos)]},{headers:{'cache-control':'public,max-age=1800'}})
  }
  if(u.pathname!=='/visual-api/search')return new Response(null,{status:404})
  const requested=u.searchParams.get('lang');const lang=Object.hasOwn(languages,requested)?requested:'en'
  let result
  if(u.searchParams.has('url'))result=matchesForUrl(u.searchParams.get('url').slice(0,2048))
  else {
    const value=u.searchParams.get('sig')||''
    if(!/^[0-9a-f]{58}$/i.test(value))return new Response(null,{status:400})
    const q=Array.from(value.match(/../g),n=>parseInt(n,16))
    if(q[28]>127)q[28]-=256
    result=matchesForSignature(q)
  }
  const labels=await pageNames(result.map(({id})=>imageNames[id]),lang)
  return Response.json(result.map(({id,image,distance})=>({id,image,distance:distance||0,name:labels.get(imageNames[id])})),{headers:{'Cache-Control':'private,max-age=600'}})
}

// Only the comparison signature or the pasted catalog URL leaves the browser.
const scanLabels={
  nl:['Zoeken in de overige verkopersfoto’s','Pauzeren','Aanbiedingen gecontroleerd','Niet beschikbaar','Geschatte resterende tijd'],
  ro:['Caută în fotografiile rămase ale vânzătorilor','Pauză','Anunțuri verificate','Indisponibile','Timp rămas estimat'],
  sv:['Sök bland återstående säljarbilder','Pausa','Kontrollerade annonser','Otillgängliga','Beräknad tid kvar'],
  da:['Søg i sælgernes øvrige billeder','Pause','Kontrollerede annoncer','Utilgængelige','Anslået resterende tid'],
  fi:['Hae myyjien muista kuvista','Keskeytä','Tarkistettuja ilmoituksia','Ei saatavilla','Arvioitu jäljellä oleva aika'],
  el:['Αναζήτηση στις υπόλοιπες φωτογραφίες των πωλητών','Παύση','Καταχωρίσεις που ελέγχθηκαν','Μη διαθέσιμες','Εκτιμώμενος χρόνος που απομένει'],
  cs:['Prohledat zbývající fotografie prodejců','Pozastavit','Zkontrolované nabídky','Nedostupné','Odhadovaný zbývající čas'],
  hu:['Keresés az eladók további fotói között','Szünet','Ellenőrzött hirdetések','Nem elérhető','Becsült hátralévő idő'],
  bg:['Търсене в останалите снимки на продавачите','Пауза','Проверени обяви','Недостъпни','Очаквано оставащо време'],
  sk:['Prehľadať zvyšné fotografie predajcov','Pozastaviť','Skontrolované ponuky','Nedostupné','Odhadovaný zostávajúci čas'],
  hr:['Pretraži preostale fotografije prodavača','Pauziraj','Provjereni oglasi','Nedostupno','Procijenjeno preostalo vrijeme'],
  ja:['残りの販売者写真を検索','一時停止','確認済みの出品','取得できなかった出品','推定残り時間'],
  ko:['나머지 판매자 사진 검색','일시 정지','확인한 상품','확인할 수 없는 상품','예상 남은 시간'],
  vi:['Tìm trong các ảnh còn lại của người bán','Tạm dừng','Tin bán hàng đã kiểm tra','Không khả dụng','Thời gian còn lại dự kiến'],
  th:['ค้นหารูปที่เหลือของผู้ขาย','หยุดชั่วคราว','รายการสินค้าที่ตรวจสอบแล้ว','รายการที่ไม่พร้อมใช้งาน','เวลาที่คาดว่าเหลือ'],
  id:['Cari di foto penjual lainnya','Jeda','Daftar produk yang diperiksa','Tidak tersedia','Perkiraan waktu tersisa'],
  en:['Scan remaining catalog and style photos','Pause','Seller listings checked','Unavailable','Estimated time remaining'],
  de:['Weitere Verkäuferfotos durchsuchen','Pausieren','Geprüfte Angebote','Nicht verfügbar','Geschätzte Restzeit'],
  fr:['Rechercher dans les autres photos des vendeurs','Pause','Annonces vérifiées','Indisponibles','Temps restant estimé'],
  es:['Buscar en las fotos restantes de vendedores','Pausar','Anuncios revisados','No disponibles','Tiempo restante estimado'],
  it:['Cerca nelle altre foto dei venditori','Pausa','Inserzioni verificate','Non disponibili','Tempo rimanente stimato'],
  pl:['Przeszukaj pozostałe zdjęcia sprzedawców','Wstrzymaj','Sprawdzone oferty','Niedostępne','Szacowany pozostały czas'],
  pt:['Pesquisar nas restantes fotos dos vendedores','Pausar','Anúncios verificados','Indisponíveis','Tempo restante estimado'],
  'zh-CN':['继续检索全站新增图片和款式','暂停','已核对卖家商品','暂不可用','预计剩余时间']
}
export function visualView({lang,t,escape,base}){
  const words=Object.fromEntries(['matches','searching','imageError','empty'].map(k=>[k,t[k]]));words.base=base;words.version=imageMeta.sellerImages+'-4';words.advanced=scanLabels[lang]||scanLabels.en
  return '<section class="visual"><h1>'+escape(t.imgSearch)+'</h1><p>'+escape(t.imageHint)+'</p><div id="visual-drop" class="visual-drop"><label class="btn" for="visual-file">'+escape(t.uploadImage)+'</label><input type="file" accept="image/*" id="visual-file"><small>JPG · PNG · WebP</small><img id="visual-preview" alt="" hidden></div><form id="visual-form" class="search"><input type="url" id="visual-url" required placeholder="'+escape(t.imageUrl)+'" aria-label="'+escape(t.imageUrl)+'"><button>'+escape(t.search)+'</button></form><p id="visual-status" role="status" aria-live="polite"></p><div id="visual-advanced" hidden><button id="visual-scan" type="button">'+escape(words.advanced[0])+'</button><button id="visual-pause" hidden type="button">'+escape(words.advanced[1])+'</button><p id="visual-progress" role="status"></p></div><div id="visual-results" class="cards"></div></section><script type="application/json" id="visual-words">'+JSON.stringify(words).replace(/</g,'\\u003c')+'</script><script>('+visualClientSource+')()</script>'
}
