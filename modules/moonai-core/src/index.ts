import { requireNativeModule } from 'expo-modules-core';

export type PlatformInfo = {
  platform: string;
  androidApiLevel: number;
};

type MoonAiCoreNative = {
  getPlatformInfo(): Promise<PlatformInfo>;
};

const NativeModule = requireNativeModule<MoonAiCoreNative>('MoonAiCore');

export function getPlatformInfo(): Promise<PlatformInfo> {
  return NativeModule.getPlatformInfo();
}
