#!/usr/bin/env bash
# Build the Bookbox tester site from src/ into ../site, then (optionally) deploy to the repo root and m/.
#   bash build_site.sh            build only, into ../site
#   bash build_site.sh deploy     build, then copy into the repo root and m/ (commit + push yourself)
# Needs: node, and `npm i esbuild` somewhere on the path (npx is used).
set -euo pipefail
cd "$(dirname "$0")"
OUT=../site
V=$(date +%s)
mkdir -p "$OUT"

node data.mjs "$OUT/data.js"
node compile.mjs tester.dc.html runtime.js > "$OUT/app.full.js"
npx --yes esbuild "$OUT/app.full.js" --minify --charset=utf8 --outfile="$OUT/app.js" --log-level=warning
rm "$OUT/app.full.js"

# index.html = shell + the <helmet> block of tester.dc.html (fonts + CSS), with the version stamped in
node -e '
const fs=require("fs");
const dc=fs.readFileSync("tester.dc.html","utf8");
const helmet=dc.split("<helmet>")[1].split("</helmet>")[0].trim();
let s=fs.readFileSync("shell.html","utf8").replace("{{HELMET}}",helmet).split("{{V}}").join(process.argv[1]);
fs.writeFileSync(process.argv[2]+"/index.html",s);' "$V" "$OUT"
printf '%s' "$V" > "$OUT/version.txt"
echo "built $OUT (version $V)"

if [ "${1:-}" = "deploy" ]; then
  for d in .. ../m; do cp "$OUT"/{index.html,app.js,data.js,version.txt} "$d/"; done
  mkdir -p ../m/texts && cp ../texts/*.json ../m/texts/
  echo "copied to repo root and m/ — review, then git commit and push"
fi
