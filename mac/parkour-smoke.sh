#!/bin/bash
set -eu
APP=.build/ParkourSmoke.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/parkour/v2
sed 's/com.vertigo.extremes.bungee/com.vertigo.tests.parkour/' mac/Info.plist > "$APP/Contents/Info.plist"
cp -R dist/ "$APP/Contents/Resources/Game/"
mkdir -p .build/parkour
sed '/let controller = config.userContentController/a\
        prepareParkourTest(controller)
' mac/main.swift > .build/parkour/main.swift
swiftc -module-cache-path .build/cache -D GAME_TEST -target arm64-apple-macos13.0 .build/parkour/main.swift mac/parkour-smoke.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
