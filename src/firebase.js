import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
} from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA574ID5c1civIj8wJ4_JKJpINnnhqQmLk",
  authDomain: "lastproject1-396cd.firebaseapp.com",
  projectId: "lastproject1-396cd",
  storageBucket: "lastproject1-396cd.firebasestorage.app",
  messagingSenderId: "512544271102",
  appId: "1:512544271102:web:dbffe2768eff2308bbd3af"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);