set -e
mkdir -p dist/server
esbuild app.mjs --bundle --format=esm --target=es2022 --loader:.css=text --loader:.svg=text --legal-comments=none --outfile=dist/server/index.js
node --check dist/server/index.js
