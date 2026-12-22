# moon.ai Android App Template

A reusable starter for moon.ai Android applications built with Expo, React Native, TypeScript, and Kotlin native modules.

## Stack

- Expo SDK 58
- React Native 0.88.1 / React 19.3.1
- TypeScript and Expo Router
- Hermes and React Native New Architecture
- Kotlin local Expo module
- GitHub Actions Android debug APK builds

## Quick start

1. Create a new repository from this GitHub template.
2. Clone your new repository.
3. Set the app identity in `app.config.ts` using environment variables or edit its defaults:
   - `APP_NAME`
   - `APP_SLUG`
   - `ANDROID_PACKAGE`
   - `APP_SCHEME`
4. Install dependencies with `npm install`.
5. Run `npx expo prebuild --platform android`.
6. Run `npx expo run:android` from a development machine, or let GitHub Actions build the debug APK.

## Native module

The starter includes `modules/moonai-core`, a minimal Expo Modules API module demonstrating the Kotlin-to-TypeScript bridge. Put app-specific Android functionality in dedicated native modules rather than placing application logic in the template shell.

## GitHub Actions

Pushes and pull requests run type checking and build a debug APK. The APK is uploaded as a workflow artifact. No signing secrets are needed for debug builds.

## Branding

The template supplies a neutral moon.ai foundation. Apps should define their own name, application ID, icon, accent color, and product-specific UI. The default theme follows Android system appearance.

## Important

- Do not commit signing keys, passwords, local SDK paths, generated build directories, or machine-specific configuration.
- Use a unique Android application ID for every app.
- Keep database schemas, preferences, permissions, and native service contracts app-specific.
- A GitHub template creates a starting copy; it does not automatically sync future template changes into generated repositories.

See [docs/PROJECT_SETUP.md](docs/PROJECT_SETUP.md) for setup and customization guidance.
