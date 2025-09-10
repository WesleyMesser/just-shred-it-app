import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCbw5t84BTZ4boyc_a2JWel-WdS7W1cd40",
  authDomain: "just-shred-it.firebaseapp.com",
  projectId: "just-shred-it",
  storageBucket: "just-shred-it.firebasestorage.app",
  messagingSenderId: "210948635650",
  appId: "1:210948635650:web:875703555fbf8ebf807b1b",
  measurementId: "G-GWVNQ73480"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, db, analytics, auth };