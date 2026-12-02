const env = import.meta.env || {};
const value = (key) => String(env[key] || '').trim();
const configured = (input) => Boolean(input && !input.startsWith('YOUR_') && input !== 'G-XXXXXXXXXX');

export const firebaseConfig = {
  apiKey: value('VITE_FIREBASE_API_KEY'),
  projectId: value('VITE_FIREBASE_PROJECT_ID'),
  appId: value('VITE_FIREBASE_APP_ID'),
  authDomain: value('VITE_FIREBASE_AUTH_DOMAIN'),
  measurementId: value('VITE_FIREBASE_MEASUREMENT_ID'),
};

export const leadsConfigured = configured(firebaseConfig.apiKey) && configured(firebaseConfig.projectId);
export const analyticsConfigured = configured(firebaseConfig.measurementId);
