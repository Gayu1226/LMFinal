// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider, OAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA6txJm507CYFdgtnMzQV5u5b5xTu_Eibw",
  authDomain: "busnow-7c62d.firebaseapp.com",
  projectId: "busnow-7c62d",
  storageBucket: "busnow-7c62d.firebasestorage.app",
  messagingSenderId: "708209029277",
  appId: "1:708209029277:web:6d7a43e38685613b0ee474",
  measurementId: "G-31T7Z6YX8X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth & social providers
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
export const microsoftProvider = new OAuthProvider("microsoft.com");

export default app;
