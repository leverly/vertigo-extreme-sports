#!/bin/bash
set -eu
APP=.build/SnowSmoke.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/snowboard
sed 's/extremes.bungee/extremes.test.snowboard/' VERTIGO.app/Contents/Info.plist > "$APP/Contents/Info.plist"
cp -R VERTIGO.app/Contents/Resources/Game/ "$APP/Contents/Resources/Game/"
node --input-type=module > "$APP/Contents/Resources/inputs.json" <<'JS'
import {slopes} from './src/snowboard/run.js'
import {rideSnow} from './tools/snowboard-driver.mjs'
console.log(JSON.stringify(slopes.map(site=>{
 const {s,actions,events}=rideSnow(site,1,12)
 const jump=events.filter(e=>e[2]==='强力起跳')[site.rank===1?0:1][0]
 return {actions,points:s.points,jump:Math.round(jump*10),name:site.name,id:site.id,finish:site.length}
})))
JS
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -D FLIGHT_CLOCK -target arm64-apple-macos13.0 mac/main.swift mac/snowboard-smoke.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr VERTIGO.app/Contents/Resources/Game "$APP/Contents/Resources/Game"
