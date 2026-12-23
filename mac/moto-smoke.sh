#!/bin/bash
set -eu
APP=.build/MotoSmoke.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/moto
sed 's/extremes.bungee/extremes.test.motocross/' VERTIGO.app/Contents/Info.plist > "$APP/Contents/Info.plist"
cp -R VERTIGO.app/Contents/Resources/Game/ "$APP/Contents/Resources/Game/"
node --input-type=module > "$APP/Contents/Resources/inputs.json" <<'JS'
import {trails} from './src/moto/ride.js'
import {driveStage} from './tools/moto-driver.mjs'
console.log(JSON.stringify(trails.map(t=>{
 const {s,actions}=driveStage(t,26)
 return {actions,time:s.t.toFixed(2),name:t.name,id:t.id,finish:t.length}
})))
JS
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -D FLIGHT_CLOCK -target arm64-apple-macos13.0 mac/main.swift mac/moto-smoke.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr VERTIGO.app/Contents/Resources/Game "$APP/Contents/Resources/Game"
