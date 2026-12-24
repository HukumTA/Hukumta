# ⚖️ HUKUMTA — Aksesibel untuk Semua

Website resmi dan platform *LegalTech* **HUKUMTA**, layanan legalitas usaha di Indonesia yang membantu masyarakat dan pelaku bisnis mengurus pendirian PT & CV, perizinan berusaha **OSS-RBA**, hingga pendaftaran dan perlindungan merek (**HKI / DJKI**) secara cepat, transparan, dan terpercaya.

Proyek ini dibangun menggunakan arsitektur **Monorepo Terpadu**:
- **Frontend:** Vanilla JavaScript (ES Modules) **Single Page Application (SPA)** + **Tailwind CSS** (CDN) + **Lucide Icons**, dilengkapi halaman *Link-in-Bio* mandiri (`/links`).
- **Backend:** **Node.js** & **Express.js** REST API dengan security headers, CORS policy, dan rate limiter.
- **Database Layer (Unified Cascade):** **Prisma ORM** (PostgreSQL / Supabase) → **Supabase Client** → **SQLite Lokal** sebagai *zero-config fallback* otomatis.
- **Deployment:** **Vercel** (`vercel.json` serverless API + static frontend).

---

## ✨ Fitur & Halaman Utama

- **Beranda (`#/`)** — Ringkasan layanan, keunggulan, alur kerja, dan akses cepat ke tools legalitas.
- **Layanan Legalitas:**
  - Pendirian PT, PT Perorangan, CV, & PT PMA (`#/layanan/pendirian`)
  - Perizinan Usaha OSS-RBA & PB-UMKU (`#/layanan/perizinan`)
  - Dokumen Perusahaan, Perubahan Akta & RUPS (`#/layanan/dokumen`)
  - Pendaftaran Merek, Hak Cipta & Paten HKI (`#/layanan/hki`)
- **Tools Legalitas Interaktif (Gratis):**
  - Cek Ketersediaan Nama PT sesuai PP 43/2011 (`#/tools/cek-pt`)
  - Cek Kemiripan Merek PDKI 45 Kelas Nice (`#/tools/cek-merek`)
  - Katalog KBLI 2020 & Tingkat Risiko OSS (`#/tools/cek-kbli`)
- **Live Tracking Order (`#/tracking`)** — Pelacakan progres berkas secara *real-time*.
- **Konsultasi & Kalkulator Biaya (`#/konsultasi`)** — Estimasi biaya & pengiriman permohonan.
- **Tentang Kami (`#/tentang-kami`)** & **Kontak (`#/kontak`)** — Profil tim, alamat kantor Makassar, dan peta Google Maps.
- **Halaman Bio Link (`/links`)** — Halaman ala Linktree untuk bio Instagram & TikTok (Website, WhatsApp Admin, Instagram, TikTok, serta embed Google Maps & tombol arah).

---

## 🚀 Cara Menjalankan Proyek

Pastikan sudah menginstal:
- **Node.js** versi 18 atau lebih tinggi (termasuk `npm`)
- **Git**

Langkah menjalankan secara lokal:

```bash
git clone https://github.com/<username>/Hukumta.git
cd Hukumta
npm install
npm start
```

Lalu akses melalui browser:
- **Website Utama:** http://localhost:3000/
- **Halaman Link-in-Bio:** http://localhost:3000/links/
- **Health Check API:** http://localhost:3000/api/health
- **Status Database:** http://localhost:3000/api/database/status

> **Catatan Tanpa `.env`:** Jika file `.env` belum dibuat atau `DATABASE_URL` belum diisi, server tetap berjalan normal menggunakan **SQLite lokal** (`database/sqlite/legalta.sqlite`) sebagai *fallback* otomatis.

---

## 🛠️ Available Scripts

Daftar perintah yang tersedia di `package.json`:

