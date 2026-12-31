# Portofolio Mochamad Alfi Syahrin

Portofolio interaktif dengan arsitektur:
- **Frontend (FE):** GitHub Pages (`index.html` + `config.js`)
- **Backend (BE):** Google Apps Script Web App (`Code.gs`)
- **Database (DB):** Google Sheets (tab `Portfolio_Profile`, `Portfolio_Projects`, `Portfolio_Experience`, `Pesan_Masuk`, `SLA_Logs`)

> **Penting:** Gunakan Google Spreadsheet & project Apps Script **terpisah** khusus untuk portofolio publik ini. Jangan hubungkan ke Spreadsheet ID atau Web App URL milik **QA Command Center** internal.

## 1. Deploy Backend (Google Apps Script)

Spreadsheet database sudah terhubung ke **`Portofolio QA - Database`** (`DEFAULT_SPREADSHEET_ID` di `Code.gs` sudah diisi `1ttsXTsCxEHyBkqjyTJL2IYCVcejSM5k0wmsO4LEAbUU`).

1. Buka Google Spreadsheet **`Portofolio QA - Database`**.
2. Buka **Extensions → Apps Script**, lalu tempel isi file `Code.gs`.
3. *(Opsional)* Buka **Project Settings → Script Properties**, tambahkan:
   - `NOTIFY_EMAIL` = `syahrien32@gmail.com` *(jika ingin notifikasi email saat ada pesan masuk)*
4. Dari editor Apps Script, pilih dan jalankan fungsi **`setupPortfolioSheets`** sekali (untuk membuat seluruh tab dan header otomatis).
5. *(Opsional)* Jika mengisi `NOTIFY_EMAIL`, jalankan fungsi **`izinkanEmail`** sekali untuk memberi izin kirim email.
6. Klik **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
7. Salin URL Web App yang berakhiran `/exec`.

## 2. Hubungkan Konfigurasi Frontend

Buka `config.js`, lalu tempel URL Web App Anda:

```js
window.PORTFOLIO_CONFIG = {
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycb.../exec',
  ENABLE_REMOTE_DATA: true,
  ENABLE_REMOTE_SLA_LOG: false // ubah true jika ingin log simulator ikut disimpan ke Sheet
};
```

*(Selama `APPS_SCRIPT_URL` masih kosong `''`, portofolio tetap langsung jalan sempurna menampilkan seluruh data CV Anda.)*

## 3. Deploy Frontend (GitHub Pages)

1. Buat repository baru di GitHub (misal: `syahrien.github.io` atau `portfolio`).
2. Upload file:
   - `index.html`
   - `config.js`
   - `qa-command-center-demo.html` *(demo read-only QA Command Center)*
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)`
5. Simpan dan tunggu beberapa saat hingga URL GitHub Pages aktif.

## Catatan Keamanan & CORS

- Komunikasi FE → BE menggunakan `POST` dengan `Content-Type: text/plain;charset=utf-8` (pola yang sama seperti di QA Command Center Anda) agar tidak terblokir CORS preflight di GitHub Pages.
- Semua input yang ditulis ke Google Sheets diproses lewat `safeCellText_` (mencegah formula injection) dan `LockService`.
- Tidak ada kredensial, Spreadsheet ID internal, ataupun API key yang disimpan di frontend publik.
