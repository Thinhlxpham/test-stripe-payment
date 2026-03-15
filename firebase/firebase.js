// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCYDtLy3NnPfAHSF8UxxmdHdHqAugFFm7M",
  authDomain: "stripe-cc-78208.firebaseapp.com",
  projectId: "stripe-cc-78208",
  storageBucket: "stripe-cc-78208.firebasestorage.app",
  messagingSenderId: "1020906947557",
  appId: "1:1020906947557:web:c200a68a3575b684b7650c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const provider = new GoogleAuthProvider();
const db = getFirestore();

export { auth, provider, db };
