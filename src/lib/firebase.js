import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBwZw1pX0W1or5HtvW-cffIdaCWxDhMCSY",
  authDomain: "student-productivity-app-71e98.firebaseapp.com",
  projectId: "student-productivity-app-71e98",
  storageBucket: "student-productivity-app-71e98.firebasestorage.app",
  messagingSenderId: "395693735522",
  appId: "1:395693735522:web:4b49f1df56f89f6088db3b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);