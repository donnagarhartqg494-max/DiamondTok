# 💎 DiamondTok

Mobile-first PWA prototype for Android and iOS.

## Current prototype
- Responsive short-video-style demo feed.
- Search, create, inbox and profile screens.
- Theme picker with accent colors and interface styles.
- Promo/update banner area.
- Local theme persistence and basic offline caching.

## Important
This is an independent prototype, not an official TikTok client and not affiliated with TikTok. The feed currently uses demo visuals. Accounts, likes, comments, uploads, recommendations, messaging and LIVE are not connected to a backend. Do not enter TikTok passwords or other credentials here.

## Run
Open `index.html` locally or deploy with GitHub Pages. On a phone, open the deployed Pages URL in Safari/Chrome and choose **Add to Home Screen / Install app**.

## Native builds
This PWA commit does not generate APK or IPA files. Native packaging, Android signing, and Apple signing/provisioning are separate steps. iOS distribution requires Apple signing and provisioning.

## GitHub Pages
The workflow in `.github/workflows/pages.yml` publishes the repository on pushes to `main`. In GitHub, set **Settings → Pages → Build and deployment → Source → GitHub Actions** if required.