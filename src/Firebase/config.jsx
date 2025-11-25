import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDQwvS8tZhmTylwz6HReTZy7_b6wGeI0g4",
  authDomain: "prova2-57920.firebaseapp.com",
  projectId: "prova2-57920",
  storageBucket: "prova2-57920.firebasestorage.app",
  messagingSenderId: "1046637693348",
  appId: "1:1046637693348:web:15c5dea23251b740bf9931"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
