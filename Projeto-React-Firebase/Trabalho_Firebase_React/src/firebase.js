// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOgLMs32ojHLZY81FU3byvEMKuMDWK7JU",
  authDomain: "trabalho-firebase-react.firebaseapp.com",
  projectId: "trabalho-firebase-react",
  storageBucket: "trabalho-firebase-react.firebasestorage.app",
  messagingSenderId: "744647907272",
  appId: "1:744647907272:web:d67fdeb3d5e3f2829312fd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// auth
const auth = getAuth(app);

export { auth };
export default app;