
const SUPABASE_URL = "https://twugmmshssepvdowtjxi.supabase.com";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Earsgtx_7nvclfQvkTTZPA_LmBVex6S";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("SINAV+ veritabanı bağlantısı hazır.");
