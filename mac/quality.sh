#!/bin/bash
set -eu
node tools/quality-capture.mjs "$@"
APP=.build/Quality.app
mkdir -p "$APP/Contents/MacOS"
sed 's/extremes.bungee/extremes.test.quality/' mac/Info.plist > "$APP/Contents/Info.plist"
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -D QUALITY_TEST -target arm64-apple-macos13.0 mac/main.swift mac/motion-test.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
