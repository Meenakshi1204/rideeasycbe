import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCDhnBrodIhBQ48CUOK_2ziCSdW8k2xbZs",
    authDomain: "rideeasycbe.firebaseapp.com",
    projectId: "rideeasycbe",
    storageBucket: "rideeasycbe.firebasestorage.app",
    messagingSenderId: "365301149034",
    appId: "1:365301149034:web:30acb19c58f9a493474913",
    measurementId: "G-TC8MBNH9Z2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

export default app;
