// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "crave-cart-6af3d.firebaseapp.com",
  projectId: "crave-cart-6af3d",
  storageBucket: "crave-cart-6af3d.firebasestorage.app",
  messagingSenderId: "957020399076",
  appId: "1:957020399076:web:6c06a49cdf247a92c9d3f1",
  measurementId: "G-71TE359RM5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)
// here we have initialzed an app and put all the functionalities of firebase in it and now we can access those functions through this app as for now we only need to access the authentication functionality
export {app, auth}