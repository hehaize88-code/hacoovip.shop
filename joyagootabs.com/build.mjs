import fs from 'node:fs'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
const data=f=>read(f).replaceAll('export const','const')
const script=read('app.mjs').replace('/*INDEX*/',()=>data('visual-data.mjs')).replace('/*LANG*/',()=>data('catalog-locales.mjs'))
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/worker.mjs',script)
