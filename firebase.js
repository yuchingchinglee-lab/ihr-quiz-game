import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
 getDatabase,
 ref,
 get,
 set,
 update,
 onValue,
 runTransaction,
 remove
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB6avj5p6NWVf3nPg837j1qVW3X5v8BqlY",
  authDomain: "q2-35d23.firebaseapp.com",
  databaseURL: "https://q2-35d23-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "q2-35d23",
  storageBucket: "q2-35d23.firebasestorage.app",
  messagingSenderId: "887047490202",
  appId: "1:887047490202:web:7965b73c351eb785766d23",
  measurementId: "G-EW471KXMMQ"
};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

export {
 db,
 ref,
 get,
 set,
 update,
 onValue,
 runTransaction,
 remove
};