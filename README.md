# StudyHub

A beginner-friendly study web app for learning **programming**, **aptitude/DSA**, and **English** (with an AI tutor). Built with React, TypeScript, Vite, Tailwind CSS, and Freebuff auth. Supports PWA install, offline use, progress tracking, streaks, reminders, and a Pomodoro focus timer. Progress syncs across devices via Freebuff login (manual sync code fallback included).

## Features

- **Learn Programming** – Python, JavaScript, Java, C++, C, Go with topic-by-topic lessons.
- **Aptitude Practice** – Quant, ratio, speed, profit/loss, series, probability with explanations.
- **DSA Practice** – Classic problems (Two Sum, Binary Search, DP, etc.) with hints and solutions.
- **English Learning** – Listening passages with comprehension quizzes + AI chat tutor with voice input.
- **Progress & Streaks** – Daily visit streaks, lesson/quiz/DSA/English counters.
- **Reminders** – Daily study notification at a chosen time.
- **Focus Timer** – Pomodoro (25/5/15) with session tracking.
- **Cloud Sync** – Automatic sync across devices via Freebuff email login; manual sync code fallback.
- **PWA** – Installable, works offline (AI tutor falls back to built-in replies).
- **Light/Dark theme** – Toggle in the sidebar/top bar.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- react-router-dom
- lucide-react
- @freebuff/auth (Freebuff email login)
- Service Worker + Web App Manifest (PWA)

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:3000`.

### Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  App.tsx            # routes, nav, offline banner, reminder scheduler
  main.tsx
  ThemeContext.tsx
  index.css
  components/
  data/              # aptitude, dsa, english, languages content
  lib/               # progress tracking, cloud sync client
  pages/             # Home, Learn, Aptitude, DSA, English, Focus
public/              # PWA icons, favicon, manifest
```

## Cloud Sync & Auth

Progress is stored locally and synced to a Cloudflare D1 database keyed by the signed-in user's `sub` (Freebuff OIDC). A manual sync code is also supported as a fallback. See `site-worker.js` (backend) and `src/lib/sync.ts`.

## Deployment

The app is deployed as a Freebuff Site (Cloudflare Worker). `site-manifest.json` describes the deployment; `site-worker.js` is the auth-wrapped Worker with D1 progress endpoints.

## Live Links

- **Web app (Freebuff):** https://studyhub-7pu6f7.freebuff.site
- **Web app (Vercel):** https://studyhub-three-beta.vercel.app
- **Android APK (latest build 75):** https://github.com/codewithyogeshh/studyhub/releases/download/debug-75/app-debug.apk
- **Source code:** https://github.com/codewithyogeshh/studyhub

## License

MIT


## Capacitor (Android APK)

Prerequisites: Android Studio with SDK, JDK 17.

```bash
npm install
npm run build
npx cap sync android
npm run cap:android   # opens Android Studio
```

Then in Android Studio: Build → Build APK(s).

Service worker excludes /auth routes to avoid caching sign-in.
