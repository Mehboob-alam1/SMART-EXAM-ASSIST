import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// ⚠️ IMPORTANT: Replace with your Firebase credentials
// Go to https://console.firebase.google.com/ and create a new project
// Then go to Project Settings > Your apps > Web app to get these credentials
const firebaseConfig = {
  apiKey: "AIzaSyB64nUBjkbQnUe_ghptZgTN38GruyQjoVE",
  authDomain: "whocall-180d0.firebaseapp.com",
  databaseURL: "https://whocall-180d0-default-rtdb.firebaseio.com",
  projectId: "whocall-180d0",
  storageBucket: "whocall-180d0.firebasestorage.app",
  messagingSenderId: "253743568818",
  appId: "1:253743568818:web:e89f1d1877345f478976ab",
  measurementId: "G-09C43CSQ1H"
};

// Inizializza Firebase
const app = initializeApp(firebaseConfig);

// Inizializza i servizi
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

