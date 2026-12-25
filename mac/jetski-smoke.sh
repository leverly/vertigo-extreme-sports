#!/bin/bash
set -eu
APP=.build/JetSmoke.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/jetski
sed 's/extremes.bungee/extremes.test.jetski/' VERTIGO.app/Contents/Info.plist > "$APP/Contents/Info.plist"
cp -R VERTIGO.app/Contents/Resources/Game/ "$APP/Contents/Resources/Game/"
node --input-type=module > "$APP/Contents/Resources/inputs.json" <<'JS'
import {seas,raceScore} from './src/jetski/race.js'
import {chase} from './tools/jetski-driver.mjs'
console.log(JSON.stringify(seas.map(t=>{
 const {s,actions}=chase(t)
 return {actions,points:raceScore(s).points,time:s.t,name:t.name,id:t.id,finish:t.length,flips:s.flips}
})))
JS
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -D FLIGHT_CLOCK -target arm64-apple-macos13.0 mac/main.swift mac/jetski-smoke.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr VERTIGO.app/Contents/Resources/Game "$APP/Contents/Resources/Game"
