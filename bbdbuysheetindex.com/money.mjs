const currencies='USD CNY EUR GBP CAD AUD JPY KRW PLN BRL CHF TWD HKD SGD SEK DKK NOK CZK HUF INR IDR MYR MXN NZD PHP RON THB TRY ZAR ILS ISK'.split(' ')
let latest
async function ratesResponse(){
 if(!latest||Date.now()>latest.expires){
  try{
   const res=await fetch('https://open.er-api.com/v6/latest/USD',{signal:AbortSignal.timeout(9000),cf:{cacheTtl:3600,cacheEverything:true}})
   if(!res.ok)throw new Error()
   const d=await res.json()
   if(d.base_code!=='USD'||!Number.isFinite(Date.parse(d.time_last_update_utc))||d.rates?.USD!==1||!currencies.every(k=>Number.isFinite(d.rates?.[k])&&d.rates[k]>0))throw new Error()
   latest={date:d.time_last_update_utc,rates:d.rates,expires:Date.now()+3600000}
  }catch{latest={...(latest||seed),expires:Date.now()+60000}}
 }
 return Response.json({date:latest.date,rates:latest.rates},{headers:{'Cache-Control':'public,max-age=600'}})
}
function priceTag(n,lang){
 const m=String(n??'').match(/^(?:([A-Z]{3}):)?(\d+(?:\.\d+)?)$/)
 if(!m)return ''
 const unit=m[1]||'CNY',v=m[2]
 if(!currencies.includes(unit))return ''
 const formatted=new Intl.NumberFormat(lang,{style:'currency',currency:'USD'}).format(Number(v)/seed.rates[unit])
 return '<span data-amount="'+v+'" data-unit="'+unit+'">'+formatted+'</span>'
}
