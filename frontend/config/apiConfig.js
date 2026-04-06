import { Platform } from 'react-native';

// Standard for Android Emulator: 10.0.2.2
// Standard for iOS Simulator: localhost
// For Real Device: Your machine's local IP (e.g., 192.168.1.x)
const DEV_URL = Platform.OS === 'android' ? 'http://10.0.2.2:5000' : 'http://localhost:5000';
const PROD_URL = 'https://your-app-backend.onrender.com'; // Replace with actual deployed URL

export const BASE_URL = __DEV__ ? DEV_URL : PROD_URL;
export const API_TIMEOUT = 10000;
