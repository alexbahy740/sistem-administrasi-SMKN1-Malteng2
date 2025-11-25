# 📖 Panduan Deployment Lengkap

## Persiapan Awal

### 1. Siapkan Google Account
- Pastikan login dengan akun Google yang akan jadi owner aplikasi
- Akun ini harus punya akses ke Google Drive & Sheets

### 2. Buat Folder di Google Drive
1. Buka [drive.google.com](https://drive.google.com)
2. Klik **New → Folder**
3. Nama folder: `SMK_Documents`
4. Buka folder → copy ID dari URL
   ```
   https://drive.google.com/drive/folders/1ABC123def456GHI
                                           ^^^^^^^^^^^^^^^^
                                           Ini adalah FOLDER_ID
   ```

### 3. Setup Google Sheet
Spreadsheet sudah tersedia di:
```
https://docs.google.com/spreadsheets/d/1bz-PL5rTpEZxcZb5liPhHa7TY_OI-2C7u4CHn5jgbRo/
```

## Deployment Step-by-Step

### Step 1: Buka Google Apps Script
1. Buka browser (Chrome/Firefox)
2. Masuk ke [script.google.com](https://script.google.com)
3. Klik **New Project**

### Step 2: Setup Project
1. Rename project:
   - Klik "Untitled project"
   - Ketik: `SMK Document Management System`
   - Enter

### Step 3: Input Code Backend
1. Delete semua kode default di editor
2. Copy SEMUA isi `code.gs`
3. Paste ke editor
4. **PENTING - Update Line 3:**
   ```javascript
   const FOLDER_ID = 'YOUR_GOOGLE_DRIVE_FOLDER_ID';
   ```
   Ganti dengan folder ID yang sudah dicopy tadi

### Step 4: Buat File HTML
1. Klik **File → New → HTML file**
2. Nama file: `index` (TANPA .html)
3. Klik **OK**
4. Delete semua kode HTML default
5. Copy SEMUA isi `index.html`
6. Paste ke editor HTML
7. Save: **Ctrl+S** atau **File → Save all**

### Step 5: Deploy sebagai Web App
1. Klik **Deploy → New Deployment**
2. Klik ikon ⚙️ (settings) → **Web app**
3. Isi form deployment:
   
   **Description:**
   ```
   Sistem Manajemen Dokumen SMK v1.0
   ```
   
   **Execute as:**
   ```
   Me (email@anda.com)
   ```
   
   **Who has access:**
   ```
   Anyone
   ```
   
4. Klik **Deploy**

### Step 6: Authorization
1. Muncul popup **Authorization required**
2. Klik **Authorize access**
3. Pilih akun Google Anda
4. Jika muncul warning "This app isn't verified":
   - Klik **Advanced**
   - Klik **Go to SMK Document Management System (unsafe)**
5. Klik **Allow**

### Step 7: Copy Web App URL
1. Setelah deploy sukses, muncul URL:
   ```
   https://script.google.com/macros/s/AKfycbw.../exec
   ```
2. Copy URL ini
3. Bookmark atau simpan URL

## Testing Aplikasi

### Test 1: Akses Publik
1. Buka URL Web App di browser
2. Cek apakah halaman muncul
3. Cek menu Dashboard & Dokumen

### Test 2: Login Admin
1. Klik **Login Admin** di sidebar
2. Password: `SMKBisaHebat`
3. Cek tombol Upload muncul

### Test 3: Upload File
1. Login sebagai admin
2. Klik **Upload Dokumen**
3. Isi form test:
   - Judul: `Test Dokumen`
   - Deskripsi: `Ini adalah test`
   - Kategori: `Administrasi`
   - Tahun: `2024`
   - File: Pilih file PDF/DOC kecil
4. Klik Upload
5. Tunggu hingga sukses

### Test 4: Verifikasi Data
1. Buka [Google Sheet](https://docs.google.com/spreadsheets/d/1bz-PL5rTpEZxcZb5liPhHa7TY_OI-2C7u4CHn5jgbRo/)
2. Cek sheet `Documents`
3. Data test harus muncul di baris baru

## Troubleshooting Umum

### Error: "Script function not found: doGet"
**Solusi:** Pastikan nama fungsi di code.gs adalah `doGet` (case sensitive)

### Error: "Exception: Folder not found"
**Solusi:** 
1. Cek FOLDER_ID sudah benar
2. Pastikan folder exist di Drive
3. Folder harus di akun yang sama

### Error saat Upload: "Failed to upload"
**Solusi:**
1. Cek ukuran file (max 10MB recommended)
2. Cek format file didukung
3. Cek quota Google Drive

### Tidak bisa Login Admin
**Solusi:**
1. Password case sensitive: `SMKBisaHebat`
2. Cek tidak ada spasi di awal/akhir
3. Clear browser cache

### Sheet tidak update setelah upload
**Solusi:**
1. Cek nama sheet = `Documents`
2. Refresh Google Sheet
3. Cek permission spreadsheet

## Update & Maintenance

### Cara Update Code
1. Buka [script.google.com](https://script.google.com)
2. Pilih project `SMK Document Management System`
3. Edit code yang diperlukan
4. Save: **Ctrl+S**
5. Deploy ulang:
   - **Deploy → Manage Deployments**
   - Klik **Edit** 📝
   - **Version:** New version
   - **Deploy**

### Backup Data
1. Buka Google Sheet
2. **File → Download → Microsoft Excel (.xlsx)**
3. Simpan backup regular

### Monitor Usage
1. Di Apps Script: **View → Executions**
2. Lihat log aktivitas & error

## Tips Optimasi

### 1. Percepat Loading
- Compress gambar sebelum upload
- Batasi file size max 5MB

### 2. Organize Folders
- Buat subfolder per tahun di Drive
- Update FOLDER_ID sesuai kebutuhan

### 3. Security
- Ganti password admin regular
- Review sharing permissions

## Support & Contact

Jika ada kendala:
1. Cek documentation di README.md
2. Review error di Apps Script dashboard
3. Test dengan browser berbeda

---

✅ **Deployment Complete!**

URL Web App Anda:
```
https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Share URL ini ke pengguna.