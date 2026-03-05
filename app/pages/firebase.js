import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDtFg6GcTlAeYwwWc28fvgwAdiFYGFLt9E",
  authDomain: "react267133876.firebaseapp.com",
  projectId: "react267133876",
  databaseURL: "https://react267133876-default-rtdb.asia-southeast1.firebasedatabase.app/",
  storageBucket: "react267133876.firebasestorage.app",
  messagingSenderId: "20368608826",
  appId: "1:20368608826:web:5ca359cf2327062d3b6f03",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
