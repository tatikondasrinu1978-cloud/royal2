"use client";

import { FirebaseApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyAqB4Fx2g3urZjk-BOmdV6sflOAv2nYypI",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "royal-fancy-store-4137d.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "royal-fancy-store-4137d",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "royal-fancy-store-4137d.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "295671851376",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:295671851376:web:b02954b42c62d471e487b5"
};

export const firebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

function getClientApp(): FirebaseApp | null {
  if (!firebaseConfigured) return null;
  return getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
}

export const app = getClientApp();
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const storage = app ? getStorage(app) : null;
