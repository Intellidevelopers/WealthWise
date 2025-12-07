import { initializeApp } from "firebase/app";
import { getAnalytics, Analytics, logEvent } from "firebase/analytics";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyCW5BRwAJEPoZU7i4yGz4ctfhLGr5mUxf0",
  authDomain: "wealthwise-59c9a.firebaseapp.com",
  projectId: "wealthwise-59c9a",
  storageBucket: "wealthwise-59c9a.appspot.com",
  messagingSenderId: "208141291948",
  appId: "1:208141291948:web:273e75217e0edf800c6a09",
  measurementId: "G-G5QBMJ665D"
};

const app = initializeApp(firebaseConfig);

// Analytics instance (Web Only)
let analytics: Analytics | null = null;

if (Platform.OS === "web") {
  try {
    analytics = getAnalytics(app);
  } catch (e) {
    console.warn("Analytics failed:", e);
  }
}

// helper wrapper to avoid repeating null checks
export const logAnalyticsEvent = (
  event: string,
  params?: Record<string, any>
) => {
  if (analytics) {
    logEvent(analytics, event, params);
  }
};

export { analytics };
