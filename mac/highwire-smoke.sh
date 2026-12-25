#!/bin/bash
set -eu
APP=.build/HighWireSmoke.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/highwire
sed 's/extremes.bungee/extremes.test.highwire/' VERTIGO.app/Contents/Info.plist > "$APP/Contents/Info.plist"
cp -R VERTIGO.app/Contents/Resources/Game/ "$APP/Contents/Resources/Game/"
node --input-type=module > "$APP/Contents/Resources/inputs.json" <<'JS'
import {wires} from './src/highwire/walk.js'
import {crossing} from './tools/highwire-driver.mjs'
console.log(JSON.stringify(wires.map((site,i)=>({
 ...crossing(site,i,i),id:site.id,name:site.name,length:site.length
}))))
JS
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -D FLIGHT_CLOCK -target arm64-apple-macos13.0 mac/main.swift mac/highwire-smoke.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr VERTIGO.app/Contents/Resources/Game "$APP/Contents/Resources/Game"
