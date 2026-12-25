#!/bin/bash
set -eu
APP=.build/KayakSmoke.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/kayak
sed 's/extremes.bungee/extremes.test.kayak/' mac/Info.plist > "$APP/Contents/Info.plist"
cp -R VERTIGO.app/Contents/Resources/Game/ "$APP/Contents/Resources/Game/"
node --input-type=module > "$APP/Contents/Resources/inputs.json" <<'JS'
import {passages,kayakScore} from './src/kayak/paddle.js'
import {crossPassage} from './tools/kayak-driver.mjs'
console.log(JSON.stringify(passages.map(t=>{
 const {s,actions}=crossPassage(t,24,12)
 return {...kayakScore(s),actions:actions.filter(([n])=>n%12===0),name:t.name,id:t.id,finish:t.length}
})))
JS
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -D FLIGHT_CLOCK -target arm64-apple-macos13.0 mac/main.swift mac/kayak-smoke.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr VERTIGO.app/Contents/Resources/Game "$APP/Contents/Resources/Game"
