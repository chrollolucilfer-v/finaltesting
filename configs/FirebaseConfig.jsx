import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAawogavn94QRkuAeT1bQ1tEERNUd_jJk0",
  authDomain: "businessapp-73d04.firebaseapp.com",
  projectId: "businessapp-73d04",
  storageBucket: "businessapp-73d04.appspot.com", // ✅ FIXED
  messagingSenderId: "426917798451",
  appId: "1:426917798451:web:acc0445a50444ce96fb946"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);