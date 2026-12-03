
/* =================================
   SINAV+ | JAVASCRIPT
================================= */

// Sayfa yüklendiğinde çalışır
document.addEventListener("DOMContentLoaded", () => {

  console.log("SINAV+ sistemi başlatıldı.");

  // Başlangıç butonu
  const startButton = document.querySelector(".start");

  if (startButton) {
    startButton.addEventListener("click", () => {
      document.querySelector("#ozellikler")
        .scrollIntoView({ behavior: "smooth" });
    });
  }

  // Giriş butonu
  const loginButton = document.querySelector(".login");

  if (loginButton) {
    loginButton.addEventListener("click", () => {
  window.location.href = "giris.html";
});
  }

  // Sistem durumu
  console.log("SINAV+ hazır.");
});
 // SINAV+ Kullanıcı Durumu

async function updateUserArea() {
  const userArea = document.getElementById("user-area");

  if (!userArea || !window.SINAV_AUTH) return;

  try {
    const user = await window.SINAV_AUTH.getCurrentUser();

    if (user) {
      userArea.innerHTML = `
        <span class="user-email">${user.email}</span>
        <button id="logout-btn" class="login">Çıkış Yap</button>
      `;

      document.getElementById("logout-btn").addEventListener("click", async () => {
        await window.SINAV_AUTH.logoutUser();
        window.location.reload();
      });
    }
  } catch (error) {
    console.error("Kullanıcı kontrol hatası:", error);
  }
}

document.addEventListener("DOMContentLoaded", updateUserArea);     
