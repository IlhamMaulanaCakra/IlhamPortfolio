# Panduan Penggunaan & Edit Portofolio (`CARA_EDIT.md`)

Seluruh isi portofolio ini dikendalikan dari **satu file saja**: [`data.js`](./data.js). Anda tidak perlu menyentuh `index.html`, `styles.css`, atau `app.js` kecuali ingin mengubah teks preview Open Graph statis di `<head>` `index.html`.

---

## 1. Cara Pratinjau di Komputer Lokal
1. Buka folder proyek: `C:\Users\MyBook Z Series\.gemini\antigravity\scratch\portfolio`.
2. Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome/Edge/Firefox).
3. Setiap kali Anda mengubah dan menyimpan `data.js`, cukup **Refresh (F5)** browser.

---

## 2. Mengisi Data Diri, Kontak Bisnis, Foto & CV

Buka `data.js`:

### A. Data Diri (`profile`)
- **`name`**: Nama lengkap Anda.
- **`initials`**: 2 huruf inisial (muncul otomatis jika foto gagal dimuat).
- **`headline`**, **`domicile`**, **`bio`**: Isi `{ id: "...", en: "..." }`.
- **`availability.show`**: Ubah ke `true` untuk menampilkan badge status ketersediaan, atau `false` untuk menyembunyikannya.
- **`avatarUrl`**:
  1. Simpan foto asli Anda di folder `assets/`, misalnya `assets/profile.jpg` (atau `.png`).
  2. Ubah baris di `data.js` menjadi:
     ```js
     avatarUrl: "./assets/profile.jpg",
     ```
- **`cv.url`**:
  - **Cara paling mudah:** Timpa file `assets/cv.pdf` dengan file CV PDF asli Anda (nama file tetap `cv.pdf`).
  - **Alternatif link eksternal:** Ganti `url: "./assets/cv.pdf"` dengan URL Google Drive atau tautan publik PDF Anda.

### B. Kontak Bisnis (`contacts`)
Kosongkan (`""`) field apa pun yang tidak ingin ditampilkan—tombolnya otomatis hilang.
- **`email`**: Alamat email bisnis. Di web hanya berupa tombol **Salin Email** (bukan `mailto:`).
- **`whatsapp`**: Format angka internasional **tanpa tanda `+` dan tanpa `0` di depan**, contoh: `"6281234567890"`.
- **`whatsappMessage`**: Pesan otomatis yang langsung terisi saat pengunjung membuka WhatsApp (otomatis ikut bahasa `ID` atau `EN` yang sedang dipilih pengunjung).
- **`github`** & **`linkedin`**: Tempel URL lengkap profil Anda (`https://...`).

### C. Meta Preview Share Link (`index.html`)
Saat link portofolio dibagikan ke WhatsApp atau LinkedIn, crawler membaca tag `<meta>` statis di `index.html`:
- Ganti teks pada `<title>`, `meta[name="description"]`, `meta[property="og:title"]`, dan `meta[property="og:description"]` di `index.html` dengan nama asli Anda (mis. `"Portofolio dari [Nama Anda] — ..."`).
- Ganti file `assets/og-preview.png` (ukuran ideal `1200x630` px) jika ingin thumbnail preview khusus saat link dibagikan.

---

## 3. Cara Tambah, Edit, Sembunyikan (Draft), Pin, atau Hapus Item

### A. Proyek, Karya & Thesis (`projects`)
Setiap blok `{ ... }` di dalam `projects: [ ... ]` adalah 1 kartu proyek.
- **Menyembunyikan sementara (Draft):** Ubah `visible: false`.
- **Menampilkan di Beranda (Ringkasan):** Ubah `pinned: true` (disarankan cukup 2–3 karya utama).
- **Status Proyek (`status`):** Pilih salah satu label yang paling sesuai:
  - `"Thesis"`
  - `"On Progress"`
  - `"Prototype"`
  - `"Internal"`
  - `"Completed"`
- **Tipe (`type`):** `"software"`, `"ai-data"`, atau `"research"`.
- **Tautan opsional (`links`):** Isi `repo`, `demo`, `paper`, atau `docs`. Jika masih privat/belum rilis, biarkan `""` — tombolnya otomatis disembunyikan.
- **Menghapus item:** Hapus seluruh blok dari tanda `{` pembuka sampai `},` penutup.
- **Mengubah urutan:** Pindahkan posisi blok `{ ... }` ke atas atau ke bawah di dalam array `projects`.

### B. Riwayat (`history`), Sertifikasi (`certifications`), dan Keahlian (`skillGroups`)
Polanya sama:
- Ubah `visible: false` untuk menyembunyikan.
- Di `history`, pilih `category`: `"education"`, `"work"`, atau `"organization"`. Gunakan `pinned: true` untuk 2 riwayat terpenting di Beranda.
- Di `skillGroups`, tambahkan atau kurangi item `{ name: "...", context: { id: "...", en: "..." } }`. (Sengaja tanpa progress bar angka agar terlihat profesional).

### C. Tips Cepat Menulis Bilingual
Jika Anda sedang buru-buru dan hanya ingin menulis teks bahasa Indonesia:
- Anda boleh menulis langsung string biasa:
  ```js
  summary: "Ringkasan proyek dalam bahasa Indonesia."
  ```
- Atau mengosongkan bagian Inggrisnya:
  ```js
  summary: { id: "Ringkasan proyek.", en: "" }
  ```
Web otomatis menampilkan teks Indonesia ketika `en` kosong, jadi tidak akan pernah muncul tulisan `undefined`.

---

## 4. Cara Update Online Lewat GitHub + Vercel (~10 Detik)

Saat ini portofolio sudah di-deploy langsung ke Vercel agar langsung bisa Anda periksa. Supaya ke depan Anda bisa **tambah/edit/hapus cukup lewat browser GitHub** dan Vercel otomatis memperbarui website:

1. Buat repository baru di GitHub (mis. `personal-portfolio`, bisa *Private* atau *Public*).
2. Buka PowerShell di folder proyek ini, lalu hubungkan ke repo GitHub Anda:
   ```powershell
   cd "C:\Users\MyBook Z Series\.gemini\antigravity\scratch\portfolio"
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/personal-portfolio.git
   git push -u origin main
   ```
3. Buka [Vercel Dashboard](https://vercel.com) → pilih project **`personal-portfolio`** → **Settings** → **Git** → **Connect Git Repository** → pilih repo `personal-portfolio` tadi.
4. Selesai! Selanjutnya kapan pun Anda ingin update dari HP atau laptop mana saja:
   - Buka repo Anda di github.com → klik `data.js` → ikon pensil (**Edit this file**) → ubah isi → **Commit changes**.
   - Dalam ~10 detik Vercel otomatis men-deploy versi terbaru.

---

## 5. Troubleshooting Singkat
- **Halaman kosong / muncul pesan "Data tidak terbaca":**
  Kemungkinan ada tanda koma `,` yang terlewat atau tanda kutip `"` yang belum ditutup di `data.js`. Tekan `F12` (Inspect) → tab **Console** di browser untuk melihat nomor baris yang bermasalah.
- **Jika teks mengandung tanda kutip ganda `"`:** Gunakan tanda kutip tunggal `'` di dalam kalimat, atau escape dengan `\"`.
