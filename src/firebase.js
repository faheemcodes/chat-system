// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDk-Le1KFV4QVHqhEBgvAetNt7rG2gBtlM",
  authDomain: "chat-system-b2663.firebaseapp.com",
  projectId: "chat-system-b2663",
  storageBucket: "chat-system-b2663.firebasestorage.app",
  messagingSenderId: "116385025976",
  appId: "1:116385025976:web:1c68a9194e1c0c0ce5894d",
  measurementId: "G-6MC2MF2T5Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 2. Initialize and export Firestore database so other components can use it
export const db = getFirestore(app);
export const auth = getAuth(app);