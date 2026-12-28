# DiamondTok Mobile

Cross-platform iOS and Android app built with Expo + React Native.

## Run
```bash
cd mobile
npm install
npx expo start
```

## Build both platforms
```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform all --profile preview
```

## Working in this version
- Native iOS and Android app shell.
- Real video playback for a public sample clip using Expo Video.
- Pick a video from the device library and preview it.
- Add the selected clip to the local demo feed (not uploaded to a server).
- Search within the local demo feed.
- Likes and selected theme saved on the device.
- Night, Graphite and Light themes.
- Diamond Premium demo toggle.

## Still requires external setup
- Shared online feed and video uploads require a backend, storage bucket, moderation and content rules.
- TikTok Login Kit requires a registered/approved app in TikTok for Developers. The app must use the official OAuth flow; it must never ask for a TikTok password. Client secrets must stay on a trusted backend.
- TikTok Login Kit does not grant unrestricted access to TikTok's private feed, DMs or all creator features.
- Real subscriptions require Apple In-App Purchase and Google Play Billing, server-side receipt validation and store review. The current Premium switch is only a local demo.

This is an early development build, not a finished TikTok replacement. The sample clip is public test media, not TikTok content.
