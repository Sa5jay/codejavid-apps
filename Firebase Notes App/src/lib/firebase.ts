
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCqvkaX3WS-QWW8aH8epxXilFsVrycxOSY",
  authDomain: "notesnest-208a9.firebaseapp.com",
  projectId: "notesnest-208a9",
  storageBucket: "notesnest-208a9.firebasestorage.app",
  messagingSenderId: "513190440817",
  appId: "1:513190440817:web:342ef88fc96e2ea29c90d0"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};