import {readFileSync,writeFileSync} from 'node:fs'
const source = file => readFileSync(new URL(file,import.meta.url),'utf8')
const data = source('visual-data.mjs').replace(/^export /gm,'')
if (!data.includes('const imageSignatures=')) throw Error('Missing photo index')
writeFileSync(new URL('index.js',import.meta.url),source('app.mjs').replace('/*__HP_INDEX__*/',()=>data))
