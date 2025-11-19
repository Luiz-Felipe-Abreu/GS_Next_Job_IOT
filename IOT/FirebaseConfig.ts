import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAFPcoTl6q2HjcC-gkWxJW0mDBo6og9NH8",
  authDomain: "nextjob-9bbb0.firebaseapp.com",
  projectId: "nextjob-9bbb0",
  storageBucket: "nextjob-9bbb0.firebasestorage.app",
  messagingSenderId: "566527759955",
  appId: "1:566527759955:web:49fe701383793e318c58a6"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);