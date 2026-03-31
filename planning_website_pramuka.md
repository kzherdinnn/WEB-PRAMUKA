# 🧭 Planning Website Organisasi Pramuka

> **Stack Final:** Next.js 15.1.1 · React 19 · Tailwind CSS 3.4.1 · Clerk · TypeScript 5.6.3 · MongoDB · Mongoose · ImageKit · Vercel · Framer Motion · PWA

> Dokumen ini adalah blueprint lengkap pengembangan website organisasi Pramuka — dari profil organisasi hingga sistem manajemen anggota digital.

---

## 1. Tujuan Website

| Tujuan | Keterangan |
|--------|------------|
| 📢 Informasi | Media resmi profil & informasi organisasi |
| 📣 Promosi | Publikasi kegiatan Pramuka ke publik |
| 📝 Pendaftaran | Form pendaftaran anggota baru secara online |
| ⚙️ Manajemen | Sistem pengelolaan anggota & kegiatan (tahap lanjut) |

---

## 2. Sitemap & Isi Halaman (Detail)

```
/                        → Home (Landing Page)
/tentang                 → Tentang Kami
/kegiatan                → List Kegiatan
/kegiatan/:id            → Detail Kegiatan
/berita                  → List Berita
/berita/:slug            → Detail Berita
/galeri                  → Galeri Foto & Video
/daftar                  → Pendaftaran Pramuka Penegak (7 step)
/kontak                  → Kontak & Lokasi
/sign-in                 → Login (Clerk)
/sign-up                 → Register (Clerk)
/dashboard/admin         → Dashboard Admin (Overview)
/dashboard/admin/members → Kelola Anggota
/dashboard/admin/kegiatan→ Kelola Kegiatan
/dashboard/admin/berita  → Kelola Berita
/dashboard/admin/galeri  → Kelola Galeri
/dashboard/anggota       → Dashboard Anggota
```

---

### 🏠 1. Home (`/`)

| Section | Isi | Komponen |
|---------|-----|----------|
| **Navbar** | Logo, menu navigasi, tombol Login/Daftar | Sticky, blur on scroll |
| **Hero Banner** | Tagline besar: *"Bersama Pramuka, Siap Membangun Bangsa"*, background foto kegiatan, tombol CTA "Daftar Sekarang" & "Lihat Kegiatan" | Full-width, parallax |
| **Tentang Singkat** | 2-3 paragraf tentang Pramuka Penegak + foto | Text + image side by side |
| **Visi & Misi** | Visi 1 kalimat, Misi 3-5 poin | Card atau icon list |
| **Kegiatan Terbaru** | 3 kegiatan upcoming, gambar + judul + tanggal | Card slider/grid |
| **Statistik** | Jumlah anggota aktif, kegiatan terselenggara, tahun berdiri, gudep | Counter animasi (angka naik) |
| **Berita Terbaru** | 3 berita terbaru, thumbnail + judul + tanggal | Card grid |
| **Galeri Preview** | 6 foto terbaru dari kegiatan | Masonry grid |
| **CTA Pendaftaran** | Banner ajakan daftar: *"Bergabung bersama kami"* + tombol Daftar | Full-width gradient |
| **Testimoni** | 3 testimoni dari anggota/alumni | Card carousel |
| **Footer** | Logo, link navigasi, sosial media, alamat, copyright | Multi-column |

---

### 👥 2. Tentang Kami (`/tentang`)

| Section | Isi |
|---------|-----|
| **Hero** | Judul "Tentang Kami" + background foto |
| **Sejarah Pramuka** | Timeline sejarah pramuka di sekolah/instansi (tahun berdiri, pencapaian) |
| **Visi & Misi** | Visi dalam 1 kalimat besar, Misi dalam list |
| **Tri Satya & Dasa Darma** | Isi Tri Satya dan 10 Dasa Darma Pramuka (accordion/tab) |
| **Struktur Organisasi** | Bagan Pramuka Penegak (Ambalan) — interaktif, bisa di-hover per jabatan |
| **Profil Pembina** | Foto + nama + jabatan pembina gudep & pembina penegak |
| **Profil Pengurus** | Foto + nama + jabatan Pradana, Kerani, Hartaka, Seksi-seksi |
| **Mars & Hymne Pramuka** | Lirik mars & hymne pramuka (bisa toggle show/hide) |

---

### 📅 3. Kegiatan (`/kegiatan`)

| Section | Isi |
|---------|-----|
| **Hero** | Judul "Kegiatan Pramuka" + sub judul |
| **Filter & Search** | Filter: Semua / Akan Datang / Selesai. Search bar untuk cari kegiatan |
| **List Kegiatan** | Card grid: foto kegiatan, judul, tanggal, badge status (upcoming/done), lokasi |
| **Pagination** | Load more button atau pagination angka |

### 📅 3b. Detail Kegiatan (`/kegiatan/:id`)

