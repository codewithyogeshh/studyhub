# StudyHub

A study web app for programming, aptitude/DSA, and English AI tutor.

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
