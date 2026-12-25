function editorial(lang,route,slug,base){
 const [ui,...posts]=content.data[lang],label=ui[0],faq=[]
 for(let i=9;i<ui.length;i+=2)faq.push([ui[i],ui[i+1]])
 const list='<section class="reading"><h2>'+escape(ui[5])+'</h2><div>'+posts.map((p,i)=>'<a href="'+base+'articles/'+content.keys[i]+'/"><strong>'+escape(p[0])+'</strong><small>'+escape(p[1])+'</small></a>').join('')+'</div></section>'
 const ed={list,ui,faq,label,title:'HipoBuy · '+label,html:list}
 if(route!=='articles'||!slug)return ed
 const ix=content.keys.indexOf(slug),p=posts[ix]
 if(!p)return {...ed,html:''}
 const title=p[0],description=p[1]
 const html='<article class="reader"><a href="'+base+'articles/">'+escape(label)+'</a><h1>'+escape(title)+'</h1>'+p.map((x,j)=>!j?'':content.head[ix].includes(j)?'<h2>'+escape(x)+'</h2>':'<p>'+escape(x)+'</p>').join('')+'<a class="btn" href="'+base+'spreadsheet/">'+escape(copy[lang].browse)+'</a></article>'+list
 return {...ed,title,description,html,schema:{'@context':'https://schema.org','@type':'Article',headline:title,description,inLanguage:lang,articleBody:p.slice(1).join(' ')}}
}
function savedClient([label,add,remove]){
 const modal=document.querySelector('#bookmarks'),key='hipo-saved'
 let saved={}
 try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
 document.querySelector('#saved').onclick=()=>{
 const panel=modal.querySelector('div');panel.replaceChildren()
 for(const [k,n] of Object.entries(saved)){
 if(!/^\d+$/.test(k))continue
 const link=document.createElement('a');link.href='/'+document.documentElement.lang+'/product/'+k+'/';link.textContent=n;panel.append(link)
 }
 if(!panel.children.length)panel.textContent='0'
 modal.showModal()
 }
 for(const el of document.querySelectorAll('a.card,.pd-purchase')){
 const id=(el.href||location.pathname).match(/product\/(\d+)/)?.[1]
 if(!id)continue
 const button=document.createElement('button');button.className='save'
 function draw(){button.textContent=saved[id]?'♥':'♡';button.title=saved[id]?remove:add;button.setAttribute('aria-label',button.title)}
 button.onclick=e=>{e.preventDefault();if(saved[id])delete saved[id];else saved[id]=el.querySelector('h3,h1').textContent;localStorage.setItem(key,JSON.stringify(saved));draw()}
 draw();el.append(button)
 }
}