| Section | Isi |
|---------|-----|
| **Header** | Judul kegiatan, tanggal, lokasi, badge status |
| **Foto Kegiatan** | Gambar utama besar |
| **Deskripsi** | Detail kegiatan (rich text dari admin) |
| **Info Tambahan** | Waktu, tempat, penanggung jawab, jumlah peserta |
| **Galeri Kegiatan** | Foto-foto dokumentasi kegiatan tersebut |
| **Tombol Kembali** | Kembali ke list kegiatan |

---

### 📰 4. Berita (`/berita`)

| Section | Isi |
|---------|-----|
| **Hero** | Judul "Berita & Artikel" |
| **Berita Utama** | 1 berita terbaru ditampilkan besar (thumbnail besar + judul + excerpt) |
| **Rekomendasi** | Section "Rekomendasi Untuk Kamu" — berita populer / paling banyak dibaca |
| **List Berita** | Card grid: thumbnail, judul, tanggal, excerpt, tombol 🔖 Simpan |
| **Kategori/Tag** | (Opsional) Filter berdasarkan kategori: Pengumuman, Kegiatan, Edukasi |
| **Pagination** | Load more / pagination |

### 📰 4b. Detail Berita (`/berita/:slug`)

| Section | Isi |
|---------|-----|
| **Header** | Judul berita, tanggal publikasi, penulis |
| **Thumbnail** | Gambar utama berita |
| **Konten** | Isi berita lengkap (rich text HTML) |
| **Tombol Simpan** | 🔖 "Baca Nanti" — simpan berita ke daftar bacaan user |
| **Share Button** | Bagikan ke WhatsApp, Facebook, Twitter, Copy link |
| **Komentar** | Form komentar (harus login), list komentar: foto + nama + waktu + isi |
| **Balas Komentar** | Tombol "Balas" per komentar → form reply nested di bawah komentar |
| **Rekomendasi Berita** | 3-4 berita rekomendasi berdasarkan kategori/tag yang sama |
| **Berita Terkait** | 3 berita lain yang terbaru |

---

### 🖼️ 5. Galeri (`/galeri`)

| Section | Isi |
|---------|-----|
| **Hero** | Judul "Galeri Dokumentasi" |
| **Filter** | Filter berdasarkan kegiatan / tahun |
| **Grid Foto** | Masonry grid foto — klik untuk buka lightbox (zoom) |
| **Video** | Section khusus video — embed YouTube (grid 2-3 kolom) |
| **Lightbox** | Modal fullscreen saat foto diklik, navigasi prev/next |

---

### 📝 6. Pendaftaran (`/daftar`)

| Section | Isi |
|---------|-----|
| **Hero** | Judul "Pendaftaran Pramuka Penegak", deskripsi singkat |
| **Progress Bar** | Step indicator: 1-7, highlight step aktif |
| **Step 1** | Data Diri (nama, NIS, TTL, gender, agama, alamat, HP, email) |
| **Step 2** | Data Pendidikan (sekolah, kelas, jurusan, tahun masuk) |
| **Step 3** | Data Kepramukaan (gudep, ambalan, tingkatan, riwayat, prestasi) |
| **Step 4** | Minat & Bakat (checkbox minat, keahlian, alasan gabung) |
| **Step 5** | Data Orang Tua (nama ayah/ibu, HP, pekerjaan, alamat) |
| **Step 6** | Data Kesehatan (goldar, penyakit, alergi, kondisi khusus) |
| **Step 7** | Upload Berkas (foto diri, kartu pelajar, surat izin ortu) |
| **Review** | Halaman review semua data sebelum submit |
| **Success** | Halaman sukses: "Pendaftaran berhasil! Status: Menunggu verifikasi admin" |

---

### 📞 7. Kontak (`/kontak`)

| Section | Isi |
|---------|-----|
| **Hero** | Judul "Hubungi Kami" |
| **Info Kontak** | 3 card: WhatsApp (klik langsung buka WA), Email, Alamat Sekretariat |
| **Google Maps** | Embed map lokasi sekretariat |
| **Form Pesan** | Nama, email, subjek, isi pesan → kirim ke API |
| **Sosial Media** | Link ke Instagram, YouTube, Facebook, TikTok |

---

### 🔐 8. Login & Register (`/sign-in`, `/sign-up`)

| Section | Isi |
|---------|-----|
| **Clerk UI** | Pakai komponen bawaan Clerk (sudah styled) |
| **Branding** | Logo Pramuka + nama ambalan di samping form |
| **Redirect** | Setelah login → redirect ke dashboard sesuai role (admin/anggota) |

---

### 📊 9. Dashboard Admin (`/dashboard/admin`)

#### 9a. Overview (`/dashboard/admin`)
| Section | Isi |
|---------|-----|
| **Sidebar** | Menu: Overview, Anggota, Kegiatan, Berita, Galeri, Logout |
| **Stat Cards** | 4 card: Total Anggota, Pending Approval, Kegiatan Bulan Ini, Total Berita |
| **Grafik** | Chart anggota per bulan (line chart) |
| **Pendaftar Terbaru** | Tabel 5 pendaftar terbaru dengan tombol Approve/Reject |
| **Kegiatan Mendatang** | List 3 kegiatan upcoming |

