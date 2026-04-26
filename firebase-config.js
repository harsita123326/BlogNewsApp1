import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getMessaging, getToken, onMessage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyDzjnnYiNY9FhcFcMVncbRt2mHYDd75xWk",
  authDomain: "blognewsapp-d3c16.firebaseapp.com",
  projectId: "blognewsapp-d3c16",
  storageBucket: "blognewsapp-d3c16.firebasestorage.app",
  messagingSenderId: "892658367384",
  appId: "1:892658367384:web:4933d2d3cac30e60ee49ed"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const messaging = getMessaging(app);
export const analytics = getAnalytics(app);
export { getToken, onMessage, logEvent };