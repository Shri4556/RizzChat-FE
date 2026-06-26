// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAp65xUgslDhzTQss5FJHWWBwqnuixFNbY",
  authDomain: "auth-27106.firebaseapp.com",
  projectId: "auth-27106",
  storageBucket: "auth-27106.firebasestorage.app",
  messagingSenderId: "425762651759",
  appId: "1:425762651759:web:82ba47405e64f86da9179a",
  measurementId: "G-KJH0HTT1RS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;