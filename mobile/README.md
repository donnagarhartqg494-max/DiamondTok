# DiamondTok Mobile

Cross-platform iOS and Android app built with Expo + React Native.

## Run locally

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with Expo Go (where supported), or run on an iOS Simulator / Android Emulator.

## Build for iOS and Android

Install EAS CLI and sign in to an Expo account:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform all --profile preview
```

A production iOS build requires Apple Developer signing and App Store review. Android distribution requires the appropriate Android signing configuration.

## Current implementation

- Shared native app code for iOS and Android.
- Home feed UI with clearly labelled demo cards (not real TikTok videos).
- Search, create, inbox, and profile navigation placeholders.
- Theme selection: Night, Graphite, Light.
- Diamond Premium demo state (not a paid subscription).
- TikTok connection explainer placeholder.

## TikTok integration

The app does not collect TikTok passwords and does not imitate TikTok's sign-in screen. Real account connection must be implemented with TikTok's approved Login Kit / OAuth flow after the app is registered and approved in TikTok for Developers. Client secrets must remain on a trusted backend, never in this repository or a mobile bundle.

TikTok Login Kit does not grant unrestricted access to TikTok's private feed, messages, or all creator features. Only approved scopes and APIs can be used.

## Important

This is an initial native app scaffold, not a finished TikTok client. Real video playback, upload, social feed, messaging, backend accounts, paid subscriptions, and moderation still need their own approved services and implementation.