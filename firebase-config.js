const firebaseConfig = {
  apiKey: "AIzaSyCXJiW-yQtZ9eckv-wn2duX3F1EYWz_Pvo",
  authDomain: "web-app-d87a5.firebaseapp.com",
  projectId: "web-app-d87a5",
  storageBucket: "web-app-d87a5.firebasestorage.app",
  messagingSenderId: "628366156791",
  appId: "1:628366156791:web:1c864dc8f33291cf7cc4f2",
  measurementId: "G-6VR7R9Y4QQ"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Services
const db = firebase.firestore();
const auth = firebase.auth(); // Added for the Registration page