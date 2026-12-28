# Kakobuy XLS

Production Worker serving kakobuyxls.com and redirecting www. Build with Node 22 or newer using npm run build, then npm test. The Cloudflare build root is kakobuyxls-com. Run npx wrangler deploy after building.

The application reads public products and photos from cnfanshp.com without a catalog database. The XML index has one sitemap for each of 24 languages. src/ids.json holds the audited URL inventory only. New IDs beyond the snapshot are read from the upstream sitemap. The source-only image index stores descriptors, not photos. The browser stores selected IDs and quantities locally.

The build fetches the 60 most viewed products from cnfanshp.com with curl for cold starts. Only the generated Worker contains this response, with remote image URLs. The live catalog loads separately and refreshes the list. Successful results are reused for five minutes and can serve as a fallback for up to one day. To retry a build using a recently fetched copy of that same cnfanshp HTML, pass CATALOG_HTML=/path/to/file. Do not commit product files.
