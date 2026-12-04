# Asas de Pedal — Wings over Brasil, 1926

A Pedal Power Games cadence-sensor flying game: pedal your Libélula biplane over Brazil and around the world.

## Files

- `game.html` — the whole game (also runs on its own in Chrome, using Web Bluetooth)
- `ble-shim.js` — routes the game's Bluetooth calls to the native Android Bluetooth LE plugin
- `build-web.js` — builds `www/` with the shim, three.js and the fonts bundled for offline play
- `patch-android.js` — landscape lock, Bluetooth permissions, fullscreen, screen always on, fixed signing key
- `debug.keystore` — signs every build with the same key so updates install over the old app
- `.github/workflows/build-apk.yml` — builds the APK on every push

## Getting the APK

Push a change (or run the workflow from the Actions tab), open the finished run, and download
`asas-de-pedal-debug-apk` from its Artifacts.

## Updating the game

Replace `game.html` with the new version and push. If the game's three.js or font links ever change,
update the matching lines in `build-web.js` (the build stops with a clear message if they don't match).
