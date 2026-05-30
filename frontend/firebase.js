// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "foodiemart-75cdb.firebaseapp.com",
  projectId: "foodiemart-75cdb",
  storageBucket: "foodiemart-75cdb.firebasestorage.app",
  messagingSenderId: "41765908432",
  appId: "1:41765908432:web:a86403f99ea9b47e8413d5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
export {app,auth}