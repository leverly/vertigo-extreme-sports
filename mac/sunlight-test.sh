#!/bin/bash
set -eu
node tools/sunlight-review.mjs "$@"
APP=.build/LightTest.app
mkdir -p "$APP/Contents/MacOS"
sed 's/extremes.bungee/extremes.test.sunlight/' mac/Info.plist > "$APP/Contents/Info.plist"
swiftc -module-cache-path .build/cache -D GAME_TEST -target arm64-apple-macos13.0 mac/main.swift mac/sunlight-test.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
