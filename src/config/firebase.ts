import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGTaiivDC6zRcEOMbs7yiUF5hPFrXq4Ps",
  authDomain: "v2g-project-4363d.firebaseapp.com",
  projectId: "v2g-project-4363d",
  storageBucket: "v2g-project-4363d.firebasestorage.app",
  messagingSenderId: "637055460551",
  appId: "1:637055460551:web:21c947b6043fa0c7ef4ae2",
  measurementId: "G-JKNSZJFMKW"
};

const app = initializeApp(firebaseConfig);

// ✅ Auth
export const auth = getAuth(app);

// ✅ Firestore (database)
export const db = getFirestore(app);

// ✅ Google login provider
export const googleProvider = new GoogleAuthProvider();