#### 9b. Kelola Anggota (`/dashboard/admin/members`)
| Section | Isi |
|---------|-----|
| **Filter & Search** | Search nama/email, filter status (Pending/Active/Rejected) |
| **Tabel Anggota** | Kolom: Foto, Nama, Email, Kelas, Status, Tanggal Daftar, Aksi |
| **Aksi** | Tombol: Lihat Detail, Approve, Reject, Hapus |
| **Modal Detail** | Popup semua data anggota (7 section form) |
| **Export** | Tombol export data ke Excel (.xlsx) |

#### 9c. Kelola Kegiatan (`/dashboard/admin/kegiatan`)
| Section | Isi |
|---------|-----|
| **Tombol Tambah** | Buka form: nama, deskripsi (rich text), tanggal, lokasi, foto |
| **Tabel Kegiatan** | Kolom: Foto, Nama, Tanggal, Status, Jumlah Peserta, Aksi |
| **Aksi** | Edit, Hapus, Ubah Status (upcoming → done) |

#### 9d. Kelola Berita (`/dashboard/admin/berita`)
| Section | Isi |
|---------|-----|
| **Tombol Tambah** | Buka form: judul, isi (rich text editor), thumbnail |
| **Tabel Berita** | Kolom: Thumbnail, Judul, Tanggal, Aksi |
| **Aksi** | Edit, Hapus |

#### 9e. Kelola Galeri (`/dashboard/admin/galeri`)
| Section | Isi |
|---------|-----|
| **Upload** | Drag & drop multiple foto + pilih kegiatan terkait |
| **Grid Foto** | Preview semua foto + tombol hapus per foto |
| **Video** | Input URL YouTube |

---

### 👤 10. Dashboard Anggota (`/dashboard/anggota`)

| Section | Isi |
|---------|-----|
| **Header** | Foto profil + nama + status badge (Active/Pending) |
| **Profil** | Data lengkap anggota (dari form pendaftaran) — bisa edit |
| **Status Keanggotaan** | Pending / Active / Rejected + pesan dari admin |
| **Kartu Anggota Digital** | Card digital berisi: foto, nama, NIS, QR Code, ambalan |
| **QR Code** | QR Code unik untuk absensi kegiatan |
| **Riwayat Kegiatan** | List kegiatan yang pernah diikuti + status hadir |
| **Download Kartu** | Tombol download kartu anggota digital (sebagai gambar/PDF) |

---

## 3. Fitur Berdasarkan Prioritas

### ✅ Tahap 1 — Basic (WAJIB)
- [ ] Halaman Home, Tentang, Kegiatan, Berita, Galeri, Kontak
- [ ] Form pendaftaran anggota
- [ ] UI responsif (mobile-first)

### 🚀 Tahap 2 — Core Feature
- [ ] Simpan data pendaftaran ke database
- [ ] Dashboard admin
- [ ] CRUD kegiatan & berita
- [ ] Verifikasi / approval anggota

### 🔥 Tahap 3 — Advanced
- [ ] Login anggota & admin (JWT / Firebase Auth)
- [ ] QR Code absensi kegiatan
- [ ] Notifikasi email / WhatsApp (Nodemailer / Fonnte)
- [ ] Export data anggota ke Excel
- [ ] Statistik grafik (Chart.js / Recharts)

---

## 4. Struktur Data (MongoDB Schema)

### Mongoose Models

