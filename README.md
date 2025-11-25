# 📚 Sistem Upload & Manajemen Dokumen - SMK Negeri 1 Maluku Tengah

Sistem manajemen dokumen modern berbasis Google Apps Script untuk upload, pencarian, dan pengelolaan dokumen sekolah.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-ready-orange)

## 🎯 Fitur Utama

- **👥 Sistem Role** - User (view only) & Admin (full access)
- **📤 Upload Dokumen** - Admin dapat upload file ke Google Drive
- **🔍 Search & Filter** - Pencarian realtime berdasarkan judul, deskripsi, kategori, tahun
- **📊 Dashboard** - Statistik total dokumen, kategori, tahun
- **🗑️ Delete Dokumen** - Admin dapat hapus dokumen
- **📱 Responsive** - Support desktop & mobile
- **🔐 Simple Auth** - Password statis untuk admin

## 🚀 Cara Deploy

### Langkah 1: Setup Google Sheet

1. Buka spreadsheet yang sudah ada: [Link Spreadsheet](https://docs.google.com/spreadsheets/d/1bz-PL5rTpEZxcZb5liPhHa7TY_OI-2C7u4CHn5jgbRo/edit)
2. Atau buat spreadsheet baru dan copy ID-nya
3. Pastikan sheet bernama `Documents` dengan kolom:
   - ID, Title, Description, Category, Year, FileURL, FileName, UploadedBy, Timestamp

### Langkah 2: Setup Google Drive Folder

1. Buat folder baru di Google Drive untuk menyimpan file
2. Klik kanan folder → "Get link"
3. Copy folder ID dari URL (bagian setelah `/folders/`)
   ```
   https://drive.google.com/drive/folders/FOLDER_ID_ANDA
   ```

### Langkah 3: Deploy ke Google Apps Script

1. Buka [script.google.com](https://script.google.com)
2. Buat project baru: **New Project**
3. Rename project: "SMK Document Management"
4. Copy paste kode `code.gs` ke editor
5. **PENTING:** Update konstanta di `code.gs`:
   ```javascript
   const SPREADSHEET_ID = '1bz-PL5rTpEZxcZb5liPhHa7TY_OI-2C7u4CHn5jgbRo';
   const FOLDER_ID = 'YOUR_GOOGLE_DRIVE_FOLDER_ID'; // Ganti dengan ID folder Anda
   ```
6. Buat file HTML baru: **File → New → HTML file**
7. Nama file: `index` (tanpa .html)
8. Replace semua isi dengan kode `index.html`
9. Save project: **Ctrl+S** atau **File → Save**

### Langkah 4: Deploy Web App

1. Klik **Deploy → New Deployment**
2. Settings:
   - **Type:** Web app
   - **Description:** SMK Document System v1.0
   - **Execute as:** Me
   - **Who has access:** Anyone
3. Klik **Deploy**
4. **Authorize** aplikasi (pilih akun Google Anda)
5. Copy URL Web App yang muncul

### Langkah 5: Initialize Sheet (Opsional)

Jika ingin setup struktur sheet otomatis:
1. Di Apps Script Editor, pilih fungsi `initializeSheet`
2. Klik **Run** ▶️
3. Authorize jika diminta

## 🔑 Informasi Login Admin

```
Password: SMKBisaHebat
```

## 📱 Cara Penggunaan

### Untuk User Biasa
1. Buka URL Web App
2. Lihat semua dokumen di menu "Dokumen"
3. Gunakan search bar untuk cari dokumen
4. Filter berdasarkan kategori/tahun
5. Klik nama file untuk download

### Untuk Admin
1. Klik "Login Admin" di sidebar
2. Masukkan password: `SMKBisaHebat`
3. Setelah login:
   - Tombol "Upload Dokumen" muncul
   - Tombol "Delete" muncul di tabel
4. Upload dokumen baru:
   - Klik "Upload Dokumen"
   - Isi form (judul, deskripsi, kategori, tahun)
   - Pilih file
   - Klik Upload
5. Hapus dokumen: Klik tombol 🗑️ di tabel

## 🎨 Customization

### Ganti Warna
Edit variabel CSS di `index.html`:
```css
:root {
    --primary-blue: #004AAD;
    --gold: #FCD34D;
    --white: #FFFFFF;
}
```

### Tambah Kategori
Di `index.html`, cari form select kategori:
```html
<option value="Kategori Baru">Kategori Baru</option>
```

### Ganti Password Admin
Di `code.gs`:
```javascript
const ADMIN_PASSWORD = 'PasswordBaruAnda';
```

## 📋 Troubleshooting

| Problem | Solution |
|---------|----------|
| Error saat upload | Cek folder ID di Google Drive |
| Tidak bisa login | Pastikan password benar (case sensitive) |
| Sheet tidak muncul | Cek nama sheet = "Documents" |
| File tidak tersimpan | Pastikan folder Drive memiliki permission write |

## 🔧 Tech Stack

- **Backend:** Google Apps Script
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Database:** Google Sheets
- **Storage:** Google Drive
- **Auth:** Simple password-based

## 📄 Struktur File

```
project/
├── code.gs          # Backend logic
├── index.html       # Frontend UI
└── README.md        # Documentation
```

## 🤝 Kontribusi

1. Fork repository
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

MIT License - bebas digunakan dan dimodifikasi

## 👨‍💻 Developer

Developed for **SMK Negeri 1 Maluku Tengah**

---

⭐ Jika bermanfaat, berikan star di repository ini!