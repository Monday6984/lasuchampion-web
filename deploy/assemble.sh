#!/usr/bin/env bash
# Builds the folder that goes on the cPanel server:
#   <out>/app.js, <out>/package.json   (startup wrapper)
#   <out>/build/                        (Next.js standalone server + public + static files)
# Run from the repo root after `NEXT_OUTPUT=standalone pnpm build`.
set -euo pipefail
OUT="${1:-dist}"
rm -rf "$OUT" && mkdir -p "$OUT/build/.next"
cp deploy/app.js deploy/package.json "$OUT/"
cp -a .next/standalone/. "$OUT/build/"
cp -a .next/static "$OUT/build/.next/static"
cp -a public "$OUT/build/public"
# The server reads settings from ../.env (kept on the server); never ship local env files.
rm -f "$OUT"/build/.env "$OUT"/build/.env.*
echo "Assembled $(du -sh "$OUT" | cut -f1) in $OUT"
