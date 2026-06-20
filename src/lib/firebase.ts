import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase Web config is safe to ship in client bundles (it identifies the
// project, it is not a secret). Env vars override the defaults when present.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'AIzaSyDcy2halMrhJzPgkzIGLiw9W2RfU2bfgM4',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'mangchung.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'mangchung',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'mangchung.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '678727029398',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '1:678727029398:web:224380368ce31b06d2a8b7',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
