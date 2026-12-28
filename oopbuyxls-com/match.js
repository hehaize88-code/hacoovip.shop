const popbits=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length)
let bytes
function photoMatches(sig){
 if(!/^[a-f0-9]{58}$/i.test(sig))return []
 const d=Uint8Array.from(sig.match(/../g),q=>parseInt(q,16)),best=new Map()
 bytes||=Uint8Array.from(atob(fingerprints[1]),x=>x.charCodeAt(0))
 for(let i=0,j=0;i<fingerprints[0].length;i++,j+=29){
 let score=0
 for(let k=0;k<16;k++)score+=popbits[d[k]^bytes[j+k]]*(k<8?.65:.35)
 if(score>28)continue
 for(let k=16;k<28;k++)score+=Math.abs(d[k]-bytes[j+k])/153
 score+=Math.min(5,3*Math.abs((d[28]<<24>>24)-(bytes[j+28]<<24>>24))/32)
 if(score<29)for(let id of fingerprints[0][i])best.set(id,Math.min(best.get(id)??100,score))
 }
 return [...best].sort((a,b)=>a[1]-b[1]).slice(0,10).map(i=>i[0])
}
