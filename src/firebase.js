// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBfk3jsgpkz9P_EsXVs46fXl4U50k760c8",
  authDomain: "travelguides-5db7d.firebaseapp.com",
  databaseURL: "https://travelguides-5db7d-default-rtdb.firebaseio.com",
  projectId: "travelguides-5db7d",
  storageBucket: "travelguides-5db7d.appspot.com",
  messagingSenderId: "741467335843",
  appId: "1:741467335843:web:ad391dc92986ac978ee316",
  measurementId: "G-W3SN3VWDBE"
};

// Initialize Firebase once
const app = initializeApp(firebaseConfig);

// Export services
const auth = getAuth(app);
const database = getDatabase(app);
const storage = getStorage(app);
const db = getFirestore(app);

export { auth, database, storage, db };
