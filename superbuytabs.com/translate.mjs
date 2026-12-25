export function retryReading(){
 const lang=document.documentElement.lang
 if(['zh-CN','en'].includes(lang))return
 const nodes=[...document.querySelectorAll('[data-translate]')]
 if(!nodes.length)return
 const batches=[]
 for(const n of nodes){
   let prev=batches.at(-1)
   if(!prev||prev.size+n.textContent.length>1100){prev={size:0,items:[]};batches.push(prev)}
   prev.items.push(n);prev.size+=n.textContent.length+1
 }
 async function work(){
  while(batches.length){
   const {items}=batches.shift()
   const text=items.map(n=>n.textContent).join('\n')
   const key='sb-text-'+lang+text
   try{
    let lines
    try{lines=JSON.parse(sessionStorage.getItem(key))}catch{}
    if(!lines){
     const params=new URLSearchParams({client:'gtx',sl:'en',tl:lang,dt:'t',q:text})
     const r=await fetch('https://translate.googleapis.com/translate_a/single?'+params,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)})
     if(!r.ok)continue
     const json=await r.json()
     lines=json[0].map(x=>x[0]||'').join('').trim().split(/\s*\n\s*/)
    }
    if(lines.length!==items.length||lines.some(x=>!x))continue
    items.forEach((n,i)=>{n.textContent=lines[i];if(n.tagName==='H1')document.title=lines[i]+' · Superbuy Tabs';n.removeAttribute('data-translate')})
    try{sessionStorage.setItem(key,JSON.stringify(lines))}catch{}
   }catch{}
  }
 }
 work();work()
}
