#!/bin/bash
set -eu
node tools/motion-review.mjs "$@"
APP=.build/MotionTest.app
mkdir -p "$APP/Contents/MacOS"
sed 's/extremes.bungee/extremes.test.motion/' mac/Info.plist > "$APP/Contents/Info.plist"
swiftc -module-cache-path .build/cache -D GAME_TEST -D BACKGROUND_TEST -target arm64-apple-macos13.0 mac/main.swift mac/motion-test.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
