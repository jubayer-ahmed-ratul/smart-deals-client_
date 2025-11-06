// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAdIUreXiMqFhW7sqWqmu59qncMLN3kkbA",
  authDomain: "smart-deals1.firebaseapp.com",
  projectId: "smart-deals1",
  storageBucket: "smart-deals1.firebasestorage.app",
  messagingSenderId: "145859593475",
  appId: "1:145859593475:web:ff7a30c5302f85b4491536"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);