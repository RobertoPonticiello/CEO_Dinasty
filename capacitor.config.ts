import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dynastyceo.app',
  appName: 'Dynasty CEO',
  webDir: 'dist',
  bundledWebRuntime: false,
  backgroundColor: '#0A0B14',
  ios: {
    contentInset: 'always',
    backgroundColor: '#0A0B14',
  },
  android: {
    backgroundColor: '#0A0B14',
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
