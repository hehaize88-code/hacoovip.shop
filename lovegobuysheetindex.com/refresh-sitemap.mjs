import {writeFileSync, renameSync} from 'node:fs'
import {sitemapCatalogIds} from './source.mjs'

const ids = await sitemapCatalogIds()
const file = new URL('./catalog-ids.json', import.meta.url)
const temp = new URL('./catalog-ids.json.tmp', import.meta.url)
writeFileSync(temp, JSON.stringify(ids) + '\n')
renameSync(temp, file)
console.log('Updated sitemap catalog with', ids.length, 'products')
