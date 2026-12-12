# VigorBuy Sheet Index

Run `node build.mjs` to generate the Worker in dist/server/index.js. The production hostname is vigorbuysheetindex.com. The www hostname redirects to HTTPS on the apex. The catalogue and gallery are sourced from cnfanshp.com, with Weidian option and SKU lookup when needed. No database bindings are required.

The XML index at /sitemap.xml lists page and product maps. Product maps refresh from the live feed. The initial response uses a compact release manifest while the refresh is running. The property-specific Google tag is set in wrangler.jsonc.
