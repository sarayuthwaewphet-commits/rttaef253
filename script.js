// บันทึกข้อมูลสมัครสมาชิก
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  // สมัครสมาชิก
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!username || !password) return alert("กรุณากรอกข้อมูลให้ครบ");

      const users = JSON.parse(localStorage.getItem("users")) || {};

      if (users[username]) {
        alert("ชื่อผู้ใช้นี้มีอยู่แล้ว");
      } else {
        users[username] = password;
        localStorage.setItem("users", JSON.stringify(users));
        alert("สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ");
        window.location.href = "login.html";
      }
    });
  }

  // เข้าสู่ระบบ
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      const users = JSON.parse(localStorage.getItem("users")) || {};

      if (users[username] && users[username] === password) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "home.html";
      } else {
        alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
      }
    });
  }
});
// ข้อความที่จะพิมพ์ทีละตัว
const welcomeText = "ยินดีตอนรับสู่แผนที่แห่งความทรงจำ";
const displayElement = document.getElementById("welcome"); // ต้องมี <span id="welcome"></span> ใน HTML
let index = 0;

function typeWriter() {
  if (index < welcomeText.length) {
    displayElement.innerHTML += welcomeText.charAt(index);
    index++;
    setTimeout(typeWriter, 100); // ปรับความเร็วได้
  }
}

// เรียกใช้ฟังก์ชันตอนโหลดหน้าเว็บ
window.addEventListener("load", typeWriter);
