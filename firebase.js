import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyCjJ-V6A8IIKcgeIYmv8dTF8e-wn_i2U2g",
  authDomain: "winiko-music.firebaseapp.com",
  projectId: "winiko-music",
  storageBucket: "winiko-music.firebasestorage.app",
  messagingSenderId: "854285340923",
  appId: "1:854285340923:web:35dca9eb299a848946205e"
};

const app = initializeApp(firebaseConfig);
export default app;