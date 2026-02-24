const usernameSpan = document.getElementById("username");
const emailSpan = document.getElementById("email");
const roleSpan = document.getElementById("role");
const logoutBtn = document.getElementById("logoutBtn");
const messageDiv = document.getElementById("message");
const adminBtn = document.getElementById("adminBtn");
const adminMessage = document.getElementById("adminMessage");

const API_URL = "http://localhost:5000/api/auth";


const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "index.html";
}


const getUserInfo = async () => {
  try {
    const res = await fetch(`${API_URL}/me`, {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await res.json();

    if (res.ok) {
      usernameSpan.textContent = data.user.username;
      emailSpan.textContent = data.user.email;
      roleSpan.textContent = data.user.role;

      
      if (data.user.role === "admin") {
        adminBtn.style.display = "block";
      }
    } else {
      messageDiv.textContent = data.message;
      if (res.status === 401) {
        localStorage.removeItem("token");
        setTimeout(() => window.location.href = "index.html", 1500);
      }
    }
  } catch (err) {
    messageDiv.textContent = "Error en la conexión";
  }
};

adminBtn.addEventListener("click", async () => {
  try {
    const res = await fetch(`${API_URL}/admin`, {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await res.json();
    adminMessage.textContent = data.message || data.error || "";
  } catch (err) {
    adminMessage.textContent = "Error en la conexión";
  }
});


logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "index.html";
});

getUserInfo();