// ============================================================================
// MEDITATION ATTENDANCE PWA — SINGLE CONFIG FILE (config.js)
// केवल यहाँ अपना Google Apps Script Web App URL (/exec) पेस्ट करें।
// यह फ़ाइल index.html और admin.html दोनों में अपने-आप काम करेगी।
// ============================================================================
window.APP_CONFIG = {
  PRIMARY_API_URL: "https://script.google.com/macros/s/AKfycbw3iTDjti2elnRdswAp5l8-oVQ9AQ9lk9WkVDI1emEwgWi6-TYnFLurTermtECqDj-o/exec",
  BACKUP_API_URL: "", // वैकल्पिक: बैकअप Gmail वाला Apps Script /exec लिंक (Point 19 Auto-Failover)
  AUDIO_BASE_URL: "./audio/", // GitHub Pages / Cloudflare Pages पर 50 MP3 फ़ाइलों का फ़ोल्डर (Point 28)
  ADMIN_PASSKEY: "admin123", // Admin ऐप खोलने के लिए सरल पासकोड (आप इसे बदल सकते हैं)
  APP_VERSION: "v40.0"
};
