import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAoNri9CPEcewvmEIX2DPC-uHEMdmETO3E",
  authDomain: "week7-tanghaotian.firebaseapp.com",
  projectId: "week7-tanghaotian",
  storageBucket: "week7-tanghaotian.firebasestorage.app",
  messagingSenderId: "43871574425",
  appId: "1:43871574425:web:560725e459dc241675db08",
  measurementId: "G-QBBRLCQ3DC",
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
