#!/bin/bash
set -eu
APP="VERTIGO.app"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" .build
cp mac/Info.plist "$APP/Contents/Info.plist"
cp -R dist/ "$APP/Contents/Resources/Game/"
node mac/icon.mjs
cp .build/Vertigo.icns "$APP/Contents/Resources/Vertigo.icns"
swiftc -module-cache-path .build/cache -O -target arm64-apple-macos13.0 mac/main.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
codesign --verify --deep --strict --verbose=2 "$APP"
