const guideLabels='Articles|Artikel|Articles|Artículos|Articoli|Artikelen|Artigos|Artykuły|Articole|Artiklar|选购指南|Artikler|Artikkelit|Άρθρα|Články|Cikkek|Статии|Články|Članci|記事|가이드|Bài viết|บทความ|Artikel'.split('|')
const [qa,...chapters]=book.trim().split(/^@@ /m)
const posts=chapters.map(c=>{const [slug,title,...lines]=c.trim().split('\n').filter(Boolean);return {slug,title,lines}})
const libraryCache=new Map()
async function localText(rows,lang){
 if(lang==='en')return rows
 const dest=rows.slice(),chunks=[]
 let size=0
 for(let i=0;i<rows.length;i++){
 if(!chunks.length||size+rows[i].length>1200){chunks.push([]);size=0}
 chunks.at(-1).push(i);size+=rows[i].length+1
 }
 await Promise.all(chunks.map(async indices=>{
 const q=indices.map(i=>rows[i]).join('\n'),key=lang+q
 try{
 let output=libraryCache.get(key)
 if(!output){
 const u='https://translate.googleapis.com/translate_a/single?'+new URLSearchParams({client:'gtx',sl:'en',tl:lang,dt:'t',q})
 const r=await fetch(u,{signal:AbortSignal.timeout(4200),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':604800}}})
 if(!r.ok)return
 const a=await r.json()
 output=a[0].map(t=>t[0]).join('').trim().split(/\s*\n\s*/)
 if(output.length!==indices.length||output.some(x=>!x))return
 if(libraryCache.size>1600)libraryCache.clear()
 libraryCache.set(key,output)
 }
 indices.forEach((idx,j)=>dest[idx]=lang==='zh-CN'?output[j].replace(/微点|微信商店|Weidian/gi,'微店').replace(/变体/g,'款式').replace(/代理商/g,'代购平台').replace(/有前景的报价/g,'初步报价').replace(/装运/g,'发货'):output[j])
 }catch{}
 }))
 return dest
}
function ld(obj){return '<script type="application/ld+json">'+JSON.stringify(obj).replaceAll('<','\\u003c')+'</script>'}
async function extraQuestions(lang){
 const lines=lang==='zh-CN'?zhQuestions:await localText(qa.trim().split('\n').flatMap(x=>x.split('|')),lang)
 const questions=[]
 for(let i=0;i<lines.length;i+=2)questions.push({'@type':'Question',name:lines[i],acceptedAnswer:{'@type':'Answer',text:lines[i+1]}})
 return questions.map(x=>'<details><summary>'+escape(x.name)+'</summary><p>'+escape(x.acceptedAnswer.text)+'</p></details>').join('')+ld({'@context':'https://schema.org','@type':'FAQPage',mainEntity:questions})
}
async function directory(lang,base,label){
 const titles=lang==='zh-CN'?chineseHeadings:await localText(posts.map(p=>p.title),lang)
 return '<section class="journal"><h2><a href="'+base+'articles/">OopBuy · '+label+'</a></h2><div class="guides">'+posts.map((p,i)=>'<a href="'+base+'articles/'+p.slug+'/"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+escape(titles[i])+'</span>↗</a>').join('')+'</div></section>'
}
async function reading(post,lang,base,label,t){
 const [rawTitle,...rows]=await localText([post.title,...post.lines.map(l=>l.replace(/^# /,''))],lang)
 const title=lang==='zh-CN'?chineseHeadings[posts.indexOf(post)]:rawTitle
 const html='<article class="reading"><a href="'+base+'articles/">← '+label+'</a><h1>'+escape(title)+'</h1>'+rows.map((r,i)=>post.lines[i].startsWith('# ')?'<h2>'+escape(r)+'</h2>':'<p>'+escape(r)+'</p>').join('')+'<hr><a href="'+base+'spreadsheet/">'+t.browse+' →</a> · <a href="'+base+'image-search/">'+t.imgSearch+'</a> · <a href="https://oopbuy.com/estimation">OopBuy ↗</a></article>'+ld({'@context':'https://schema.org','@type':'Article',headline:title,inLanguage:lang,description:rows[0]})
 return {title,html}
}

const chineseHeadings=[
'OopBuy 电子表格选品指南：同款太多，如何筛选和比价？',
'OopBuy 以图搜商品：怎样裁剪截图，更快找到同款',
'怎么复制带有正确颜色和尺码的微店 SKU 链接',
'OopBuy 质检图怎么看？发货前核对数量、尺码和细节',
'OopBuy 运费计算器怎么用？从重量、尺寸到实际报价',
'同一件微店商品，如何比较 OopBuy 和其他代购平台的费用',
'OopBuy 服装尺码表怎么看？用合身的连帽衫作对照',
'OopBuy 运动鞋选购指南：核对配色、尺码和鞋盒',
'OopBuy 合箱还是分开发？用两套装箱方案比较运费',
'OopBuy 物流追踪：从卖家发货、仓库签收到国际派送'
]
const zhQuestions=`怎样查看全部商品？|进入电子表格，清空搜索词并点“全部商品”。页码框中输入数字，按回车即可跳页。首页只展示部分商品。
商品名只有品类和数字，怎么找同款？|先按品类缩小范围，再用图片比对。名称相同时，请核对详情页的微店商品编号。
可以上传截图搜商品吗？|可以。点搜索框里的相机，上传只保留一件商品的截图。建议保留鞋底、搭扣等容易辨认的细节。
继续搜款式图有什么用？|先显示已建立索引的图片匹配结果，再按需比对其余公开款式图。可以暂停，稍后在同一浏览器中继续。
照片一样就代表商品相同吗？|不同卖家可能共用图片。请分别核对微店商品编号、规格和自己订单的质检图。
可以粘贴什么链接搜图？|请粘贴商品图片的直接地址。其他网站的图片可以保存后上传，商品网页地址无法当作图片使用。
为什么网址里的数字和商品编号不同？|网址中的数字是目录编号，详情页显示的是微店商品编号。核对购买链接时请以微店商品编号为准。
怎么切换语言？|点击页头的地球图标。商品名称和款式说明会随语言切换，品牌、货号和尺码代码会尽量保留原样。
在哪里查看人民币原价？|详情页换算金额旁边标有人民币价格。也可以在页头将货币切换到 CNY。
为什么结算时的价格不同？|请检查具体规格、数量、国内运费和支付汇率，最终金额以代购平台的结算单为准。
怎么换其他代购平台？|在详情页点击“其他代购平台”，输入平台名筛选。打开后请确认商品编号和规格一致。
能复制指定颜色和尺码的微店链接吗？|可以。选齐规格后点“复制款式链接”。部分应用会忽略链接中的 SKU 信息，打开后请再次核对。
为什么复制按钮变灰了？|当前还缺少必选规格，或所选组合没有对应的 SKU。请补选尺码或调整配色。
为什么有些商品没有款式图？|卖家可能只提供了展示图，或暂时无法读取公开规格。可打开微店原链接核实。
如何查看更多配色？|在款式区滚动鼠标滚轮，或按住鼠标左键上下拖动。手机上可在款式区内滑动。
商品展示图和 QC 图有什么区别？|展示图用于了解商品外观，QC 区只显示已有质检照片。确认你实际收到的商品时，请查看本人订单的仓库照片。
怎么判断衣服尺码？|把合身的衣服平铺，按卖家尺码表的测量方法比较胸宽、衣长和袖长。注意区分平铺宽度与整圈胸围。
下单前能估算国际运费吗？|可以使用 OopBuy 官方运费计算器，填写目的地、品类、重量（克）和包装长宽高（厘米）。有实测值后再算一次。
多件商品合箱会省钱吗？|分别比较合箱和分开发货的报价，把包装费算进去，并确认运输线路能承运所有品类。
仓库收到的尺码不对怎么办？|先暂缓国际发货，向代购平台提供订单规格和尺码标签照片，尽快确认退换条件与期限。
怎样查询包裹物流？|在代购账户的包裹详情中查看国际运单号。卖家发到国内仓库的快递通常使用另一张运单。
可以在这里修改订单吗？|请到代购平台的订单页修改订单、申请售后或咨询支付问题。`.split('\n').flatMap(x=>x.split('|'))
