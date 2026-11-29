window.OopCatalog = (() => {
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
  function image(root,{href}){
    const text = value=>window.OopLocale?.t(value)||value;
    const node = (type, value, cls) => {
      const el=document.createElement(type);
      if(value){el.textContent=text(value);el.setAttribute('data-i18n',value);}
      if(cls)el.className=cls;
      return el;
    };
    root.replaceChildren();
    const h=node('h1','Image search'), form=node('form'),drop=node('label',null,'upload-zone');
    const file=node('input');file.type='file';file.accept='image/*';const filename=node('span',null,'upload-name');filename.setAttribute('aria-live','polite');
    drop.append(node('span','Upload an image','button'),file,filename);
    const tools=node('div',null,'visual-url'),input=node('input');input.type='url';input.placeholder=text('Image URL');input.setAttribute('aria-label',text('Image URL'));
    const submit=node('button','Search');submit.type='submit';tools.append(input,submit);
    form.append(drop,tools);
    const state=node('p');state.setAttribute('role','status');
    const preview=node('img');preview.hidden=true;preview.alt='';preview.style.cssText='max-width:140px;max-height:140px;border-radius:12px';
    const results=node('div',null,'grid');
    root.append(h,form,preview,state,results);
    let current=0,objectURL;
    function show(key,suffix='') {state.textContent=text(key)+suffix;state.removeAttribute('data-i18n');if(!suffix)state.setAttribute('data-i18n',key);window.OopLocale?.localize?.(state);}
    async function search(upload,url) {
      const serial=++current;
      filename.textContent=upload?.name || '';
      results.replaceChildren();preview.hidden=true;
      if(objectURL)URL.revokeObjectURL(objectURL);
      show('Searching…');
      try {
        const args=new URLSearchParams();
        if(upload) {
          if(upload.size>20*1024*1024 || !upload.type.startsWith('image/'))throw Error();
          objectURL=URL.createObjectURL(upload);
          args.set('sig',await signature(objectURL));
          if(serial!==current)return;
          preview.src=objectURL;preview.hidden=false;
        } else {args.set('url',url);}
        const response=await fetch('/api/visual?'+args);
        if(!response.ok)throw Error();
        const rows=await response.json();
        if(serial!==current || !root.isConnected)return;
        if(!rows.length){show('No matches');return;}
        state.textContent=new Intl.NumberFormat(document.documentElement.lang).format(rows.length);
        const labels=[];
        for(const row of rows) {
          const a=node('a');a.href=href(row.id);
          const wrap=node('div',null,'photo'),im=node('img');im.src=row.image;im.alt='';im.loading='lazy';im.referrerPolicy='no-referrer';wrap.append(im);
          const name=node('span');name.textContent='#'+row.id;labels.push({id:row.id,name});
          a.append(wrap,name);results.append(a);
        }
        // Resolve only the visible matches. The fingerprint index contains no product records.
        async function labelMatches() {
          while(labels.length && serial===current && root.isConnected) {
            const {id,name}=labels.shift();
            try {
              const path='/AllProducts/'+id+'.html';
              const r=await fetch('/catalog?'+new URLSearchParams({path}));
              if(!r.ok)continue;
              const doc=new DOMParser().parseFromString(await r.text(),'text/html');
              const title=(doc.querySelector('.product-detail h1,h1')?.textContent||'').trim();
              if(title && serial===current && root.isConnected) {
                name.dataset.productName=title;name.textContent=title;
                await window.OopLocale?.localize?.(name.parentElement);
              }
            } catch { /* The source may remove a listing between index refreshes. */ }
          }
        }
        await Promise.all(Array.from({length:Math.min(3,labels.length)},labelMatches));
      } catch {if(serial===current)show('Image search unavailable');}
    }
    file.onchange=()=>{if(file.files[0])search(file.files[0]);};
    drop.ondragover=e=>e.preventDefault();
    drop.ondrop=e=>{e.preventDefault();if(e.dataTransfer?.files[0])search(e.dataTransfer.files[0]);};
    function onPaste(e){
      if(!root.isConnected){document.removeEventListener('paste',onPaste);return;}
      const item=Array.from(e.clipboardData?.items||[]).find(i=>i.kind==='file'&&i.type.startsWith('image/'));
      if(item){e.preventDefault();search(item.getAsFile());}
    }
    document.addEventListener('paste',onPaste);
    form.onsubmit=e=>{e.preventDefault();if(input.value.trim())search(null,input.value.trim());else if(file.files[0])search(file.files[0]);else file.click();};
    return window.OopLocale?.localize?.(root);
  }
  return {image};
})();
