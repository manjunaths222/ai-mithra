# TinyTalk AI Mithra

TinyTalk AI Mithra is a voice-first PWA for children ages 3 to 6. A child picks a buddy, chooses an animated world, speaks in English, hears warm replies, and earns stars and badges for daily practice.

## MVP features

- Voice-only chat loop using the browser Web Speech API.
- 57 switchable buddies across animals, story heroes, and parent-enabled Hindu divine characters.
- 15 animated background themes with independent switching.
- Fresh daily topic selection that avoids recent topics locally.
- Gentle correction patterns in the local fallback chat engine.
- Stars, streaks, word collection, and badges persisted locally.
- Parent dashboard with child profile settings and divine-category toggle.
- Optional Firebase Google sign-in when `VITE_FIREBASE_*` variables are configured.
- Optional cloud chat and TTS endpoints via `VITE_CHAT_ENDPOINT` and `VITE_TTS_ENDPOINT`.
- Installable PWA with offline shell caching.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Environment

Copy `.env.example` to `.env.local` and fill only what you need. The app works without environment variables in local fallback mode.

```bash
cp .env.example .env.local
```

## Deployment

This repo is configured for Vercel with `vercel.json`. The frontend builds to `dist`.
