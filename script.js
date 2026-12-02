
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
      alert("Üyelik sistemi yakında aktif olacak!");
    });
  }

  // Sistem durumu
  console.log("SINAV+ hazır.");
});
      
