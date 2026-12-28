# OopBuy XLS

Production Worker for https://oopbuyxls.com/. Build from this folder with Node 22 or newer using `npm run build`, run `npm test`, then `npx wrangler deploy`. The root is the English homepage. The sitemap index lists 24 language maps. Chinese remains available in the language selector.

Product pages, photos, current catalog pages and ordering URLs use cnfanshp.com. The bundled catalog and image signatures are a search snapshot. The browser holds the personal list and compares uploaded images locally. No database bindings are needed.
