#!/bin/bash
set -eu
# Run with --wingsuit. Application resources come from the current signed release.
APP=.build/WingClock.app
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/Game" production/flight
sed 's/extremes.bungee/extremes.test.wingclock/' VERTIGO.app/Contents/Info.plist > "$APP/Contents/Info.plist"
cp -R VERTIGO.app/Contents/Resources/Game/ "$APP/Contents/Resources/Game/"
swiftc -module-cache-path .build/cache -D GAME_TEST -D FLIGHT_CLOCK -target arm64-apple-macos13.0 mac/main.swift mac/flight-clock.swift -o "$APP/Contents/MacOS/Vertigo"
codesign --force --sign - "$APP"
diff -qr VERTIGO.app/Contents/Resources/Game "$APP/Contents/Resources/Game"
