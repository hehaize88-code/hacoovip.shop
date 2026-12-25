# OopBuy Tabs

Production Worker for https://oopbuytabs.com/en/ with domain-specific Google Analytics, Search Console and Bing verification. Run node build.mjs from this directory, then npx wrangler deploy with the intended Cloudflare account. No database or server secrets required. Catalog and QC images come from cnfanshp.com. Only public variant metadata is resolved through the original Weidian links. Refresh the derived image index in visual-data.mjs when rebuilding the catalog. Sitemap index at /sitemap.xml, with 24 locale maps.
