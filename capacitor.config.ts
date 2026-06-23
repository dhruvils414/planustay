import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.planustay.app',
  appName: 'PlanuStay',
  // Capacitor packages the Next.js static export from ./out
  webDir: 'out',
  backgroundColor: '#0f172a',
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#4f46e5',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#4f46e5',
    },
    Keyboard: {
      resize: 'native',
    },
  },
  ios: {
    contentInset: 'always',
  },
}

export default config
