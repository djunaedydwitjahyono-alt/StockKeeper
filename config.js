/**
 * KONFIGURASI DASHBOARD PUBLIK (NETLIFY)
 *
 * Ganti nilai GAS_WEB_APP_URL di bawah ini dengan URL Web App Google Apps Script Anda
 * yang berakhiran /exec (Deploy > Manage deployments > Web app URL).
 *
 * Pastikan di Apps Script:
 *   1. Fungsi doGet(e) sudah ditambahkan handler ?api=cargo dan ?api=map3d
 *      (lihat file gas-backend-update/doGet-snippet.gs)
 *   2. Deploy > Manage deployments > Edit > Version: New version
 *      - Execute as     : Me
 *      - Who has access : Anyone
 */
window.APP_CONFIG = {
  GAS_WEB_APP_URL: 'https://script.google.com/macros/s/AKfycby7-Xbe7hNtHdtfpGCG4A4qkEoHaQtNmHtOcKyjHO7O-0qDLp1tbws4NgeXhCl3OARtDg/exec',
  REFRESH_INTERVAL_MS: 20000
};
