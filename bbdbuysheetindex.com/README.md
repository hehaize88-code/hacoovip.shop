# BBDBuy Sheet Index

Production Worker for https://bbdbuysheetindex.com. Both hostnames use the same Worker. HTTPS on the apex is canonical.

Build with `node build.mjs` and run `node verify.mjs` before deploying with Wrangler from this directory. Keep the Analytics measurement ID scoped to this site. The runtime reads cnfanshp.com for the catalog and uses public Weidian options only where missing.

The XML feed at /sitemap.xml includes each English product URL once, plus localized navigation pages. The initial ID ranges reflect the verified catalog at release. Edge cache refreshes merge new products when the existing sequence and total agree. Regenerate the ID ranges after a full catalog reordering or deletion.
