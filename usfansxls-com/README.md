# USFans XLS

Standalone Cloudflare Worker for https://usfansxls.com/. Work from this directory with Node.js 22 or newer.

Run `npm test` to build and verify the locale indexes, robots directives, redirects, sample pages and unknown URLs. Run `npx wrangler deploy` with the Cloudflare account that owns the domain. The Wrangler build step generates worker/index.js. Regenerate after changing any module.

The catalog and product photos are fetched from cnfanshp.com. visual-data.mjs carries the derived search descriptors, original photo paths, titles and item identifiers. No customer database is used. Update that index when catalog images change. production.mjs contains only public verification and Analytics identifiers. Do not add credentials to this folder.

For manual dashboard deployment run `node dashboard.mjs && node dashboard-test.mjs` and use worker/dashboard.js. The smaller bundle includes a compressed lookup table. It reads the search descriptors and translations as data from a pinned GitHub revision. Update that revision when refreshing those two resources. All product media still comes from the source site.
