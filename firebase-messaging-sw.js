importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDzjnnYiNY9FhcFcMVncbRt2mHYDd75xWk",
  authDomain: "blognewsapp-d3c16.firebaseapp.com",
  projectId: "blognewsapp-d3c16",
  storageBucket: "blognewsapp-d3c16.firebasestorage.app",
  messagingSenderId: "892658367384",
  appId: "1:892658367384:web:4933d2d3cac30e60ee49ed"
});

const messaging = firebase.messaging();

// Handle background notifications
messaging.onBackgroundMessage((payload) => {
  console.log("Background message received:", payload);
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: "/icon.png"
  });
});