```ts
// models/Member.ts
const memberSchema = new Schema({
  clerkUserId: { type: String, unique: true, sparse: true },

  // 1. Data Diri
  namaLengkap:    { type: String, required: true },
  namaPanggilan:  { type: String },
  nisNisn:        { type: String },
  tempatLahir:    { type: String },
  tanggalLahir:   { type: Date },
  jenisKelamin:   { type: String, enum: ['Laki-laki', 'Perempuan'] },
  agama:          { type: String },
  alamat:         { type: String },
  noHp:           { type: String },
  email:          { type: String, required: true, unique: true },

  // 2. Data Pendidikan
  sekolah:     { type: String },
  kelas:       { type: String },
  jurusan:     { type: String },
  tahunMasuk:  { type: String },

  // 3. Data Kepramukaan
  gudep:            { type: String },
  ambalan:          { type: String, enum: ['Putra', 'Putri'] },
  namaAmbalan:      { type: String },
  tingkatan:        { type: String, enum: ['Penegak Bantara', 'Penegak Laksana', 'Belum ada'] },
  riwayatKegiatan:  { type: String },
  prestasiPramuka:  { type: String },
  organisasiLain:   { type: String },

  // 4. Minat & Bakat
  minat:           [{ type: String }],  // ['Kepemimpinan', 'Survival', ...]
  keahlianKhusus:  { type: String },
  alasanGabung:    { type: String },

  // 5. Data Orang Tua
  namaAyah:        { type: String },
  namaIbu:         { type: String },
  noHpOrtu:        { type: String },
  pekerjaanOrtu:   { type: String },
  alamatOrtu:      { type: String },

  // 6. Data Kesehatan
  golonganDarah:   { type: String, enum: ['A', 'B', 'AB', 'O'] },
  riwayatPenyakit: { type: String },
  alergi:          { type: String },
  kondisiKhusus:   { type: String },

  // 7. Berkas (URL dari ImageKit)
  fotoDiri:        { type: String },
  kartuPelajar:    { type: String },
  suratIzinOrtu:   { type: String },

  // System
  role:          { type: String, enum: ['ADMIN', 'ANGGOTA', 'USER'], default: 'USER' },
  status:        { type: String, enum: ['PENDING', 'ACTIVE', 'REJECTED'], default: 'PENDING' },
  tanggalDaftar: { type: Date, default: Date.now },
})

// models/Kegiatan.ts
const kegiatanSchema = new Schema({
  nama:      { type: String, required: true },
  deskripsi: { type: String, required: true },
  tanggal:   { type: Date, required: true },
  fotoUrl:   { type: String },
  status:    { type: String, enum: ['upcoming', 'done'], default: 'upcoming' },
  peserta:   [{ memberId: Schema.Types.ObjectId, hadir: Boolean }],
  createdAt: { type: Date, default: Date.now },
})

// models/Berita.ts
const beritaSchema = new Schema({
  judul:     { type: String, required: true },
  slug:      { type: String, required: true, unique: true },
  isi:       { type: String, required: true },
  thumbnail: { type: String },
  createdAt: { type: Date, default: Date.now },
})

// models/Comment.ts
const commentSchema = new Schema({
  beritaId:  { type: Schema.Types.ObjectId, ref: 'Berita', required: true },
  userId:    { type: String, required: true },  // Clerk user ID
  userName:  { type: String, required: true },
  userPhoto: { type: String },
  isi:       { type: String, required: true },
  parentId:  { type: Schema.Types.ObjectId, ref: 'Comment', default: null },
  createdAt: { type: Date, default: Date.now },
})

// models/Bookmark.ts
const bookmarkSchema = new Schema({
  userId:    { type: String, required: true },  // Clerk user ID
  beritaId:  { type: Schema.Types.ObjectId, ref: 'Berita', required: true },
  createdAt: { type: Date, default: Date.now },
})
```

---

## 5. Alur Sistem (Flow)

### 🔐 Flow 1: Register & Login

```mermaid
flowchart TD
    A["👤 User buka website"] --> B{"Sudah punya akun?"}
    B -- Belum --> C["Klik Sign Up"]
    C --> D["Register via Clerk\n(Email / Google / GitHub)"]
    D --> E["✅ Akun dibuat\nRole otomatis = USER"]
    E --> F["🏠 Redirect ke Home"]

    B -- Sudah --> G["Klik Sign In"]
    G --> H["Login via Clerk"]
    H --> F

    F --> I{"Cek Role → Navbar"}
    I -- USER --> J["Navbar:\nHome | Tentang | Kegiatan | Berita\nGaleri | Daftar | Kontak"]
    I -- ANGGOTA --> K["Navbar + menu:\n📊 Dashboard Anggota"]
    I -- ADMIN --> L["Navbar + menu:\n📊 Dashboard Admin"]

    style F fill:#2D6A4F,color:#fff
    style J fill:#F4A261,color:#1a1a1a
    style K fill:#40916C,color:#fff
    style L fill:#6B4226,color:#fff
```

> **Catatan:** Semua role redirect ke **Home**. Perbedaannya hanya di **Navbar** — menu "Dashboard" hanya muncul untuk role ANGGOTA & ADMIN.

---

### 📝 Flow 2: Pendaftaran Anggota Pramuka

```mermaid
flowchart TD
    A["👤 User (role: USER)"] --> B["Klik Daftar Anggota"]
    B --> C["Isi Form Step 1-7"]
    C --> D["Step 1: Data Diri"]
    D --> E["Step 2: Data Pendidikan"]
    E --> F["Step 3: Data Kepramukaan"]
    F --> G["Step 4: Minat & Bakat"]
    G --> H["Step 5: Data Orang Tua"]
    H --> I["Step 6: Data Kesehatan"]
    I --> J["Step 7: Upload Berkas"]
    J --> K["Review Semua Data"]
    K --> L["Submit Form"]
    L --> M["📩 Data masuk ke DB\nStatus: PENDING"]
    M --> N["Halaman Sukses:\nMenunggu verifikasi admin"]

    M --> O["🔔 Admin dapat notifikasi\npendaftar baru"]
    O --> P["Admin buka Dashboard"]
    P --> Q["Lihat detail pendaftar"]
    Q --> R{"Keputusan Admin"}
    R -- Approve --> S["✅ Status: ACTIVE\nRole: USER → ANGGOTA"]
    R -- Reject --> T["❌ Status: REJECTED\nRole tetap: USER"]
    S --> U["User bisa akses\nDashboard Anggota"]

    style M fill:#F4A261,color:#1a1a1a
    style S fill:#2D6A4F,color:#fff
    style T fill:#c0392b,color:#fff
```

---

### 📊 Flow 3: Admin Kelola Website

