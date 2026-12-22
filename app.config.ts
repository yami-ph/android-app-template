import type { ExpoConfig } from 'expo/config';

const appName = process.env.APP_NAME ?? 'MoonAI Starter';
const slug = process.env.APP_SLUG ?? 'moonai-starter';
const androidPackage = process.env.ANDROID_PACKAGE ?? 'ai.moonai.starter';
const scheme = process.env.APP_SCHEME ?? 'moonai-starter';

const config: ExpoConfig = {
  name: appName,
  slug,
  scheme,
  version: process.env.APP_VERSION ?? '1.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  android: {
    package: androidPackage,
    versionCode: Number(process.env.ANDROID_VERSION_CODE ?? '1'),
    adaptiveIcon: {
      backgroundColor: '#171D27',
    },
  },
  plugins: ['expo-router', 'expo-splash-screen'],
  experiments: {
    typedRoutes: true,
  },
};

export default config;