```bash
# Menjalankan Aplikasi
npm start                 # Menjalankan server Express + frontend SPA (port 3000)
npm run dev               # Menjalankan server Express (alias npm start)
npm run build             # Generate Prisma Client (prisma generate)

# Database Lokal (SQLite)
npm run db:init           # Inisialisasi & seed database SQLite lokal
npm run db:seed           # Alias inisialisasi & seed SQLite lokal

# Database Cloud (Prisma ORM & Supabase)
npm run db:supabase       # Verifikasi koneksi Supabase
npm run prisma:generate   # Generate Prisma Client
npm run prisma:push       # Sinkronisasi schema Prisma ke database PostgreSQL/Supabase
npm run prisma:seed       # Mengisi data awal via Prisma
npm run prisma:studio     # Membuka antarmuka visual Prisma Studio
```

---

## 🗄️ Konfigurasi Database (Opsional untuk Production)

Jika ingin menghubungkan ke **PostgreSQL / Supabase**, salin `.env.example` menjadi `.env` lalu isi variabel berikut:

```env
PORT=3000

# Prisma PostgreSQL (Supabase Pooler & Direct)
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# Supabase Client (Opsional)
SUPABASE_URL=https://[PROJECT-REF].supabase.co
SUPABASE_ANON_KEY=[ANON-KEY]
```

Kemudian jalankan:

```bash
npm run prisma:push
npm run prisma:seed
```

---

## ✅ Format Penulisan Commit (Conventional Commits)

Gunakan format **Conventional Commits** agar riwayat perubahan rapi dan mudah dilacak:

| Tag (`type`) | Kapan Dipakai | Contoh Penggunaan |
| --- | --- | --- |
| `feat` | Menambahkan fitur atau halaman baru | `feat(links): add bio link page and update office address` |
| `fix` | Memperbaiki bug atau kesalahan tampilan/logic | `fix(ui): resolve dropdown z-index overlap on hero` |
| `style` | Perubahan tampilan, CSS, spasi, atau layout | `style(ui): refine mobile spacing on linktree page` |
| `refactor` | Perapihan struktur kode tanpa ubah perilaku | `refactor(api): extract validator helper` |
| `docs` | Perubahan dokumentasi saja | `docs(readme): update project structure and setup guide` |
| `chore` | Tugas teknis non-fungsional / konfigurasi | `chore(config): update vercel rewrite rules` |

**Format Umum:**

```bash
<type>(<scope>): <deskripsi singkat>
```

---

## 📁 Struktur Folder

```bash
.
├── api/
│   └── index.js                      # Entrypoint serverless function Vercel
├── backend/
│   └── src/
│       ├── server.js                 # Express server, static SPA & error handler
│       ├── routes/
│       │   └── api.js                # Routing REST API (/api/*)
│       ├── controllers/
│       │   ├── consultationsController.js
│       │   ├── ordersController.js
│       │   ├── servicesController.js
│       │   └── toolsController.js
│       ├── middleware/
│       │   └── security.js           # Security headers, CORS & rate limiting
│       └── services/
│           ├── kbliEngine.js         # Pencarian & penentuan risiko KBLI
│           ├── merekMatcher.js       # Deteksi kemiripan fonetik merek PDKI
│           └── ptValidator.js        # Validasi nama PT (PP 43/2011)
├── database/
│   ├── db.js                         # Unified adapter (Prisma → Supabase → SQLite)
│   ├── prisma.js                     # Repository layer Prisma Client
│   ├── supabase.js                   # Repository layer Supabase
│   ├── supabase_init.js              # CLI cek koneksi Supabase
│   ├── supabase_setup.sql            # Skrip SQL setup untuk Supabase
│   └── sqlite/
│       ├── init.js                   # Inisialisasi SQLite lokal
│       ├── schema.sql                # DDL tabel SQLite
│       └── seed.sql                  # Data awal SQLite
├── frontend/
│   ├── index.html                    # Entrypoint utama SPA
│   ├── links/
│   │   └── index.html                # Halaman Link-in-Bio (/links)
│   ├── assets/                       # Logo, foto tim & aset gambar
│   └── js/
│       ├── app.js                    # SPA hash router & lifecycle controller
│       ├── api.js                    # Centralized API client
│       ├── components/
│       │   ├── customClassSelect.js  # Selector 45 Kelas Nice
│       │   ├── footer.js             # Footer global
│       │   ├── navbar.js             # Navbar sticky & mobile drawer
│       │   └── toast.js              # Notifikasi toast
│       ├── data/
│       │   └── niceClasses.js        # Data 45 Kelas Nice HKI
│       ├── utils/
│       │   └── sanitize.js           # Sanitasi output HTML/input
│       └── views/                    # Halaman modular SPA
│           ├── homeView.js
│           ├── pendirianView.js
│           ├── perizinanView.js
│           ├── dokumenView.js
│           ├── hkiView.js
│           ├── cekPtView.js
│           ├── cekMerekView.js
│           ├── cekKbliView.js
│           ├── trackingView.js
│           ├── tentangView.js
│           ├── konsultasiView.js
│           └── kontakView.js
├── prisma/
│   ├── schema.prisma                 # Skema database PostgreSQL (Prisma ORM)
│   └── seed.js                       # Seeder database via Prisma
├── .env.example                      # Template environment variables
├── package.json                      # Konfigurasi monorepo & scripts
├── PRD.Md                            # Product Requirements Document
├── ERD.Md                            # Entity Relationship Diagram
└── vercel.json                       # Konfigurasi routing & output Vercel
```

