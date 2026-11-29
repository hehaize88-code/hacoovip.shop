import fs from 'node:fs';
const read=path=>fs.readFileSync(new URL(path,import.meta.url),'utf8');
const files=Object.create(null);
function asset(route,type,body,binary=false){files[route]={type,body,binary}}
asset('/','text/html; charset=utf-8',read('page.html'));
asset('/site.css','text/css; charset=utf-8',read('site.css')+'\n'+read('detail.css'));
asset('/brand/logo.svg','image/svg+xml',read('brand/logo.svg'));
asset('/brand/favicon.png','image/png',fs.readFileSync(new URL('brand/favicon.png',import.meta.url)).toString('base64'),true);
for(const name of ['i18n','fx','detail','catalog','app']) asset('/'+name+'.js','text/javascript; charset=utf-8',read(name+'.js'));
const catalog=[read('catalog-fingerprints.mjs').replace(/^export /gm,''),read('catalog-worker.mjs').replace(/^import [^\n]+\n/,'').replace('export async function oopCatalogRequest','async function oopCatalogRequest')].join('\n');
const code=['const publicFiles='+JSON.stringify(files)+';','const oopCatalogRequest=(()=>{',catalog,'return oopCatalogRequest;})();',read('i18n-worker.mjs'),'const productIds='+read('product-ids.json')+';',read('seo.mjs'),read('worker.mjs')].join('\n');
fs.mkdirSync('dist/server',{recursive:true});fs.writeFileSync('dist/server/index.js',code);
