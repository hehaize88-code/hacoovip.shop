import {createServer} from 'node:http';
import worker from './dist/server/index.js';
const port=Number(process.env.PORT||process.argv[process.argv.indexOf('--port')+1])||5173;
createServer(async(req,res)=>{
  try{
    const chunks=[];for await(const chunk of req)chunks.push(chunk);
    const request=new Request(new URL(req.url,'http://localhost'),{method:req.method,headers:req.headers,body:chunks.length?Buffer.concat(chunks):undefined});
    const value=await worker.fetch(request);res.writeHead(value.status,Object.fromEntries(value.headers));res.end(Buffer.from(await value.arrayBuffer()));
  }catch{res.writeHead(500);res.end();}
}).listen(port,'0.0.0.0');
