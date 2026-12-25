#!/bin/bash
set -eu
APP=.build/GPSmoke.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/f1
sed 's/extremes.bungee/extremes.test.gp/' VERTIGO.app/Contents/Info.plist > "$APP/Contents/Info.plist"
cp -R VERTIGO.app/Contents/Resources/Game/ "$APP/Contents/Resources/Game/"
node --input-type=module > "$APP/Contents/Resources/inputs.json" <<'JS'
import {circuits} from './src/f1/circuits.js'
import {elapsed} from './src/f1/race.js'
import {driveGP} from './tools/f1-driver.mjs'
console.log(JSON.stringify(circuits.map(t=>{
 const {s,actions}=driveGP(t,12)
 return {actions,time:elapsed(s).toFixed(2),name:t.name,id:t.id,finish:t.length}
})))
JS
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -D FLIGHT_CLOCK -target arm64-apple-macos13.0 mac/main.swift mac/f1-smoke.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr VERTIGO.app/Contents/Resources/Game "$APP/Contents/Resources/Game"
