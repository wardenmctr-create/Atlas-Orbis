#!/bin/bash
# Tüm harita hattı: harita-uret.sh <atlasVeri> <geoBoundaries> <çalışmaKlasörü> <mapshaper> <çıktı>
set -e
T=$(cd "$(dirname "$0")" && pwd)
node --max-old-space-size=12000 "$T/1-katmanlar.mjs" "$1" "$2" "$3"
export NODE_OPTIONS=--max-old-space-size=12000
"$4" -i "$3/atlas.json" snap -simplify interval=500 keep-shapes -o "$3/a.json" force
"$4" -i "$3/ilce.json" snap -simplify interval=700 keep-shapes -clean -o "$3/i.json" force
"$4" -i "$3/a.json" "$3/i.json" combine-files snap -union target='*' name=u -o "$3/u.json" force precision=0.0001 ndjson
node "$T/2-kademeler.mjs" "$1" "$3" "$5"
