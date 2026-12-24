import test from 'node:test'
import assert from 'node:assert/strict'
import {languages,pageNames} from '../i18n.mjs'
import {imageReferences,imageSignatures} from '../visual-data.mjs'
import {detail,productImages} from '../source.mjs'
test('localized variant labels without remote translation',async t=>{
 t.mock.method(globalThis,'fetch',async()=>new Response('',{status:503}))
 for(const lang of Object.keys(languages)){
  const labels=await pageNames(['Model','mind001 (apricot)','Nike small logo in sky blue','Shoes-10'],lang,'option')
  assert.ok(labels.get('Shoes-10').includes('10'))
  assert.ok(labels.get('mind001 (apricot)').includes('mind001'))
  if(lang==='zh-CN')assert.deepEqual([...labels.values()],['型号','mind001 (杏色)','Nike 小标天蓝色','鞋子-10'])
 }
})
test('one signature per distinct image',()=>{
 assert.equal(Buffer.from(imageSignatures,'base64').length,imageReferences.length*29)
 assert.equal(new Set(imageReferences.map(r=>r[0])).size,imageReferences.length)
})
test('catalog gallery and QC stay separate from public options',async t=>{
 const html='<div class="product-detail"><h1 class="product-title">Shoes</h1><a href="https://weidian.com/item.html?itemID=7729773849"></a><div class="product-gallery"><img src="/uploads/a.jpg"></div><div class="qc-photos"><img data-src="/uploads/b.jpg"></div></div>'
 const m=productImages(html,'7729773849')
 assert.equal(m.qc.length,1);assert.equal(m.gallery.length,1)
 t.mock.method(globalThis,'fetch',async u=>String(u).includes('AllProducts')?new Response(html):Response.json({result:{default_model:{item_info:{item_id:'7729773849'},sku_properties:{attr_list:[{attr_title:'Color',attr_values:[{attr_id:'1',attr_value:'红色'}]},{attr_title:'Size',attr_values:[{attr_id:'2',attr_value:'EU37'}]}],sku:{'129446078767':{attr_ids:[1,2]}}}}}}))
 const d=await detail('5995')
 assert.equal(new URL(d.buy).searchParams.get('url'),d.weidian)
 assert.equal(new URL(d.seller.skus[0].url).searchParams.get('skuId'),'129446078767')
 assert.equal(d.seller.groups.length,2)
})
