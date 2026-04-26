import { messaging, getToken, onMessage } from "./firebase-config.js";
import { db } from "./firebase-config.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const VAPID_KEY = "BFhKuKvcf0l-NUAp81jtteDGvwo66t26PVy5bHSrLCYHUMuM_uROveyLZtKGyj2F7W0T7a6lowZMoEiwzXe_d4M"; // ← paste key from step 5.1

// Request permission and get FCM token
export async function requestNotificationPermission(userId) {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.log("Notification permission denied");
      return;
    }

    const token = await getToken(messaging, { vapidKey: VAPID_KEY });

    if (token) {
      // Save token to Firestore under the user's document
      await setDoc(doc(db, "users", userId), { fcmToken: token }, { merge: true });
      console.log("FCM Token saved:", token);
    }
  } catch (err) {
    console.error("FCM Error:", err);
  }
}

// Handle foreground notifications (when app is open)
export function listenForMessages() {
  onMessage(messaging, (payload) => {
    console.log("Foreground message:", payload);
    showToast(payload.notification.title, payload.notification.body);
  });
}

// Show a toast notification on screen
function showToast(title, body) {
  const toast = document.createElement("div");
  toast.style.cssText = `
    position: fixed; bottom: 24px; right: 24px;
    background: #1a73e8; color: white;
    padding: 16px 20px; border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    max-width: 300px; z-index: 9999;
    font-family: 'Segoe UI', sans-serif;
  `;
  toast.innerHTML = `<strong>${title}</strong><p style="margin:4px 0 0; font-size:13px;">${body}</p>`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 5000);
}