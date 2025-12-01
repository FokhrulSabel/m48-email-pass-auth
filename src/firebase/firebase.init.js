// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB-0BjZ5-WX_Upe9CvO2CJ2duur7A3QgaU",
  authDomain: "m48-email-pass-auth.firebaseapp.com",
  projectId: "m48-email-pass-auth",
  storageBucket: "m48-email-pass-auth.firebasestorage.app",
  messagingSenderId: "148095497368",
  appId: "1:148095497368:web:402907fa15449e8cab4ced",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
