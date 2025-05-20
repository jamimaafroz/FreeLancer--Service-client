// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
//Danger
const firebaseConfig = {
  apiKey: "AIzaSyDLmuAgpmSoK6arHcAXWIycFViVCuTiyfw",
  authDomain: "freelancer-service-auth.firebaseapp.com",
  projectId: "freelancer-service-auth",
  storageBucket: "freelancer-service-auth.firebasestorage.app",
  messagingSenderId: "230956450846",
  appId: "1:230956450846:web:b55c4c8964349e56709a0f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
