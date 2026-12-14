# CSSBuy Sheet Index

Production Worker for https://cssbuysheetindex.com and its www redirect. Run `node build.mjs && node verify.mjs` before publishing with Wrangler in this directory. Hostnames must use Cloudflare custom domains.

Catalog, prices, gallery and QC come from cnfanshp.com. Only missing variant information is read from public Weidian listings. No database binding is required. The image fingerprints accelerate matches, which are checked against live listings. The browser can scan additional photos.

The sitemap lists English products once and navigation in each language. Its release ranges match the 6,028-item source catalog. The edge cache extends this snapshot for new items when the existing tail matches. Refresh the ranges after removals or reordering. Keep the GA4 measurement ID unique to this site.
