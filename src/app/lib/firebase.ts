import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCSi8XKasI-8ZxwAkCkyjynwYJwHti1WLw",
  authDomain: "miloniya-tech-store-bc7f8.firebaseapp.com",
  projectId: "miloniya-tech-store-bc7f8",
  storageBucket: "miloniya-tech-store-bc7f8.firebasestorage.app",
  messagingSenderId: "620283781461",
  appId: "1:620283781461:web:447c241f2a90a600a10fdc",
  measurementId: "G-NXP94JFG64",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
