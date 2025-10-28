// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCANUaELtU9zxD3k0l4_OsNjbtFQdAVuwM",
  authDomain: "pweb-lekflix.firebaseapp.com",
  projectId: "pweb-lekflix",
  storageBucket: "pweb-lekflix.firebasestorage.app",
  messagingSenderId: "519140125013",
  appId: "1:519140125013:web:6bc19da81c7637eb0aa7dc",
  measurementId: "G-MK893ZC046"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service

const auth = getAuth(app);

export { auth }