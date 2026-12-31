/**
 * Konfigurasi koneksi Frontend (GitHub Pages) -> Backend (Google Apps Script).
 *
 * PENTING:
 * - Gunakan project Apps Script TERPISAH khusus untuk portofolio publik ini.
 * - JANGAN tempel URL Web App atau Spreadsheet ID milik QA Command Center internal.
 * - Biarkan kosong ('') jika ingin menampilkan data statis bawaan dari CV terlebih dahulu.
 *
 * Contoh:
 * window.PORTFOLIO_CONFIG = {
 *   APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycb.../exec',
 *   ENABLE_REMOTE_DATA: true,
 *   ENABLE_REMOTE_SLA_LOG: false
 * };
 */
window.PORTFOLIO_CONFIG = {
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxdbttY26XIm_rsTvst2qnXO292Cn1DRF9_PtmbxlUVJgGrZ4VrEc5riE-rJqJkgcEn/exec',
  ENABLE_REMOTE_DATA: true,
  ENABLE_REMOTE_SLA_LOG: false
};
