#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
root="$PWD"
stage=$(mktemp -d "$root/.hostinger-XXXXXX")
trap 'rm -rf "$stage"' EXIT
cp -R app components content lib public package.json pnpm-lock.yaml next.config.ts tsconfig.json postcss.config.mjs "$stage"
cd "$stage"
rm -rf app/api
export NEXT_PUBLIC_HOSTINGER_STATIC=1 NEXT_TELEMETRY_DISABLED=1
pnpm exec next build --webpack
cp "$root/scripts/hostinger.htaccess" out/.htaccess
cd out
zip -q -r "$stage/hostinger.zip" .
mv "$stage/hostinger.zip" "$root/hostinger.zip"
