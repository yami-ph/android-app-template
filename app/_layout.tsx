import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { colors } from '@/theme/colors';

export default function RootLayout() {
  const scheme = useColorScheme();
  const dark = scheme === 'dark';

  return (
    <>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: dark ? colors.dark.surface : colors.light.surface },
          headerTintColor: dark ? colors.dark.text : colors.light.text,
          contentStyle: { backgroundColor: dark ? colors.dark.background : colors.light.background },
        }}
      />
    </>
  );
}
