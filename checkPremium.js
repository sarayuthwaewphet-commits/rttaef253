import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyXXXXX",
  authDomain: "memorymap-app.firebaseapp.com",
  projectId: "memorymap-app",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const user = localStorage.getItem("loggedInUser");
if (!user) {
  alert("กรุณาเข้าสู่ระบบก่อนค่ะ");
  window.location.href = "login.html";
}

async function checkPremium() {
  const snapshot = await getDocs(collection(db, "payments"));
  let found = false;
  snapshot.forEach((docSnap) => {
    const data = docSnap.data();
    if (data.user === user && data.status === "approved") {
      found = true;
    }
  });
  if (!found) {
    alert("❌ ยังไม่เป็นสมาชิก Premium");
    window.location.href = "payment.html";
  }
}

checkPremium();