---

## 🌍 Routing Halaman

| URL / Route | Sumber File | Fungsi |
| --- | --- | --- |
| `/#/` | `frontend/js/views/homeView.js` | Halaman beranda utama |
| `/#/layanan/pendirian` | `frontend/js/views/pendirianView.js` | Layanan pendirian PT & CV |
| `/#/layanan/perizinan` | `frontend/js/views/perizinanView.js` | Layanan perizinan OSS & PB-UMKU |
| `/#/layanan/dokumen` | `frontend/js/views/dokumenView.js` | Perubahan akta & RUPS |
| `/#/layanan/hki` | `frontend/js/views/hkiView.js` | Pendaftaran Merek, Cipta & Paten |
| `/#/tools/cek-pt` | `frontend/js/views/cekPtView.js` | Tool cek ketersediaan nama PT |
| `/#/tools/cek-merek` | `frontend/js/views/cekMerekView.js` | Tool cek kemiripan merek PDKI |
| `/#/tools/cek-kbli` | `frontend/js/views/cekKbliView.js` | Kamus KBLI 2020 & tingkat risiko |
| `/#/tracking` | `frontend/js/views/trackingView.js` | Live tracking status permohonan |
| `/#/tentang-kami` | `frontend/js/views/tentangView.js` | Profil, tim, & lokasi kantor |
| `/#/konsultasi` | `frontend/js/views/konsultasiView.js` | Form konsultasi & kalkulator biaya |
| `/#/kontak` | `frontend/js/views/kontakView.js` | Kontak, peta lokasi & form pesan |
| `/links` | `frontend/links/index.html` | Halaman Link-in-Bio (IG & TikTok) |

---

## 🚀 Deployment

Proyek ini di-deploy menggunakan **Vercel** dengan konfigurasi di `vercel.json`:
- Folder statis frontend disajikan dari `frontend/`.
- Endpoint `/api/*` diarahkan ke `api/index.js`.
- Rute `/links` dan `/links/` diarahkan ke `frontend/links/index.html`.
- Rute SPA lainnya diarahkan ke `frontend/index.html`.

---

## 📮 Kantor & Kontak

- **Alamat:** Jl. Daeng Ramang, Perum. Permata Sudiang Raya Blok L6, No. 17, Kel. Laikang, Kec. Biringkanaya, Kota Makassar, Sulawesi Selatan
- **Email:** hukumta.unhas@gmail.com
- **Instagram:** [@hukumta](https://www.instagram.com/hukumta/)
- **Google Maps:** [Lokasi Kantor HUKUMTA](https://maps.app.goo.gl/4bMEUnBKCmas8txTA)