```mermaid
flowchart TD
    A["🔐 Admin Login"] --> B["Dashboard Admin"]

    B --> C["📋 Kelola Anggota"]
    C --> C1["Lihat semua pendaftar"]
    C1 --> C2["Approve / Reject"]
    C2 --> C3["Ubah role user"]
    C --> C4["Export ke Excel"]

    B --> D["📅 Kelola Kegiatan"]
    D --> D1["Tambah kegiatan baru"]
    D --> D2["Edit / Hapus kegiatan"]
    D --> D3["Ubah status: upcoming → done"]

    B --> E["📰 Kelola Berita"]
    E --> E1["Tambah berita\n(rich text editor)"]
    E --> E2["Edit / Hapus berita"]

    B --> F["🖼️ Kelola Galeri"]
    F --> F1["Upload foto kegiatan"]
    F --> F2["Tambah video YouTube"]
    F --> F3["Hapus foto/video"]

    B --> G["📊 Lihat Statistik"]
    G --> G1["Grafik anggota per bulan"]
    G --> G2["Total kegiatan"]

    style A fill:#6B4226,color:#fff
    style B fill:#2D6A4F,color:#fff
```

---

### 👤 Flow 4: User Biasa Jelajahi Website

```mermaid
flowchart TD
    A["👤 User buka website"] --> B["🏠 Home"]
    B --> C["Lihat kegiatan terbaru"]
    B --> D["Lihat berita terbaru"]
    B --> E["Lihat galeri preview"]
    B --> F["Klik Daftar Anggota"]

    C --> G["📅 Halaman Kegiatan"]
    G --> G1["Filter: Akan Datang / Selesai"]
    G --> G2["Klik → Detail Kegiatan"]

    D --> H["📰 Halaman Berita"]
    H --> H1["Baca berita"]
    H1 --> H2["🔖 Simpan / Baca Nanti"]
    H1 --> H3["💬 Komentar (harus login)"]
    H3 --> H4["↩️ Balas komentar"]
    H1 --> H5["📤 Share ke WhatsApp / Sosmed"]

    E --> I["🖼️ Halaman Galeri"]
    I --> I1["Klik foto → Lightbox"]
    I --> I2["Tonton video"]

    B --> J["📞 Halaman Kontak"]
    J --> J1["Kirim pesan via form"]
    J --> J2["Klik langsung WhatsApp"]

    style B fill:#2D6A4F,color:#fff
```

---

### 👤 Flow 5: Dashboard Anggota

```mermaid
flowchart TD
    A["🔐 Anggota Login"] --> B["Dashboard Anggota"]

    B --> C["👤 Lihat Profil"]
    C --> C1["Edit data diri"]

    B --> D["📋 Status Keanggotaan"]
    D --> D1["Active ✅ / Pending ⏳ / Rejected ❌"]

    B --> E["🪪 Kartu Anggota Digital"]
    E --> E1["Lihat kartu digital\n(foto, nama, NIS, QR Code)"]
    E --> E2["Download kartu sebagai gambar/PDF"]

    B --> F["📱 QR Code Absensi"]
    F --> F1["Tunjukkan QR saat kegiatan"]

    B --> G["📅 Riwayat Kegiatan"]
    G --> G1["List kegiatan yang diikuti"]
    G --> G2["Status kehadiran"]

    B --> H["🔖 Berita Tersimpan"]
    H --> H1["List berita yang di-bookmark"]

    style A fill:#40916C,color:#fff
    style B fill:#2D6A4F,color:#fff
```

---

### 📅 Flow 6: Kegiatan & Absensi QR

```mermaid
flowchart TD
    A["Admin buat kegiatan baru"] --> B["Kegiatan tampil\ndi halaman /kegiatan\nstatus: upcoming"]

    B --> C["Hari pelaksanaan kegiatan"]
    C --> D["Admin buka fitur absensi"]
    D --> E["Anggota tunjukkan\nQR Code di HP"]
    E --> F["Admin scan QR Code"]
    F --> G["✅ Absensi tercatat\nstatus: hadir"]

    C --> H["Kegiatan selesai"]
    H --> I["Admin ubah status:\nupcoming → done"]
    I --> J["Kegiatan masuk\nke riwayat anggota"]

    style A fill:#6B4226,color:#fff
    style G fill:#2D6A4F,color:#fff
```

---

## 6. Stack Teknologi

### Package Versions (dari Template)
| Package | Versi |
|---------|-------|
| **Next.js** | `v15.1.1` |
| **React** | `v19.0.0` |
| **Tailwind CSS** | `v3.4.1` |
| **Clerk** | latest |
| **TypeScript** | `v5.6.3` |

### Full Stack

#### 🖼️ Frontend
| Layer | Teknologi | Catatan |
|-------|-----------|--------|
| **Framework** | Next.js 15 (App Router) | React 19 |
| **Styling** | Tailwind CSS 3.4 | Utility-first CSS |
| **Language** | TypeScript 5.6 | Type-safe |
| **Animasi** | **Framer Motion** | Animasi halus & interaktif |
| **Auth** | **Clerk** | Login/register siap pakai |
| **PWA** | `next-pwa` | Install di HP seperti native app |
| **Deploy** | Vercel | Auto-deploy dari GitHub |

