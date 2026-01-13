import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  type Auth,
  onAuthStateChanged,
  type User
} from 'firebase/auth';
import {
  getFirestore,
  type Firestore,
  serverTimestamp
} from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (!app) {
    const apps = getApps();
    if (!apps.length) {
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
      const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
      const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
      const messagingSenderId = process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID;
      const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;

      if (!apiKey || !authDomain || !projectId || !storageBucket || !messagingSenderId || !appId) {
        throw new Error(
          'Firebase configuration is missing. Please create a .env.local file with the following variables:\n' +
          'NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key\n' +
          'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain\n' +
          'NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id\n' +
          'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket\n' +
          'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id\n' +
          'NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id\n\n' +
          'Get these values from Firebase Console > Project Settings > General > Your apps'
        );
      }

      app = initializeApp({
        apiKey,
        authDomain,
        projectId,
        storageBucket,
        messagingSenderId,
        appId
      });
    } else {
      app = apps[0]!;
    }
  }
  return app!;
}

export function getFirebaseAuth(): Auth {
  if (!auth) {
    auth = getAuth(getFirebaseApp());
  }
  return auth!;
}

export function getFirestoreDb(): Firestore {
  try {
    if (!db) {
      const app = getFirebaseApp();
      if (!app) {
        throw new Error('Firebase app not initialized. Check your Firebase configuration.');
      }
      db = getFirestore(app);
      if (!db) {
        throw new Error('Failed to initialize Firestore. Check your Firebase configuration.');
      }
    }
    return db;
  } catch (error: any) {
    console.error('Error initializing Firestore:', error);
    throw new Error(`Firestore initialization failed: ${error?.message || 'Unknown error'}`);
  }
}

export function getFirebaseStorage(): FirebaseStorage {
  if (!storage) {
    storage = getStorage(getFirebaseApp());
  }
  return storage!;
}

export { onAuthStateChanged, serverTimestamp, type User };

