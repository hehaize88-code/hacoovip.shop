
function book(cells){
 const ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',sheet=ns+'spreadsheetml/2006/main'
 const relations=(type,target)=>`<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${rel}/${type}" Target="${target}"/></Relationships>`
 const files={'[Content_Types].xml':`<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`,'_rels/.rels':relations('officeDocument','xl/workbook.xml'),'xl/workbook.xml':`<workbook xmlns="${sheet}" xmlns:r="${rel}"><sheets><sheet name="Kakobuy XLS" sheetId="1" r:id="rId1"/></sheets></workbook>`,'xl/_rels/workbook.xml.rels':relations('worksheet','worksheets/sheet1.xml'),'xl/worksheets/sheet1.xml':`<worksheet xmlns="${sheet}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>${[16,45,14,20,12,15,65,65].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${cells.map((row,i)=>`<row r="${i+1}">${row.map((v,j)=>`<c r="${String.fromCharCode(65+j)}${i+1}" `+(typeof v==='number'?`t="n"><v>${v}</v>`:`t="inlineStr"><is><t>${esc(v).replace(/[\u0000-\u0008\u000b-\u001f]/g,'')}</t></is>`)+`</c>`).join('')}</row>`).join('')}</sheetData><autoFilter ref="A1:H${cells.length}"/></worksheet>`}
 let entries=[],central=[],off=0,sz=0
 const u=(x,n=4)=>Array.from({length:n},(_,i)=>(x>>>(i*8))&255),enc=s=>new TextEncoder().encode(s)
 for(let [name,s] of Object.entries(files)){
 let bytes=enc(s),a=enc(name),crc=-1
 for(let c of bytes){crc^=c;for(let j=0;j<8;j++)crc=crc&1?(crc>>>1)^0xedb88320:crc>>>1}
 let data=[20,0,0,0,0,0,0,0,33,0,...u(~crc),...u(bytes.length),...u(bytes.length),...u(a.length,2),0,0]
 let h=new Uint8Array([80,75,3,4,...data,...a]),k=new Uint8Array([80,75,1,2,20,0,...data,...Array(10).fill(0),...u(off),...a])
 entries.push(h,bytes);central.push(k);off+=h.length+bytes.length;sz+=k.length
 }
 return new Blob([...entries,...central,new Uint8Array([80,75,5,6,0,0,0,0,...u(central.length,2),...u(central.length,2),...u(sz),...u(off),0,0])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}

