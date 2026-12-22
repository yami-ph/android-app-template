import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';
import { getPlatformInfo, type PlatformInfo } from 'moonai-core';
import { colors } from '@/theme/colors';

export default function HomeScreen() {
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const palette = dark ? colors.dark : colors.light;
  const [platform, setPlatform] = useState<PlatformInfo | null>(null);

  useEffect(() => {
    getPlatformInfo().then(setPlatform).catch(() => setPlatform(null));
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <View style={[styles.mark, { backgroundColor: colors.brand }]}>
        <Text style={styles.markText}>m.</Text>
      </View>
      <Text style={[styles.eyebrow, { color: colors.brand }]}>MOON.AI ANDROID TEMPLATE</Text>
      <Text style={[styles.title, { color: palette.text }]}>Your next app starts here.</Text>
      <Text style={[styles.body, { color: palette.muted }]}>
        A clean Expo and Kotlin foundation. Replace this screen with your product experience.
      </Text>
      <View style={[styles.panel, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <Text style={[styles.panelTitle, { color: palette.text }]}>Native bridge</Text>
        <Text style={[styles.body, { color: palette.muted }]}>
          {platform ? `Connected · Android API ${platform.androidApiLevel}` : 'Checking Kotlin module…'}
        </Text>
      </View>
      <Text style={[styles.footer, { color: palette.muted }]}>Built with moon.ai</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
  mark: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  markText: { color: '#FFFFFF', fontSize: 30, fontWeight: '800' },
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 2, marginBottom: 12 },
  title: { fontSize: 30, lineHeight: 36, fontWeight: '800', textAlign: 'center', maxWidth: 320 },
  body: { fontSize: 15, lineHeight: 23, textAlign: 'center', marginTop: 12, maxWidth: 330 },
  panel: { width: '100%', borderWidth: 1, borderRadius: 18, padding: 18, marginTop: 32 },
  panelTitle: { fontSize: 15, fontWeight: '700', textAlign: 'center' },
  footer: { fontSize: 12, marginTop: 42 },
});
