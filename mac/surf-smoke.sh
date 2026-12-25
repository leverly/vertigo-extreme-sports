#!/bin/bash
set -eu
APP=.build/SurfSmoke.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/surf
sed 's/extremes.bungee/extremes.test.surf/' mac/Info.plist > "$APP/Contents/Info.plist"
cp -R dist/ "$APP/Contents/Resources/Game/"
node --input-type=module > "$APP/Contents/Resources/inputs.json" <<'JS'
import {breaks} from './src/surf/swell.js'
import {rideWave} from './tools/surf-driver.mjs'
console.log(JSON.stringify(breaks.map((site,i)=>{
 const {s,actions,points}=rideWave(site,i,12)
 return {actions,points,id:site.id,name:site.name,length:site.length,passes:s.tubes}
})))
JS
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -D FLIGHT_CLOCK -target arm64-apple-macos13.0 mac/main.swift mac/surf-smoke.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr dist "$APP/Contents/Resources/Game"
