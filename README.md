# Stock Keeper Gudang — Dashboard Publik (Netlify + PWA)

Versi standalone **Dashboard Publik** yang siap di-upload ke GitHub, di-deploy ke Netlify, dan **bisa diinstal ke HP (Android & iPhone)** sebagai aplikasi full-screen (PWA) tanpa address bar.

## Isi Folder
- `index.html` — Halaman Dashboard Publik (terhubung live ke Apps Script via `fetch()`, sudah dilengkapi PWA meta tags & Service Worker).
- `manifest.json` — Konfigurasi PWA (nama aplikasi, mode `standalone`, warna tema, dan ikon).
- `sw.js` — Service Worker ringan agar Android Chrome menampilkan opsi **Instal aplikasi**.
- `icons/` — Ikon aplikasi (`icon-192.png`, `icon-512.png`, `icon-512-maskable.png`).
- `config.js` — File konfigurasi untuk menempel URL Web App Google Apps Script.
- `netlify.toml` — Konfigurasi build dan cache header untuk Netlify.
- `gas-backend-update/doGet-snippet.gs` — Potongan fungsi `doGet(e)` untuk ditambahkan ke `Code.gs` di Google Apps Script.

---

## Cara Deploy (3 Langkah)

### 1. Update `doGet(e)` di Google Apps Script
1. Buka proyek Google Apps Script Anda (`Code.gs`).
2. Ganti fungsi `doGet(e)` dengan kode di `gas-backend-update/doGet-snippet.gs`.
3. Simpan, lalu klik **Deploy > Manage deployments > ikon Pensil (Edit)** > **Version: New version** > **Deploy**.
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Salin **Web app URL** (berakhiran `/exec`).

### 2. Isi URL Web App di `config.js`
Buka `config.js` dan tempel URL `/exec`:
```js
window.APP_CONFIG = {
  GAS_WEB_APP_URL: 'https://script.google.com/macros/s/AKfycb.../exec',
  REFRESH_INTERVAL_MS: 20000
};
```

### 3. Upload ke GitHub & Deploy ke Netlify
1. Upload semua isi folder ini (termasuk folder `icons/`, `manifest.json`, `sw.js`, `index.html`, `config.js`, `netlify.toml`) ke root repository GitHub Anda.
2. Import repository ke Netlify (**Build command** kosong, **Publish directory** `.`).
3. Setelah live, buka URL Netlify dari HP:
   - **Android (Chrome):** Menu (⋮) > **Instal aplikasi** / **Tambahkan ke layar utama**.
   - **iPhone (Safari):** Tombol **Share** > **Tambah ke Layar Utama**.
