#!/bin/bash
set -eu
APP=.build/FieldCheck.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game"
sed 's/extremes.bungee/extremes.test.field/' mac/Info.plist > "$APP/Contents/Info.plist"
cp -R VERTIGO.app/Contents/Resources/Game/ "$APP/Contents/Resources/Game/"
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -target arm64-apple-macos13.0 mac/main.swift mac/field-check.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr VERTIGO.app/Contents/Resources/Game "$APP/Contents/Resources/Game"
