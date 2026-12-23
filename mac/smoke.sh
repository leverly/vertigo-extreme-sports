#!/bin/bash
set -eu
TEST=smoke
if [ "${1:-}" = flight ]; then TEST=flight-smoke; fi
APP=.build/Smoke.app
if [ "${1:-}" = skydive ]; then TEST=skydive-smoke; APP=.build/SkySmoke.app; fi
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game"
DOMAIN=extremes.test
if [ "$TEST" = skydive-smoke ]; then DOMAIN=extremes.test.skydive; fi
sed "s/extremes.bungee/$DOMAIN/" mac/Info.plist > "$APP/Contents/Info.plist"
cp -R dist/ "$APP/Contents/Resources/Game/"
swiftc -module-cache-path .build/cache -D GAME_TEST -target arm64-apple-macos13.0 mac/main.swift "mac/$TEST.swift" -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
