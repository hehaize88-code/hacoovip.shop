import fs from "node:fs"
import {gzipSync} from "node:zlib"
import * as index from "./visual-data.mjs"
let src=fs.readFileSync("dist/server/index.js","utf8")
let zip=gzipSync(JSON.stringify(index),{level:9}).toString("base64").match(/.{1,6000}/g)
const data=`let visualReady;
function unpackPhotos(){
 if(!visualReady)visualReady=(async()=>{
 const compressed=[\n${zip.map(v=>JSON.stringify(v)).join(',\n')}\n].join('')
 const bytes=Uint8Array.from(atob(compressed),x=>x.charCodeAt(0))
 const stream=new Response(bytes).body.pipeThrough(new DecompressionStream("gzip"))
 return new Response(stream).json()
 })()
 return visualReady
}
`
src=src.replace(/const \{visualView,visualApi,imageNames\}=\(\(\)=>\{[\s\S]*?const variants=item/,()=>data+'async function photoModule(){const {imageMeta,imageNames,pendingSellers,imageReferences,imageSignatures}=await unpackPhotos();\nconst variants=item').replace('return {visualView,visualApi,imageNames};})();','return {visualView,visualApi,imageNames};}\nlet photoPromise;const photos=()=>photoPromise??=photoModule();').replace("return visualApi(request)","return (await photos()).visualApi(request)").replace("body=visualView(","body=(await photos()).visualView(")
fs.writeFileSync('dist/server/worker.mjs',src+'\n// End itaobuyfindsindex.com\n')
