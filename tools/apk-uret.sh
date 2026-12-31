#!/usr/bin/env bash
# APK üretir (Gradle gerekmez): apk-uret.sh <build-tools> <android.jar> <anahtar.jks> <çıktı.apk> <sürüm no> <sürüm adı>
# Anahtar parolası ATLAS_ANAHTAR_PAROLA değişkeninden okunur. Güncellemeler aynı anahtarla imzalanmalıdır.
set -euo pipefail
BT=$1 AJ=$2 KS=$3 CIK=$4 NO=$5 AD=$6; KOK=$(cd "$(dirname "$0")/.." && pwd); G=$(mktemp -d); trap 'rm -rf "$G"' EXIT
mkdir -p "$G/assets/oyun" "$G/sinif" "$G/dex"
for d in index.html css js veri yazi; do [ -e "$KOK/$d" ] && cp -r "$KOK/$d" "$G/assets/oyun/"; done
"$BT/aapt2" compile --dir "$KOK/android/res" -o "$G/res.zip"
"$BT/aapt2" link -o "$G/a.apk" -I "$AJ" --manifest "$KOK/android/AndroidManifest.xml" --min-sdk-version 26 --target-sdk-version 34 --version-code "$NO" --version-name "$AD" -A "$G/assets" "$G/res.zip"
javac -nowarn -source 17 -target 17 -classpath "$AJ" -d "$G/sinif" $(find "$KOK/android/src" -name '*.java') 2>&1 | grep -vE 'JAVA_TOOL_OPTIONS|warning' || true
"$BT/d8" --release --min-api 26 --lib "$AJ" --output "$G/dex" $(find "$G/sinif" -name '*.class')
(cd "$G/dex" && zip -q "$G/a.apk" classes.dex)
"$BT/zipalign" -f 4 "$G/a.apk" "$G/b.apk"
"$BT/apksigner" sign --ks "$KS" --ks-pass env:ATLAS_ANAHTAR_PAROLA --out "$CIK" "$G/b.apk"
"$BT/apksigner" verify --verbose "$CIK" | head -5
