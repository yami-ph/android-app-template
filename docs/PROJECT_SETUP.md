# Project setup and customization

## Create an app from this template

Use GitHub's **Use this template** action to create a separate repository. Clone that repository and update the application identity before the first build.

| Variable | Default | Purpose |
|---|---|---|
| `APP_NAME` | MoonAI Starter | Launcher and app display name |
| `APP_SLUG` | moonai-starter | Expo project slug |
| `ANDROID_PACKAGE` | ai.moonai.starter | Unique Android application ID |
| `APP_SCHEME` | moonai-starter | Deep-link scheme |
| `APP_VERSION` | 1.0.0 | App version |
| `ANDROID_VERSION_CODE` | 1 | Android integer version |

These can be supplied to Expo commands as environment variables or set as defaults in `app.config.ts`. Every app must use its own unique Android package ID.

## Local Android build

Install Node.js 22 and a Java 17 development kit, then:

```sh
npm install
npm run check
npx expo prebuild --platform android
cd android
./gradlew assembleDebug
```

The APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Native functionality

The local module at `modules/moonai-core` is an intentionally small example:

- `expo-module.config.json` registers the Kotlin module.
- `android/build.gradle` configures its Android library.
- `MoonAiCoreModule.kt` exposes a native asynchronous function.
- `src/index.ts` provides a typed JavaScript API.

Add app-specific modules for services, databases, notifications, storage, and platform integrations. Keep native APIs typed and keep Android-specific responsibilities in Kotlin.

## Theme and branding

The starter follows Android's system light/dark appearance. Shared colors live in `src/theme/colors.ts`. Replace the placeholder home screen and add app-specific icons and splash artwork before release.

## CI and release safety

The included workflow builds an unsigned debug APK and uploads it as a ZIP artifact. Production signing should be configured separately with protected GitHub Actions secrets and a protected release environment. Never commit keystores or signing passwords.
