// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAiZ4dXoRAwhx5Y1ohFqziBGATkhi_xj1s",
  authDomain: "learneasy-e9006.firebaseapp.com",
  projectId: "learneasy-e9006",
  storageBucket: "learneasy-e9006.firebasestorage.app",
  messagingSenderId: "578776187245",
  appId: "1:578776187245:web:4249d5717806fe7cb6da64",
  measurementId: "G-3YTZD76LQV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, analytics, auth };
