# Boten Front for Android

**Source code:** https://github.com/GiladCD/BotenFrontIO (a fork of [OpenFront](https://github.com/openfrontio/OpenFrontIO), AGPL-3.0).


A full-screen app that joins a game hosted from the Boten Front desktop
app: a launcher page (type the host's address) plus a WebView showing the game.

## Getting the APK

Every push to `main` builds the app on GitHub (Actions tab). The finished file
appears under **Releases** as `BotenFront.apk`: tap it to download, then
open it to install (allow installing from that app the first time).
If a build fails, the log is posted as an issue.

New builds install over the old app: they share one signing key
(`keys/`, a hobby key, not a secret).

## Using it

- On the host PC: open the desktop app and press Host. It shows a local
  address (same Wi-Fi) and a public address (internet, port 9000 forwarded).
- In the app: type that address and press Join; port 9000 is added for you.
- In the game: Join Lobby with the lobby code, as on PC.

## Building on a PC instead

Open the folder in Android Studio and press Run. Without `keys/friends.keystore`
it signs with your PC's debug key.
