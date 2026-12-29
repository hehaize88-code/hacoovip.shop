# Superbuy XLS

Worker for https://superbuyxls.com with HTTPS and www normalization. Run `node dashboard.mjs` and `node test-production.mjs` before publishing. Use `npx wrangler deploy` from this directory under the Cloudflare account managing superbuyxls.com. The Wrangler build embeds all assets. The dashboard build reads the image index and optional translation dictionaries from the pinned GitHub revision.

Catalog, pictures and QC use cnfanshp.com. The compressed response fallback is a point-in-time snapshot and may omit newer listings. The live catalog is requested on demand. Update origin-cache.b64, visual-data.mjs and the pinned reference together for new snapshots. No database is required.

Submit https://superbuyxls.com/sitemap.xml to Google and Bing. It links to 24 language sets for core pages, categories, articles and products. Public verification tags and the property measurement ID are scoped in production.mjs. Do not commit secrets.