#### ⚙️ Backend
| Layer | Teknologi | Catatan |
|-------|-----------|--------|
| **Runtime** | Node.js | JavaScript runtime |
| **Framework** | **Express.js** | REST API |
| **Language** | TypeScript | Type-safe |
| **Database** | **MongoDB** (Atlas) | NoSQL, cloud, free 512MB |
| **ODM** | **Mongoose** | Schema & model MongoDB |
| **Image** | **ImageKit** | CDN gambar & transformasi |
| **Auth Verify** | **Clerk SDK** | Verifikasi JWT token dari frontend |
| **Deploy** | Railway / Render | Cloud hosting backend |

---

## 7. Roadmap Pengerjaan

### 🟢 Milestone 1 — Setup & Basic (Minggu 1-2)
- Setup 2 project: Frontend (Next.js) + Backend (Express)
- Backend: koneksi MongoDB, setup Express + Mongoose
- Frontend: layout, navbar, halaman Home, Tentang, Kontak

### 🟡 Milestone 2 — API & Konten (Minggu 3-4)
- Backend: API CRUD (members, kegiatan, berita, galeri)
- Frontend: Halaman Kegiatan, Berita, Galeri
- Form Pendaftaran Anggota (7 step) → kirim ke API

### 🟠 Milestone 3 — Auth & Admin (Minggu 5-6)
- Clerk di frontend
- Backend: Clerk JWT verification middleware
- Dashboard admin (approve/reject, CRUD)

### 🔴 Milestone 4 — Advanced (Minggu 7-8)
- Dashboard anggota
- QR Code absensi
- Export Excel
- Statistik & grafik

---

> **Catatan:** Desain UI/UX menggunakan template yang sudah dimiliki.

---

## 8b. PWA (Progressive Web App) 📱

> Website bisa **diinstall** di HP layaknya aplikasi native — tanpa perlu ke Play Store/App Store.

### Fitur PWA
| Fitur | Detail |
|-------|--------|
| **Install Prompt** | Banner muncul otomatis "Install App" |
| **App Icon** | Icon tampil di home screen HP |
| **Splash Screen** | Loading screen branded Pramuka |
| **Offline Mode** | Halaman utama bisa dibuka tanpa internet |
| **Notifikasi Push** | (Opsional) Pengumuman kegiatan |

### Setup PWA
```bash
npm install next-pwa
```

```js
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
})
```

File yang dibutuhkan:
- `public/manifest.json` — metadata app (nama, icon, warna)
- `public/icons/` — icon berbagai ukuran (192x192, 512x512)
- Service Worker — di-generate otomatis oleh `next-pwa`

### `manifest.json`
```json
{
  "name": "Pramuka [Nama Sekolah]",
  "short_name": "Pramuka",
  "description": "Website resmi organisasi Pramuka",
  "theme_color": "#2D6A4F",
  "background_color": "#0F1A14",
  "display": "standalone",
  "start_url": "/",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

---

## 9. Clean Architecture & Struktur Folder

> **2 Project Terpisah:** Frontend (Next.js) berkomunikasi ke Backend (Express.js) via REST API.

### Arsitektur
```
┌──────────────────┐     REST API      ┌──────────────────┐
│  CLIENT          │ ────────────▶ │  SERVER          │
│  Next.js 15      │    (fetch)     │  Express.js       │
│  Vercel          │ ◀──────────── │  Railway/Render   │
└──────────────────┘    (JSON)      └───────┬──────────┘
                                             │
                                     ┌───────┴──────────┐
                                     │  MongoDB Atlas    │
                                     └──────────────────┘
```

### 🖼️ Client — `client/`
```
client/
│
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── tentang/page.tsx
│   │   ├── kegiatan/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── berita/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── galeri/page.tsx
│   │   ├── daftar/page.tsx
│   │   └── kontak/page.tsx
│   ├── (auth)/
│   │   ├── sign-in/[[...sign-in]]/page.tsx
│   │   └── sign-up/[[...sign-up]]/page.tsx
│   └── dashboard/
│       ├── admin/
│       │   ├── page.tsx
│       │   ├── members/page.tsx
│       │   ├── kegiatan/page.tsx
│       │   └── berita/page.tsx
│       └── anggota/page.tsx
│
├── features/
│   ├── members/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── schemas/                  # Zod client-side validation
│   │   └── types.ts
│   ├── kegiatan/
│   └── berita/
│
├── lib/
│   └── api.ts                        # Axios/fetch wrapper ke backend
│
├── components/
│   ├── ui/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── shared/
│
├── types/
├── config/
├── middleware.ts                      # Clerk auth middleware
├── public/
│   ├── icons/
│   └── manifest.json
├── tailwind.config.ts
└── .env.local
```

### ⚙️ Server — `server/`
```
server/
│
├── src/
│   ├── app.ts                        # Express app setup
│   ├── server.ts                     # Entry point
│   │
│   ├── routes/                       # API Routes
│   │   ├── member.routes.ts
│   │   ├── kegiatan.routes.ts
│   │   ├── berita.routes.ts
│   │   ├── upload.routes.ts
│   │   └── webhook.routes.ts         # Clerk webhook
│   │
│   ├── controllers/                  # Request handling
│   │   ├── member.controller.ts
│   │   ├── kegiatan.controller.ts
│   │   └── berita.controller.ts
│   │
│   ├── services/                     # Business logic
│   │   ├── member.service.ts
│   │   ├── kegiatan.service.ts
│   │   └── berita.service.ts
│   │
│   ├── repositories/                 # Data access
│   │   ├── member.repository.ts
│   │   ├── kegiatan.repository.ts
│   │   └── berita.repository.ts
│   │
│   ├── models/                       # Mongoose models
│   │   ├── Member.ts
│   │   ├── Kegiatan.ts
│   │   └── Berita.ts
│   │
│   ├── middlewares/                  # Auth & security
│   │   ├── auth.middleware.ts         # Clerk JWT verify
│   │   ├── role.middleware.ts         # Admin/Anggota check
│   │   └── validate.middleware.ts     # Zod input validation
│   │
│   ├── lib/                          # Infrastructure
│   │   ├── mongodb.ts
│   │   └── imagekit.ts
│   │
│   ├── schemas/                      # Zod validation schemas
│   │   ├── member.schema.ts
│   │   ├── kegiatan.schema.ts
│   │   └── berita.schema.ts
│   │
│   └── types/
│       └── index.ts
│
├── .env
├── tsconfig.json
└── package.json
```

### Alur Data (Separated Architecture)
```
[Frontend - Next.js]                    [Backend - Express]

