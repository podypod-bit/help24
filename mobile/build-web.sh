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
rm -rf ../public/app && cp -r dist ../public/app
echo "Web build copied to public/app"
