# HipoBuy XLS

This folder deploys only hipobuyxls.com and www.hipobuyxls.com. Run node test.mjs before deploying with npx wrangler deploy from this directory using the Cloudflare account that manages the zone. The build runs node build.mjs. The dashboard alternative uses node dashboard.mjs and dist/dashboard.js. It reads only static translation and image descriptors from the pinned revision in this folder. When refreshing those assets, update the pinned revision after committing them.

Source product pages and image URLs belong to cnfanshp.com. The dated compressed origin response fallback is used on slow or failed requests. Do not use fallback prices as checkout quotes. QC galleries require explicit source QC markup. Keep the 24 language maps under /sitemap.xml. Verify product availability and refresh cached URL inventory on catalog changes. Browser-local saved items contain catalogue identifiers. No separate product database is required.

Production domain normalization, public site verification and Analytics identifiers are in production.mjs. Do not store access tokens here.