UI / Page                               
  → Feature Hook (useMembers)           
    → lib/api.ts (fetch)  ─── HTTP ───▶  Route (/api/members)
                                           → Controller
                                             → Service       ← business logic
                                               → Repository   ← data access
                                                 → Mongoose → MongoDB Atlas
```

### `.env.local` (Frontend)
```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### `.env` (Backend)
```env
# Server
PORT=5000
CORS_ORIGIN=http://localhost:3000

# Clerk (JWT verification)
CLERK_SECRET_KEY=
CLERK_WEBHOOK_SECRET=

# MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pramuka-db

# ImageKit
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
```

### API Endpoints (Backend)
| Method | Endpoint | Auth | Keterangan |
|--------|----------|------|------------|
| `GET` | `/api/members` | Admin | List semua anggota |
| `POST` | `/api/members` | Public | Daftar anggota baru |
| `PATCH` | `/api/members/:id/status` | Admin | Approve/reject |
| `GET` | `/api/kegiatan` | Public | List kegiatan |
| `POST` | `/api/kegiatan` | Admin | Buat kegiatan |
| `PUT` | `/api/kegiatan/:id` | Admin | Edit kegiatan |
| `DELETE` | `/api/kegiatan/:id` | Admin | Hapus kegiatan |
| `GET` | `/api/berita` | Public | List berita |
| `POST` | `/api/berita` | Admin | Buat berita |
| `PUT` | `/api/berita/:id` | Admin | Edit berita |
| `DELETE` | `/api/berita/:id` | Admin | Hapus berita |
| `POST` | `/api/upload` | Auth | Upload gambar ke ImageKit |
| `POST` | `/api/webhooks/clerk` | Clerk | Sync user data |

---

## 10. Navbar (Final)

```
Home | Tentang | Kegiatan | Berita | Galeri | Daftar | Kontak
```

---

## 11. Role & Hak Akses 🔐

### 3 Role User
| Role | Default? | Hak Akses |
|------|----------|--------|
| **USER** | ✅ Ya (saat register) | Halaman publik saja, bisa komentar & bookmark berita |
| **ANGGOTA** | ❌ Dikasih admin | Semua hak USER + akses Dashboard Anggota |
| **ADMIN** | ❌ Dikasih admin | Semua hak + akses Dashboard Admin |

### Alur Pemberian Akses
```
User register via Clerk
       ↓
Role otomatis = USER (tidak bisa akses dashboard)
       ↓
User isi form pendaftaran anggota
       ↓
Status = PENDING
       ↓
Admin approve di dashboard
       ↓
Role berubah: USER → ANGGOTA
Status berubah: PENDING → ACTIVE
       ↓
User sekarang bisa akses Dashboard Anggota
```

### Matriks Akses Halaman
| Halaman | USER | ANGGOTA | ADMIN |
|---------|------|---------|-------|
| Home, Tentang, Kegiatan, Berita, Galeri, Kontak | ✅ | ✅ | ✅ |
| Form Pendaftaran (`/daftar`) | ✅ | ✅ | ✅ |
| Komentar & Bookmark Berita | ✅ | ✅ | ✅ |
| Dashboard Anggota (`/dashboard/anggota`) | ❌ | ✅ | ✅ |
| Dashboard Admin (`/dashboard/admin`) | ❌ | ❌ | ✅ |

