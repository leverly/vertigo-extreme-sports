#!/bin/bash
set -eu
app=.build/FieldSmoke.app
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources/Game" .build/cache
sed 's/extremes.bungee/extremes.test.fieldsmoke/' mac/Info.plist > "$app/Contents/Info.plist"
cp -R dist/ "$app/Contents/Resources/Game/"
swiftc -module-cache-path .build/cache -D GAME_TEST -D FLIGHT_CLOCK -D BACKGROUND_TEST -target arm64-apple-macos13.0 mac/main.swift mac/field-smoke.swift -o "$app/Contents/MacOS/Vertigo"
codesign --force --sign - "$app"
