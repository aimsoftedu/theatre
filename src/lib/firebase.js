import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBQm2RrSYVemB56rdoZa0Ja521rSOV1XF4',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'edu-theatre.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'edu-theatre',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'edu-theatre.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '102615173229',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:102615173229:web:084ea38579308d36431764',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-41CNRMM7YB',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey !== 'your_firebase_api_key'
);

let app = null;
let auth = null;
let db = null;

if (isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };
