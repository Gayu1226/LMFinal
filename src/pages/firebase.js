// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
const analytics = getAnalytics(app);