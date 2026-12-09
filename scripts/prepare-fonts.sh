#!/usr/bin/env bash
set -euo pipefail

# Regenerates the web font files from gontserrat.zip.
# Requires: unzip, fonttools and brotli (`pip install fonttools brotli`).
# Run from the project root with:
#   PYFTSUBSET=pyftsubset bash scripts/prepare-fonts.sh

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ZIP="${1:-$ROOT/gontserrat.zip}"
OUT="$ROOT/public/fonts"
TMP="$(mktemp -d)"
PYFTSUBSET="${PYFTSUBSET:-pyftsubset}"

trap 'rm -rf "$TMP"' EXIT

unzip -q -o "$ZIP" -d "$TMP"
mkdir -p "$OUT"

for weight in Regular Medium SemiBold Bold ExtraBold; do
  "$PYFTSUBSET" "$TMP/Gontserrat-$weight.ttf" \
    --output-file="$OUT/Gontserrat-$weight.woff2" \
    --flavor=woff2 \
    --layout-features="*" \
    --unicodes="U+0000-024F,U+1E00-1EFF,U+2000-206F,U+20A0-20CF,U+2122,U+2190-21BB" \
    --name-IDs="*" \
    --name-languages="*"
done

cp "$TMP/OFL.txt" "$OUT/OFL.txt"

ls -lh "$OUT"
