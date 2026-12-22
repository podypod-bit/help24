#!/usr/bin/env bash
# Build the web version of the app and copy it to ../public/app
# Expo puts fonts under assets/node_modules/, which git ignores — rename that folder to assets/lib/.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist
npx expo export --platform web
mv dist/assets/node_modules dist/assets/lib
grep -rl "/app/assets/node_modules/" dist/_expo | xargs sed -i 's#/app/assets/node_modules/#/app/assets/lib/#g'
rm -f dist/metadata.json

# Make /app installable on the home screen (Android "ติดตั้งแอป", iPhone "เพิ่มไปยังหน้าจอโฮม")
cat > dist/manifest.webmanifest <<'JSON'
{
  "id": "/app/",
  "name": "Help24 — ช่วยเหลือฉุกเฉิน 24 ชม.",
  "short_name": "Help24",
  "description": "แจ้งเหตุ ส่งพิกัดถึงครอบครัว หาหน่วยงานใกล้ตัว และคู่มือรับมือเหตุฉุกเฉิน",
  "lang": "th",
  "start_url": "/app/",
  "scope": "/app/",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#FFF6E3",
  "theme_color": "#FFC845",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
JSON
HEAD_TAGS='<link rel="manifest" href="/app/manifest.webmanifest"/><meta name="theme-color" content="#FFC845"/><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png"/><meta name="apple-mobile-web-app-capable" content="yes"/><meta name="mobile-web-app-capable" content="yes"/><meta name="apple-mobile-web-app-title" content="Help24"/><meta name="apple-mobile-web-app-status-bar-style" content="default"/>'
SW_TAG='<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(function(){});</script>'
python3 - "$HEAD_TAGS" "$SW_TAG" <<'PY'
import sys
p = "dist/index.html"; s = open(p, encoding="utf-8").read()
s = s.replace("</head>", sys.argv[1] + "</head>", 1).replace("</body>", sys.argv[2] + "</body>", 1)
open(p, "w", encoding="utf-8").write(s)
PY
rm -rf ../public/app && cp -r dist ../public/app
echo "Web build copied to public/app"
