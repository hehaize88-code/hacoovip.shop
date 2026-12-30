# Touchline FC Journal — blackedoutfc.store

Independent football-equipment editorial site. 10 articles in 24 languages, 264 sitemap URLs. Full localized pages are packed losslessly in content/*.b64 (gzip-compressed JSON). Build with `node build.mjs`; run `npm install` and `npm run deploy` to deploy the Worker. D1 initializes the forum schema and restores the verified preview's three recorded views on first access; the 10 editorial discussion threads and disclosed readership-index starting values are retained in the client.
Separate local username/password authentication uses salted PBKDF2, hashed session tokens, same-origin POST requests, and rate limits. The preview used ChatGPT sign-in; new accounts belong to the production site. No actual visitor comments were present in the preview at the checked snapshot.
Set GA4_MEASUREMENT_ID only to this domain's independent verified GA4 Web stream. The Worker inserts the tag on its canonical domain only.
Canonical: https://blackedoutfc.store; www redirects to the apex. Sitemap: https://blackedoutfc.store/sitemap.xml.
