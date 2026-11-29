(function () {
const currencies = ["USD", "AUD", "BRL", "CAD", "CHF", "CNY", "CZK", "DKK", "EUR", "GBP", "HKD", "HUF", "IDR", "ILS", "INR", "ISK", "JPY", "KRW", "MXN", "MYR", "NOK", "NZD", "PHP", "PLN", "RON", "SEK", "SGD", "THB", "TRY", "ZAR"];
const seed = {"date":"Sun, 29 Nov 2026 00:02:31 +0000","rates":{"USD":1,"AUD":1.502995,"BRL":5.586927,"CAD":1.42427,"CHF":0.835922,"CNY":6.674992,"CZK":22.314648,"DKK":6.818362,"EUR":0.913638,"GBP":0.76313,"HKD":7.828778,"HUF":338.072824,"IDR":18323.389391,"ILS":3.321544,"INR":92.944558,"ISK":125.022147,"JPY":159.51762,"KRW":1335.523444,"MXN":19.627867,"MYR":4.120579,"NOK":9.789148,"NZD":1.828136,"PHP":63.755001,"PLN":4.08161,"RON":4.874991,"SEK":10.249962,"SGD":1.290683,"THB":33.956269,"TRY":50.793836,"ZAR":17.367302}};
const storage='oopbuy-preview-fx-v1';
function valid(data){return data?.rates?.USD===1 && currencies.every(c=>Number.isFinite(data.rates[c]) && data.rates[c]>0) && Number.isFinite(Date.parse(data.date));}
let latest=seed, currency='USD', pending;
try{
  const cached=JSON.parse(localStorage.getItem(storage));
  if(valid(cached)&&Date.parse(cached.date)>=Date.parse(seed.date))latest=cached;
  const selected=localStorage.getItem('oopbuy-currency');
  if(currencies.includes(selected))currency=selected;
}catch{}
function format(amount,base='CNY'){
  if(amount==null||String(amount).trim()==='')return '';
  const value=Number(amount),ratio=latest.rates[currency]/latest.rates[base];
  if(!Number.isFinite(value)||!Number.isFinite(ratio)||ratio<=0)return '';
  return new Intl.NumberFormat(window.OopLocale?.locale||'en',{style:'currency',currency}).format(value*ratio);
}
function refresh(){window.dispatchEvent(new Event('oopcurrencychange'));}
function set(value){
  if(!currencies.includes(value)||currency===value)return;
  currency=value;
  try{localStorage.setItem('oopbuy-currency',value);}catch{}
  refresh();
}
function ready(){
  if(pending)return pending;
  pending=(async()=>{
    try{
      const r=await fetch('/services/rates',{signal:AbortSignal.timeout(6000)});
      if(!r.ok)return;
      const data=await r.json();
      if(!valid(data)||Date.parse(data.date)<Date.parse(latest.date))return;
      const changed=Date.parse(data.date)!==Date.parse(latest.date);
      latest=data;
      try{localStorage.setItem(storage,JSON.stringify(data));}catch{}
      if(changed)refresh();
    }catch{}
  })();
  return pending;
}
window.OopFX={currencies,get currency(){return currency},get date(){return latest.date},set,format,ready};
})();
