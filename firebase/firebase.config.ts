// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB3w_cVh6DDLf4fZj0oXO0l56Z6yGnJWI0",
  authDomain: "labfirebase-440be.firebaseapp.com",
  projectId: "labfirebase-440be",
  storageBucket: "labfirebase-440be.firebasestorage.app",
  messagingSenderId: "321635232424",
  appId: "1:321635232424:web:0ad0cff50cd659d417709d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db }