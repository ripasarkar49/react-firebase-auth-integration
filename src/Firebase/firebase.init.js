// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCpqBFvlsmze_xoPWeeOrulA7iOyGnvlHY",
  authDomain: "react-fireabse-auth-94fc1.firebaseapp.com",
  projectId: "react-fireabse-auth-94fc1",
  storageBucket: "react-fireabse-auth-94fc1.firebasestorage.app",
  messagingSenderId: "745883033197",
  appId: "1:745883033197:web:5e13f03ed92580456ce964"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);