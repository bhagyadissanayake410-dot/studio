import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

// Check if all firebase config keys are present
const isConfigured = Object.values(firebaseConfig).every(val => val);

let app;
let auth;
let db;

if (isConfigured) {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
} else {
    console.warn("Firebase is not configured. Please check your environment variables.");
}

export { app, auth, db };
