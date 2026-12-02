
const SUPABASE_URL = "BURAYA_PROJECT_URL";
const SUPABASE_PUBLISHABLE_KEY = "BURAYA_PUBLISHABLE_KEY";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("SINAV+ veritabanı bağlantısı hazır.");
