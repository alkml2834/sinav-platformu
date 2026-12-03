
// SINAV+ - Kullanıcı Kimlik Doğrulama Sistemi

const auth = window.supabaseClient.auth;

// Yeni hesap oluşturma
async function registerUser(email, password, fullName, username) {
  const { data, error } = await auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        full_name: fullName,
        username: username
      }
    }
  });

  if (error) throw error;
  return data;
}

// Kullanıcı girişi
async function loginUser(email, password) {
  const { data, error } = await auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) throw error;

  return data;
}

// Oturumu kapatma
async function logoutUser() {
  const { error } = await auth.signOut();

  if (error) throw error;
}

// Giriş yapan kullanıcıyı bulma
async function getCurrentUser() {
  const { data, error } = await auth.getUser();

  if (error) throw error;

  return data.user;
}

// Oturum değişikliklerini takip etme
auth.onAuthStateChange((event, session) => {
  console.log("SINAV+ oturum durumu:", event);
  console.log("Kullanıcı:", session?.user?.email || "Giriş yapılmamış");
});

// Fonksiyonları diğer dosyalara aç
window.SINAV_AUTH = {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser
};

console.log("SINAV+ üyelik sistemi hazır.");
    
