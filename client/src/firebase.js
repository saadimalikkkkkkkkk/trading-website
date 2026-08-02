import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCzpydmeLS-rnQpMkGLrOP_XhmvW6dYJn4",
  authDomain: "mikayl-trades.firebaseapp.com",
  projectId: "mikayl-trades",
  storageBucket: "mikayl-trades.firebasestorage.app",
  messagingSenderId: "673538113325",
  appId: "1:673538113325:web:79737b2c75261ef1c59da4",
  measurementId: "G-RKQNGQ6D8B",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);