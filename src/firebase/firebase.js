import { initializeApp } from "firebase/app";
import { getDatabase, ref, get } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyBtfG22rOB6AkbVxze7zpGtMqfI_0Ht3y8",
    authDomain: "health-monitoring-c7731.firebaseapp.com",
    databaseURL: "https://health-monitoring-c7731-default-rtdb.firebaseio.com",
    projectId: "health-monitoring-c7731",
    storageBucket: "health-monitoring-c7731.firebasestorage.app",
    messagingSenderId: "948756765844",
    appId: "1:948756765844:web:acc2c6c082f25b7996a881"
  };


const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export async function fetchHealthData() {
  const snap = await get(ref(db, "/"));
  return snap.val();
}