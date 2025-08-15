import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.actionhcare.policecare',
  appName: 'policecare',
  webDir: 'www',
  bundledWebRuntime: false,
  plugins: {
    SplashScreen: {
      launchShowDuration: 5000, // Show for 5 seconds
      androidSplashResourceName: "splash",
    }
  },
  server: {
    allowNavigation: ['*']
  }
};

export default config;
