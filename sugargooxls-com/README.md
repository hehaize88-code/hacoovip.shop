# Sugargoo XLS

Cloudflare Worker for https://sugargooxls.com/. Run node build.mjs and node test.mjs with Node 22+ in this directory. Deploy with npx wrangler deploy. Both hosts use the same Worker. The apex is canonical.

The live catalog and product images come from cnfanshp.com. Public Weidian options supply missing SKU labels. fresh.mjs holds derived photo descriptors and product mappings. Refresh that snapshot to accelerate searches when new images arrive. The image search can also scan the live source. No private account data or credentials belong here.