### Matriks Akses API
| API | USER | ANGGOTA | ADMIN |
|-----|------|---------|-------|
| `GET` kegiatan, berita, galeri | ✅ | ✅ | ✅ |
| `POST` pendaftaran | ✅ | ✅ | ✅ |
| `POST` komentar, bookmark | ✅ | ✅ | ✅ |
| `GET` profil sendiri | ❌ | ✅ | ✅ |
| `PUT` edit profil | ❌ | ✅ | ✅ |
| `GET` semua members | ❌ | ❌ | ✅ |
| `PATCH` approve/reject, ubah role | ❌ | ❌ | ✅ |
| `POST/PUT/DELETE` CRUD kegiatan, berita, galeri | ❌ | ❌ | ✅ |

## 11. Security Layer 🔒

> Dirancang dengan **defense-in-depth** — keamanan berlapis dari middleware hingga database.

### Layer Keamanan

| # | Layer | Tool | Fungsi |
|---|-------|------|--------|
| 1 | **Auth & Role** | Clerk + role middleware | RBAC 3 level: USER / ANGGOTA / ADMIN |
| 2 | **Input Validation** | Zod | Validasi semua input form & API |
| 3 | **Rate Limiting** | Upstash Redis | Cegah spam & brute force |
| 4 | **Security Headers** | next.config.ts | XSS, Clickjacking, CSP |
| 5 | **File Upload** | Server-side only | Private key tidak pernah ke client |
| 6 | **Database** | Mongoose | Parameterized query, sanitize input |
| 7 | **Secrets** | .env + Vercel | Tidak pernah di-commit ke repo |

### Implementasi Kunci

```ts
// middleware.ts — Auth + Route Protection
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isAdminRoute = createRouteMatcher(['/dashboard/admin(.*)'])
const isProtectedRoute = createRouteMatcher(['/dashboard(.*)'])

export default clerkMiddleware((auth, req) => {
  if (isAdminRoute(req)) auth().protect({ role: 'org:admin' })
  if (isProtectedRoute(req)) auth().protect()
})
```

```ts
// features/members/schemas/register.schema.ts — Zod Validation
import { z } from 'zod'

export const registerSchema = z.object({
  nama: z.string().min(3).max(100),
  email: z.string().email(),
  noHp: z.string().regex(/^[0-9]{10,15}$/),
  alamat: z.string().min(10),
})
```

```ts
// lib/ratelimit.ts — Rate Limiting
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

export const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, '1 m'), // 5 req/menit per IP
})
```

```ts
// next.config.ts — Security Headers
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=()' },
]
```

### `.env.local` tambahan
```env
# Upstash Redis (Rate Limiting)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

---

## 13. Agent Skills (skills.sh) 🤖

> Skill agent yang digunakan untuk membantu pengembangan proyek ini via [skills.sh](https://skills.sh).

### ⭐ Prioritas Tinggi (Wajib)

| Skill | Source | Fungsi |
|-------|--------|--------|
| **next-best-practices** | `vercel-labs/next-skills` | Best practice Next.js 15 (App Router, caching, dll) |
| **vercel-react-best-practices** | `vercel-labs/agent-skills` | Best practice React 19 + Vercel deployment |
| **tailwind-design-system** | `wshobson/agents` | Membangun design system dengan Tailwind CSS |
| **nodejs-backend-patterns** | `wshobson/agents` | Pattern Express.js (routes, middleware, error handling) |
| **typescript-advanced-types** | `wshobson/agents` | Advanced TypeScript types & generics |
| **security-best-practices** | `supercent-io/skills-template` | Keamanan web (XSS, CSRF, auth, dll) |

### 🟡 Prioritas Sedang (Sangat Berguna)

| Skill | Source | Fungsi |
|-------|--------|--------|
| **api-design-principles** | `wshobson/agents` | Prinsip desain REST API yang baik |
| **database-schema-design** | `supercent-io/skills-template` | Desain schema MongoDB yang optimal |
| **shadcn** | `shadcn/ui` | Komponen UI shadcn/ui untuk dashboard |
| **frontend-design** | `anthropics/skills` | Panduan desain frontend modern |
| **deploy-to-vercel** | `vercel-labs/agent-skills` | Deploy client ke Vercel |
| **systematic-debugging** | `obra/superpowers` | Debugging sistematis & terstruktur |

### 🟢 Nice-to-Have (Bonus)

| Skill | Source | Fungsi |
|-------|--------|--------|
| **seo-audit** | `coreyhaines31/marketingskills` | Audit SEO halaman publik |
| **test-driven-development** | `obra/superpowers` | TDD untuk API & components |
| **webapp-testing** | `anthropics/skills` | E2E testing web app |
| **code-review** | `supercent-io/skills-template` | Review kualitas kode |
| **git-commit** | `github/awesome-copilot` | Commit message yang konsisten |
| **api-documentation** | `supercent-io/skills-template` | Dokumentasi API endpoints |
| **web-accessibility** | `supercent-io/skills-template` | Aksesibilitas web |
| **code-refactoring** | `supercent-io/skills-template` | Refactoring kode |

---

> [!TIP]
> **Step selanjutnya yang direkomendasikan:**
> 1. Setup project Next.js dengan `npx create-next-app@latest pramuka-website`
> 2. Tentukan nama sekolah/kampus untuk mengisi konten
> 3. Mulai dari Milestone 1 (Basic Website) terlebih dahulu
