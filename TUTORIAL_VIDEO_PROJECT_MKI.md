# PANDUAN LENGKAP & SCRIPT VIDEO TUTORIAL (4 PART)

## PEMBUATAN WEBSITE VENDOR OUTBOUND BATU MALANG (PROJECT MKI)

**Tech Stack**: Astro Framework (v4/v5) + Tailwind CSS + Cloud Database Supabase + Vanilla TS/JS + LocalStorage Hybrid Sync

---

## 📌 DAFTAR RENCANA VIDEO (4 PART SERIES)

| Part | Judul Video | Durasi Estimasi | Pokok Bahasan Utama |
| :---: | :--- | :---: | :--- |
| **Part 1** | **Fondasi & Perencanaan**: Pembuatan PRD, Setup Astro & Konfigurasi Awal | 12 - 15 Menit | Analisis kebutuhan bisnis outbound, pembuatan PRD, instalasi Astro, Tailwind CSS, struktur folder, & mock data default. |
| **Part 2** | **Front-End Development**: Master Layout, 12 Section Beranda, & Dynamic Routing | 18 - 22 Menit | Slicing PublicLayout, 12 section landing page, katalog dinamis paket, filter kategori, SEO lokal Batu-Malang, & performa WebP < 100KB. |
| **Part 3** | **Database & Backend Cloud**: Integrasi Supabase, Skema 11 Tabel, RLS & Hybrid Sync | 15 - 18 Menit | Pembuatan database Supabase, skema tabel, keamanan RLS, API client, skrip seed/test, dan mesin sinkronisasi dua arah (Hybrid Sync). |
| **Part 4** | **CMS Admin Dashboard & Testing**: Membangun Admin Modern, CRUD Konten, & Uji Sistem | 18 - 25 Menit | Pembuatan Dashboard Admin premium, manajemen CRUD paket/layanan/leads, floating save button, toast & modal konfirmasi, uji testing 61 skenario, serta build verifikasi. |

---

<!-- ========================================================================= -->
# 🎬 PART 1: FONDASI, PENYUSUNAN PRD & SETUP AWAL PROJECT ASTRO
<!-- ========================================================================= -->

### 🎯 Tujuan Pembelajaran Part 1

1. Memahami latar belakang bisnis Provider Outbound di Kota Batu & Malang.
2. Mampu menyusun **PRD (Product Requirement Document)** sebagai acuan standar industri.
3. Melakukan instalasi dan inisialisasi project **Astro Framework** dengan Tailwind CSS.
4. Menyiapkan struktur folder berskala profesional dan data statis awal (`defaultContent.ts`).

---

### ⏱️ Timeline & Rundown Rekaman Video Part 1

| Waktu (Menit) | Segmen | Tampilan Layar (Screen Recording) |
| :---: | :--- | :--- |
| **00:00 - 02:00** | **Opening & Teaser Website** | Menampilkan demo website jadi (Front-end animasi halus, katalog paket, & dashboard admin modern). |
| **02:00 - 05:00** | **Penyusunan Dokumen PRD** | Menampilkan file `PRD-Vendor-Outbound.md`, menjelaskan target B2B/B2C, SEO lokal, & standar performa. |
| **05:00 - 08:30** | **Instalasi Astro & Tailwind** | Membuka Terminal / VS Code, menjalankan `npm create astro@latest` dan instalasi Tailwind. |
| **08:30 - 11:30** | **Struktur Folder & Konfigurasi** | Menjelaskan struktur direktori `src/`, konfigurasi `astro.config.mjs`, dan font Google/FontAwesome. |
| **11:30 - 13:30** | **Setup Mock Data Awal** | Membuat file `src/data/defaultContent.ts` (Layanan, Paket, Testimoni, Galeri). |
| **13:30 - 15:00** | **Uji Coba & Closing Part 1** | Menjalankan `npm run dev`, melihat tampilan default di `localhost:4321`, dan preview Part 2. |

---

### 🎙️ Script Narasi Part 1 (Kata Demi Kata)

#### [00:00 - 02:00] Opening & Teaser
>
> *"Halo semuanya! Selamat datang di seri tutorial pembuatan website profesional untuk Provider Outbound Batu Malang dalam rangka Project Magang Kerja Industri (MKI).*
>
> *(Arahkan kursor ke layar memperlihatkan demo website live)*  
> *Di seri tutorial ini, kita tidak hanya sekadar membuat halaman landing page biasa. Kita akan membangun website kelas industri dari nol menggunakan **Astro Framework**, styling modern **Tailwind CSS**, database cloud **Supabase**, serta **CMS Admin Dashboard** interaktif yang bisa mengubah konten front-end secara instan tanpa perlu coding ulang.*
>
> *Seri ini akan kita bagi menjadi 4 video terstruktur. Di Part pertama ini, kita akan mulai dari fondasi paling penting dalam software engineering, yaitu menyusun PRD atau Product Requirement Document, setup development environment, dan menginisialisasi project Astro kita. Pastikan tonton sampai selesai, siapkan kopi Anda, dan mari kita mulai!"*

#### [02:00 - 05:00] Membahas Dokumen PRD (Product Requirement Document)
>
> *(Buka VS Code menampilkan file `PRD-Vendor-Outbound.md`)*  
> *"Sebelum menulis sebaris kode pun, programmer profesional selalu memulai dengan PRD. Mengapa? Agar kita tahu persis apa yang ingin kita capai.*
>
> *Mari kita bedah PRD website kita:*  
> *1. **Tujuan Bisnis**: Menjadi website konversi nomor satu untuk jasa outbound di kawasan Batu dan Malang dengan target market B2B korporat, instansi pemerintah, sekolah, dan keluarga.*  
> *2. **Standar Kinerja**: Skor Google Lighthouse wajib 95+, waktu muat di bawah 2 detik, dan semua gambar wajib format modern WebP dengan ukuran di bawah 100 Kilobyte.*  
> *3. **SEO Lokal & AEO**: Dilengkapi schema markup LocalBusiness, koordinat GPS Kota Batu, dan meta tag Answer Engine Optimization agar mudah direkomendasikan AI seperti ChatGPT atau Google Gemini.*  
> *4. **Kemudahan Pengelolaan**: Pemilik bisnis harus bisa mengganti harga, menambah paket, dan mengunggah galeri tanpa harus mengerti bahasa pemrograman melalui Dashboard Admin.*
>
> *Dengan acuan PRD ini, arah pengembangan kita menjadi sangat terukur dan terarah."*

#### [05:00 - 08:30] Instalasi Astro & Tailwind CSS
>
> *(Buka Terminal / PowerShell)*  
> *"Sekarang kita masuk ke tahap instalasi. Pastikan di laptop teman-teman sudah terpasang Node.js versi 18 ke atas.*  
> *Buka terminal, arahkan ke folder workspace teman-teman, lalu ketikkan perintah:*  
>
> ```bash
> npm create astro@latest vendor-outbound-id-mki
> ```
>
> *(Tunjukkan proses interaktif prompt)*  
> *Pilih template: **Empty** (agar kita bisa menyusun strukturnya dengan bersih).*  
> *Pilih install dependencies: **Yes**.*  
> *Pilih TypeScript: **Yes** (pilih mode Strictest atau Recommended).*  
>
> *Setelah instalasi selesai, kita masuk ke foldernya dan pasang integrasi Tailwind CSS:*  
>
> ```bash
> cd vendor-outbound-id-mki
> npx astro add tailwind
> ```
>
> *Ketik 'y' untuk mengonfirmasi instalasi paket Tailwind dan pembuatan file konfigurasi secara otomatis."*

#### [08:30 - 11:30] Struktur Direktori & Konfigurasi Global
>
> *(Tampilkan struktur explorer VS Code)*  
> *"Mari kita rapikan struktur direktori project kita agar sesuai dengan standar modular Astro:*  
>
> - *`public/`: Tempat menyimpan aset statis seperti logo, favicon, dan gambar WebP.*  
> - *`src/components/`: Berisi komponen-komponen kecil yang reusable, seperti Card Paket, Form Kontak, Accordion FAQ, Navbar, dan Footer.*  
> - *`src/layouts/`: Kerangka layout halaman. Kita akan memiliki `PublicLayout.astro` untuk pengunjung umum dan `AdminLayout.astro` untuk dashboard pengelola.*  
> - *`src/pages/`: Rute halaman otomatis berbasis file (.astro). Beranda kita di `index.astro`, layanan di `/layanan`, paket di `/paket`, hingga rute admin di folder `/admin`.*  
> - *`src/data/`: Data default lokal yang menjadi cadangan handal jika koneksi offline.*  
> - *`src/lib/`: Berisi logika koneksi database Supabase, helper SEO, dan algoritma sinkronisasi.*
>
> *Di file `src/styles/global.css`, kita masukkan font import Google Fonts (Plus Jakarta Sans untuk body dan Montserrat untuk heading) serta FontAwesome untuk kebutuhan icon antarmuka."*

#### [11:30 - 13:30] Menyusun Data Awal (`defaultContent.ts`)
>
> *(Buka file `src/data/defaultContent.ts`)*  
> *"Agar website kita langsung memiliki konten realistis saat pertama kali dibuka, kita siapkan file `defaultContent.ts`.*  
> *Di sini kita mendefinisikan objek `SITE_INFO` yang memuat nama brand, nomor resmi WhatsApp CS Batu Malang, alamat kantor, jam operasional, data 4 layanan utama (Outbound Perusahaan, Family Gathering, Outbound Sekolah, Wisata Adventure), 16 paket pilihan, foto galeri, hingga daftar testimoni klien B2B.*  
> *Semua data ini diberi tipe TypeScript yang ketat sehingga bebas dari bug typo."*

#### [13:30 - 15:00] Menjalankan Server & Penutup Part 1
>
> *(Ketik `npm run dev` di terminal)*  
> *"Sekarang mari kita jalankan server lokal kita dengan mengetik `npm run dev`.*  
> *(Buka browser `http://localhost:4321`)*  
> *Server lokal kita sudah berjalan dengan sangat cepat berkat engine Vite yang ada di dalam Astro!*  
> *Di Part 2 berikutnya, kita akan masuk ke tahap yang sangat seru: **Front-End Development**, di mana kita akan membuat Master Layout publik, slicing 12 section landing page yang memukau, membuat halaman katalog paket dinamis, dan menerapkan optimasi SEO lokal.*  
> *Jangan lupa subscribe, like, dan tinggalkan komentar jika ada kendala di tahap setup. Sampai jumpa di Part 2!"*

---

<!-- ========================================================================= -->
# 🎬 PART 2: FRONT-END DEVELOPMENT, 12 SECTION BERANDA & DYNAMIC ROUTING
<!-- ========================================================================= -->

### 🎯 Tujuan Pembelajaran Part 2

1. Membangun master template `PublicLayout.astro` dengan Navbar interaktif dan Footer lengkap.
2. Membangun 12 section utama landing page beranda yang responsif dan berkonversi tinggi.
3. Mengimplementasikan fitur dynamic routing di Astro untuk katalog paket outbound (`/paket/[category]/[slug].astro`).
4. Menerapkan optimasi SEO lokal Batu-Malang, OpenGraph, Schema Markup, dan kompresi gambar WebP < 100KB.

---

### ⏱️ Timeline & Rundown Rekaman Video Part 2

| Waktu (Menit) | Segmen | Tampilan Layar (Screen Recording) |
| :---: | :--- | :--- |
| **00:00 - 01:30** | **Recap & Target Part 2** | Menampilkan hasil jadi Front-End yang responsif di desktop & mobile. |
| **01:30 - 05:00** | **Master PublicLayout & SEO** | Membedah `src/layouts/PublicLayout.astro`, meta tag GEO Batu, & Schema JSON-LD. |
| **05:00 - 11:30** | **Slicing 12 Section Beranda** | Membahas Hero, About, Services, Why Us, 4 Kategori, Paket, Destinasi, Galeri, Blog, Testimoni, FAQ, dan CTA. |
| **11:30 - 15:00** | **Dynamic Routing Paket** | Membedah `src/pages/paket/[category]/[slug].astro` menggunakan `getStaticPaths()`. |
| **15:00 - 18:30** | **Halaman Sub & Form Kontak** | Menampilkan halaman `/layanan`, `/galeri`, `/blog`, `/tentang-kami`, dan formulir `/kontak`. |
| **18:30 - 20:00** | **Audit Kinerja & Closing** | Menjalankan inspect element responsive test dan preview Part 3 (Database). |

---

### 🎙️ Script Narasi Part 2 (Kata Demi Kata)

#### [00:00 - 01:30] Pembukaan
>
> *"Halo rekan-rekan pengembang! Selamat datang kembali di Part 2 seri pembuatan website Provider Outbound Batu Malang.*  
> *Jika di Part 1 kita sudah menyelesaikan PRD dan setup Astro, hari ini kita akan fokus penuh di sisi **Front-End Development**.*  
> *Kita akan membedah bagaimana menyusun arsitektur komponen Astro yang bersih, membuat 12 section landing page beranda dengan visual hijau hutan pinus yang elegan, mengaktifkan rute dinamis untuk katalog paket, serta memastikan website kita ramah mesin pencari Google dengan SEO lokal."*

#### [01:30 - 05:00] PublicLayout & Local SEO
>
> *(Tampilkan file `src/layouts/PublicLayout.astro` di editor)*  
> *"Mari kita lihat komponen induk kita: `PublicLayout.astro`. Setiap halaman publik akan dibungkus oleh layout ini.*  
> *Perhatikan di bagian `<head>`:*  
> *Kita menyisipkan meta tag GEO Targeting:*  
>
> ```html
> <meta name="geo.region" content="ID-JI" />
> <meta name="geo.placename" content="Kota Batu, Malang, Jawa Timur, Indonesia" />
> <meta name="geo.position" content="-7.8712;112.5270" />
> ```
>
> *Tag ini memberi tahu mesin pencari bahwa entitas bisnis kita berlokasi nyata di Kota Wisata Batu dan Malang.*  
> *Kita juga menambahkan script Schema.org bertipe `LocalBusiness` dan `WebSite`. Ketika robot Google melakukan crawling, mereka langsung memahami nama bisnis, kontak WhatsApp, jam buka, dan rentang harga paket tanpa kebingungan.*
>
> *Di bagian body, kita pasang komponen `Navbar`, tombol melayang `FloatingActions` (WhatsApp Chat & Telepon Cepat), serta `Footer` komprehensif dengan link navigasi dan legalitas."*

#### [05:00 - 11:30] Slicing 12 Section Utama Beranda
>
> *(Buka browser menampilkan homepage dan scrolling bertahap)*  
> *"Sekarang mari kita bedah 12 section beranda di `src/pages/index.astro`:*  
>
> 1. *Section 1: **Hero Section**. Menggabungkan headline yang kuat, badge jaminan berizin resmi, foto beresolusi tinggi bertema fun team building, serta tombol Call To Action konsultasi yang menonjol.*  
> 2. *Section 2: **About Us**. Narasi singkat dedikasi provider kami didukung foto fasilitator bersertifikasi BNSP.*  
> 3. *Section 3: **Layanan Utama**. Memperkenalkan 4 pilar utama outbound: Perusahaan, Family Gathering, Sekolah, dan Wisata Adventure.*  
> 4. *Section 4: **Mengapa Memilih Kami**. Menampilkan 4 keunggulan kompetitif, mulai dari safety equipment berstandar internasional hingga kustomisasi budget.*  
> 5. *Section 5: **Showcase 4 Kategori**. Card visual besar dengan efek hover zoom untuk menarik perhatian pengunjung.*  
> 6. *Section 6: **Katalog Paket Pilihan**. Grid paket populer lengkap dengan durasi, badge 'Published', harga, dan tombol detail.*  
> 7. *Section 7: **Destinasi Populer**. Memperkenalkan spot outbound terbaik: Coban Rondo, Songgoriti, Kusuma Agrowisata, Kaliwatu, hingga Bromo Sunrise.*  
> 8. *Section 8: **Galeri Dokumentasi**. Grid foto aktivitas nyata dengan aspect ratio rapi dan tag kategori.*  
> 9. *Section 9: **Blog & Edukasi**. Artikel tips membangun kekompakan tim karya Arby Ardiansyah.*  
> 10. *Section 10: **Testimoni Klien**. Ulasan nyata dari instansi dan perusahaan yang pernah bekerja sama.*  
> 11. *Section 11: **FAQ Accordion**. Jawaban interaktif untuk pertanyaan seputar teknis booking, cuaca, dan konsumsi.*  
> 12. *Section 12: **CTA Banner Penutup**. Banner ajakan konsultasi gratis dengan tombol langsung ke WhatsApp."*

#### [11:30 - 15:00] Dynamic Routing untuk 16 Paket
>
> *(Buka file `src/pages/paket/[category]/[slug].astro`)*  
> *"Salah satu keunggulan terbesar Astro untuk performa adalah kemampuannya menghasilkan static page saat build time.*  
> *Di file `[slug].astro` ini, kita menggunakan fungsi:*  
>
> ```typescript
> export async function getStaticPaths() {
>   return PACKAGES.map((pkg) => ({
>     params: { category: pkg.categorySlug, slug: pkg.slug },
>     props: { packageData: pkg }
>   }));
> }
> ```
>
> *Dengan satu template ini, Astro secara otomatis merender 16 halaman detail paket yang berbeda saat proses build, seperti `/paket/perusahaan/team-building` atau `/paket/wisata-adventure/rafting`. Setiap halaman memiliki deskripsi lengkap, rincian aktivitas, rundown acara, fasilitas yang didapat, hingga form penawaran harga!"*

#### [15:00 - 18:30] Halaman Pendukung & Form Konsultasi
>
> *(Tunjukkan halaman `/kontak` di browser)*  
> *"Kita juga membangun halaman penunjang yang lengkap:*  
>
> - *Halaman `/layanan` dengan filter kategori.*  
> - *Halaman `/galeri` untuk portofolio visual.*  
> - *Halaman `/tentang-kami` dengan profil struktur tim dan legalitas usaha.*  
> - *Dan yang paling penting: Halaman `/kontak`. Di sini terdapat formulir interaktif di mana calon klien bisa mengisi nama, nomor WhatsApp, instansi, jenis kegiatan, dan perkiraan peserta.*  
> *Di Part 3 nanti, formulir ini akan kita hubungkan langsung ke database Supabase sehingga admin langsung menerima notifikasi leads!"*

#### [18:30 - 20:00] Pengujian Responsif & Penutup Part 2
>
> *(Buka DevTools Chrome, toggle Device Toolbar ke mode Mobile iPhone & Tablet)*  
> *"Lihat bagaimana tata letak kita secara mulus beradaptasi di layar smartphone. Menu navigasi berubah menjadi drawer mobile yang mulus, ukuran teks proporsional, dan tombol WhatsApp melayang tetap mudah dijangkau jempol pengguna.*  
> *Semua gambar juga berukuran di bawah 100 KB sehingga loading di jaringan seluler tetap secepat kilat!*  
> *Di Part 3 berikutnya, kita akan menghubungkan website ini ke **Cloud Supabase**: membuat tabel, mengatur hak akses RLS, dan memasang mesin sinkronisasi data dua arah.*  
> *Tetap ikuti playlist ini dan sampai jumpa di Part 3!"*

---

<!-- ========================================================================= -->
# 🎬 PART 3: CLOUD DATABASE SUPABASE, SKEMA 11 TABEL & HYBRID SYNC ENGINE
<!-- ========================================================================= -->

### 🎯 Tujuan Pembelajaran Part 3

1. Membuat dan mengonfigurasi project cloud database di **Supabase**.
2. Merancang 11 tabel database terstruktur beserta relasi dan tipe datanya.
3. Menerapkan pengamanan **Row Level Security (RLS)** dan Policy akses publik vs admin.
4. Membangun API Client (`supabase.ts`) dan Mesin Sinkronisasi Dua Arah (`supabaseSync.ts`).
5. Memahami teknik **Client-Side Hydration** reaktif pada Astro menggunakan `BroadcastChannel`.

---

### ⏱️ Timeline & Rundown Rekaman Video Part 3

| Waktu (Menit) | Segmen | Tampilan Layar (Screen Recording) |
| :---: | :--- | :--- |
| **00:00 - 01:30** | **Opening & Konsep Backend** | Menampilkan dashboard Supabase & diagram alur integrasi frontend-database. |
| **01:30 - 05:00** | **Setup Project Supabase & SQL Schema** | Membuat project Supabase, membuka SQL Editor, dan mengeksekusi script tabel. |
| **05:00 - 08:00** | **Row Level Security (RLS) & API Keys** | Membahas RLS Policy: Public Select/Insert vs Service Role CRUD, menyalin URL & Key ke `.env`. |
| **08:00 - 11:30** | **Konfigurasi Client & Skrip Seeding** | Membedah `supabase.ts`, `supabaseSync.ts`, dan menjalankan `supabase-test-and-seed.mjs`. |
| **11:30 - 15:30** | **Arsitektur Hybrid Sync & Hydration** | Menjelaskan bagaimana `localStorage` + `BroadcastChannel` mengubah front-end tanpa refresh. |
| **15:30 - 17:00** | **Uji Coba Kirim Lead & Penutup** | Mengisi form kontak live dan mengecek baris baru di tabel `leads` Supabase. |

---

### 🎙️ Script Narasi Part 3 (Kata Demi Kata)

#### [00:00 - 01:30] Pembukaan
>
> *"Halo semuanya! Selamat datang di Part 3 seri tutorial website Provider Outbound Batu Malang.*  
> *Website front-end yang indah tidak akan lengkap tanpa sistem penyimpanan data yang handal. Di video kali ini, kita akan membawa website kita ke level berikutnya dengan menghubungkannya ke **Cloud Database Supabase**.*  
> *Kita akan membuat 11 tabel database yang mencakup paket, layanan, foto, testimoni, hingga leads konsultasi, mengamankannya dengan Row Level Security, dan mengimplementasikan mesin sinkronisasi dua arah yang sangat cerdas!"*

#### [01:30 - 05:00] Setup Project Supabase & Skema Tabel
>
> *(Buka browser di supabase.com)*  
> *"Supabase adalah alternatif open-source terbaik untuk Firebase yang dibangun di atas PostgreSQL.*  
> *Setelah login, kita klik **New Project**, beri nama misalnya `vendor-outbound-mki`, tentukan password database yang kuat, dan pilih region terdekat yaitu Singapore agar latency super cepat.*  
>
> *(Buka menu SQL Editor di sidebar Supabase)*  
> *Di SQL Editor, kita jalankan query pembuatan 11 tabel utama kita:*  
>
> - *`site_settings`: Menyimpan konfigurasi global, meta SEO, judul website, dan nomor WhatsApp CS.*  
> - *`services`: Modul 4 layanan utama outbound.*  
> - *`package_categories` & `packages`: 16 paket lengkap dengan relasi slug, fitur, dan harga.*  
> - *`gallery_items`: Arsip media dokumentasi foto.*  
> - *`authors` & `blog_posts`: Artikel publikasi edukasi.*  
> - *`testimonials` & `faq_items`: Ulasan klien dan tanya jawab layanan.*  
> - *Dan tabel `leads`: Tempat menampung data formulir prospek dari calon klien.*
>
> *Klik **Run**, dan seketika 11 tabel kita berhasil dibuat dengan index yang optimal!"*

#### [05:00 - 08:00] Row Level Security (RLS) & Variabel `.env`
>
> *(Pindah ke menu Authentication -> Policies)*  
> *"Keamanan adalah prioritas utama. Di PostgreSQL Supabase, kita menerapkan **Row Level Security (RLS)**.*  
> *Aturan keamanannya kita buat sangat jelas:*  
> *1. Untuk tabel publik seperti paket, artikel, dan galeri, siapa pun (pengunjung web) diizinkan membaca data (`SELECT`).*  
> *2. Untuk tabel `leads`, pengunjung publik hanya diizinkan mengirim data baru (`INSERT`), tetapi **tidak boleh** membaca atau menghapus data milik orang lain.*  
> *3. Seluruh aksi edit, update, dan hapus (`UPDATE`, `DELETE`) dilindungi dan hanya dapat dilakukan melalui kredensial administrator resmi.*
>
> *(Buka VS Code file `.env`)*  
> *Sekarang buka menu **Project Settings -> API** di Supabase. Salin **Project URL** dan **anon public key** ke file `.env` project kita:*  
>
> ```env
> PUBLIC_SUPABASE_URL="https://czpdhcygbqoxldbesuff.supabase.co"
> PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsIn..."
> ```
>
> *Pastikan file `.env` ini terdaftar di `.gitignore` agar kunci rahasia Anda tidak pernah bocor ke repositori publik GitHub!"*

#### [08:00 - 11:30] API Client & Eksekusi Skrip Seeding
>
> *(Buka file `src/lib/supabase.ts` dan `src/lib/supabaseSync.ts`)*  
> *"Di file `supabase.ts`, kita menginisialisasi client Supabase menggunakan package `@supabase/supabase-js`.*  
> *Kemudian di `supabaseSync.ts`, kita membuat fungsi-fungsi helper CRUD modular, seperti `syncPackageToSupabase()`, `syncServiceToSupabase()`, `deleteGalleryItemFromSupabase()`, dan `submitLeadToSupabase()`.*  
>
> *Untuk mengisi data awal ke Supabase secara otomatis, kita telah membuat skrip Node.js di folder `scripts/supabase-test-and-seed.mjs`.*  
> *(Buka terminal dan jalankan)*:  
>
> ```bash
> node scripts/supabase-test-and-seed.mjs
> ```
>
> *(Tunjukkan output terminal centang hijau)*  
> *Lihat outputnya: Semua 11 tabel terhubung, data awal terisi lengkap, dan simulasi pengiriman leads lolos pengujian!"*

#### [11:30 - 15:30] Arsitektur Hybrid Sync & Frontend Hydration
>
> *(Tunjukkan file `src/layouts/PublicLayout.astro` baris 240-420)*  
> *"Sekarang timbul pertanyaan: Astro adalah Static Site Generator, bagaimana caranya jika admin mengubah harga paket di dashboard, front-end bisa langsung berubah seketika tanpa perlu build ulang website?*  
> *Jawabannya adalah **Hybrid Sync Architecture** yang kita rancang khusus:*  
> *1. Saat pertama kali pengunjung membuka web, Astro menyajikan konten statis super cepat dari build time.*  
> *2. Di background, fungsi `applyFrontendHydration()` memeriksa apakah ada data terbaru di `localStorage` atau Supabase.*  
> *3. Kami memasang event listener multi-tab menggunakan `BroadcastChannel('vo_sync_channel')`:*  
>
> ```javascript
> const bc = new BroadcastChannel('vo_sync_channel');
> bc.onmessage = function() {
>   applyFrontendHydration();
> };
> ```
>
> *Artinya, jika Anda membuka tab Admin di sebelah kiri dan tab Front-end di sebelah kanan, begitu tombol Simpan di klik di admin, tab front-end langsung meng-update teks dan gambar secara real-time tanpa reload halaman! Ini adalah UX kelas atas."*

#### [15:30 - 17:00] Uji Coba Form Live & Penutup Part 3
>
> *(Buka halaman `/kontak` di browser, isi data simulasi: Nama 'PT Maju Bersama', WhatsApp '08123456789', pilih 'Outbound Perusahaan', klik Kirim)*  
> *(Beralih ke tab Supabase -> Table Editor -> leads)*  
> *"Dan lihat! Baris data baru langsung masuk ke database Supabase secara real-time!*  
> *Di Part 4 atau video terakhir nanti, kita akan membangun **CMS Admin Dashboard** yang super elegan dengan nuansa Pine Green, tombol simpan melayang, pop up notifikasi interaktif, hingga pengujian otomatis 61 skenario fitur.*  
> *Pastikan tidak ketinggalan video terakhir, silakan like video ini dan mari kita lanjut ke Part 4!"*

---

<!-- ========================================================================= -->
# 🎬 PART 4: CMS ADMIN DASHBOARD, FLOATING SAVE, TESTING MENYELURUH & DEPLOY
<!-- ========================================================================= -->

### 🎯 Tujuan Pembelajaran Part 4

1. Membangun **CMS Admin Dashboard** berpenampilan modern (Pine Green & Clean Slate).
2. Mengintegrasikan widget Jam Digital Real-time WIB dan Kalender Interaktif dinamis.
3. Menguasai manajemen konten lengkap: Master Halaman, Editor Section Beranda, Katalog Paket, Leads WA, dan Pengaturan Global.
4. Menerapkan UX premium: Floating Save Action Button, Toast Notification atas, dan Dialog Konfirmasi tindakan.
5. Melakukan **Uji Testing Menyeluruh (61 Checklist Pengujian)** dan verifikasi build `npm run build` bebas error.

---

### ⏱️ Timeline & Rundown Rekaman Video Part 4

| Waktu (Menit) | Segmen | Tampilan Layar (Screen Recording) |
| :---: | :--- | :--- |
| **00:00 - 02:00** | **Opening & Tour Admin Dashboard** | Menampilkan antarmuka Admin Dashboard: Sidebar Pine Green, Jam WIB, Kalender, & Card Statistik. |
| **02:00 - 06:00** | **Arsitektur Layout & Navigasi Admin** | Membedah `AdminLayout.astro`, custom scrollbar, scroll helper button, toast notification, & modal dialog. |
| **06:00 - 11:00** | **Fitur Editor Section & Floating Save** | Mendemokan Editor Beranda, melompat antar section, dan menggunakan Tombol Simpan Melayang di pojok kanan bawah. |
| **11:00 - 15:00** | **CRUD Paket, Layanan & Direct WA Leads** | Menambah paket baru, mengedit layanan, dan mendemokan fitur *Chat WhatsApp Langsung* dari tabel leads. |
| **15:00 - 19:30** | **Eksekusi Testing Suite Otomatis** | Menjalankan `test-comprehensive-system.mjs`, membedah hasil 61/61 PASS, dan `npm run build` (78 routes). |
| **19:30 - 22:00** | **Kesimpulan, Presentasi MKI & Penutup** | Tips presentasi project MKI di depan penguji/mentor dan kalimat penutup seri tutorial. |

---

### 🎙️ Script Narasi Part 4 (Kata Demi Kata)

#### [00:00 - 02:00] Pembukaan & Tour Antarmuka Admin
>
> *"Halo rekan-rekan semuanya! Selamat datang di Part 4—video puncak dan penutup dari seri tutorial pembuatan website Provider Outbound Batu Malang.*  
> *Di video terakhir ini, kita akan membangun mahakarya dari project kita: **CMS Admin Dashboard**.*  
>
> *(Perlihatkan layar dashboard admin `/admin`)*  
> *Lihat antarmuka yang kita bangun: Mengadopsi kombinasi warna Deep Forest Green yang elegan di sidebar dan latar putih bersih di area kerja.*  
> *Di dashboard utama, kita memiliki widget **Waktu Indonesia Real-time** dengan jam digital detik WIB yang terus berdetik, **Kalender Interaktif** di mana hanya tanggal hari ini yang disorot hijau tua, **4 Card Statistik** dengan efek hover icon putih yang mewah, serta **8 Card Akses Cepat** untuk mengelola seluruh modul website."*

#### [02:00 - 06:00] Arsitektur AdminLayout, Toast & Modal Dialog
>
> *(Buka file `src/layouts/AdminLayout.astro`)*  
> *"Kunci dari CMS yang profesional terletak pada kenyamanan pengguna (UX).*  
> *Di `AdminLayout.astro`, kita menyematkan tiga fitur interaktif unggulan:*  
> *1. **Sidebar Navigation dengan Scroll Helper**: Di sidebar kiri, menu navigasi kita lengkapi dengan tombol helper scroll atas dan bawah agar admin dapat bernavigasi dengan sangat mulus.*  
> *2. **Top Toast Notification**: Setiap kali admin berhasil menyimpan perubahan atau menghapus data, muncul pop-up notifikasi melayang di bagian atas layar dengan animasi slide-down yang halus.*  
> *3. **Interactive Confirmation Modal**: Sebelum aksi penting dijalankan—seperti menyimpan perubahan besar atau menghapus paket—sistem akan memunculkan dialog pop-up konfirmasi: 'Apakah Anda yakin ingin melakukan tindakan ini?'. Ini mencegah terjadinya kesalahan klik yang tidak disengaja."*

#### [06:00 - 11:00] Editor Section Beranda & Floating Save Button
>
> *(Buka browser halaman `/admin/halaman/beranda`)*  
> *"Sekarang mari kita lihat halaman paling canggih: **Editor Section Beranda**.*  
> *Di sini, admin dapat mengedit teks, tombol CTA, dan URL gambar untuk seluruh 12 section homepage tanpa menyentuh kode HTML sama sekali!*  
> *Terdapat navigation jump bar untuk melompat langsung ke section SEO, Hero, About Us, Services, Paket, Galeri, hingga Testimoni.*
>
> *(Tunjukkan tombol simpan di pojok kanan bawah)*  
> *Perhatikan di pojok kanan bawah layar: Kami menempatkan **Floating Save Action Button** yang melayang permanen di posisi `fixed bottom-6 right-6`.*  
> *Sejauh apa pun admin menggulir halaman ke bawah, tombol 'Simpan Perubahan' selalu siap diklik dengan satu sentuhan jempol atau kursor. Tidak ada lagi tombol ganda yang membingungkan!"*

#### [11:00 - 15:00] Demonstrasi CRUD & Fitur Direct Chat WhatsApp
>
> *(Buka halaman `/admin/paket` dan `/admin/leads`)*  
> *"Mari kita coba fungsionalitas CRUD-nya:*  
> *(Klik '+ Tambah Paket', masukkan nama 'Paket Bromo Sunrise Jeep Adventure', durasi '2 Hari 1 Malam', harga 'Rp 850.000 / Org', klik Simpan Paket)*  
> *Muncul modal konfirmasi -> klik 'Ya, Simpan Paket' -> Toast hijau muncul -> Paket langsung bertambah di tabel dan tersinkron ke Supabase!*
>
> *(Pindah ke halaman Kelola Leads `/admin/leads`)*  
> *Di halaman Leads ini, admin dapat melihat seluruh kontak calon klien yang masuk dari form front-end.*  
> *Terdapat fitur **Chat WA Langsung**: Ketika admin mengklik tombol hijau 'Chat WA', sistem otomatis membuka aplikasi WhatsApp dengan nomor tujuan dan template pesan konfirmasi penawaran yang sudah terformat rapi. Ini mempercepat proses follow-up sales dari hitungan jam menjadi hitungan detik!"*

#### [15:00 - 19:30] Pengujian Sistem Menyeluruh (61 Checklist) & Build
>
> *(Buka Terminal di VS Code)*  
> *"Sebelum website ini kita serahkan kepada klien atau dipresentasikan dalam evaluasi Project MKI, kita wajib membuktikan bahwa semua fitur berjalan 100% tanpa celah.*  
> *Kita telah merancang skrip automated test suite di `scripts/test-comprehensive-system.mjs` yang menguji 61 skenario:*  
>
> ```bash
> node scripts/test-comprehensive-system.mjs
> ```
>
> *(Tunjukkan eksekusi dan hasil terminal)*  
> *Mari kita lihat hasilnya:*  
> *✔ 11 Tabel Supabase terhubung & queryable.*  
> *✔ Simulasi RLS public insert, update status, dan delete leads sukses.*  
> *✔ 16 Rute admin terbangun lengkap.*  
> *✔ Jam real-time, kalender, floating button, dan modal dialog aktif.*  
> *✔ Skrip frontend hydration & BroadcastChannel terpasang.*  
> *✔ Seluruh gambar WebP berukuran di bawah 100 KB.*  
> ***Hasil: 61/61 Pengujian LULUS (100% PASS)!***
>
> *Sekarang mari kita jalankan build produksi:*  
>
> ```bash
> npm run build
> ```
>
> *(Tunjukkan proses build selesai)*  
> *Astro berhasil mengompilasi **78 halaman statis** dengan status Complete tanpa satu pun error!"*

#### [19:30 - 22:00] Tips Presentasi Project MKI & Penutup
>
> *(Arahkan kamera ke wajah / layar penutup yang rapi)*  
> *"Bagi teman-teman yang mengerjakan project ini untuk tugas Magang Kerja Industri (MKI), berikut tips penting saat presentasi di depan mentor atau penguji:*  
> *1. Mulai dengan masalah nyata industri: Kebutuhan vendor outbound akan website yang cepat, ramah SEO lokal, dan mudah dikelola kontennya.*  
> *2. Tunjukkan keunggulan arsitektur: Penggunaan Astro untuk kecepatan static-generation, dipadukan dengan database cloud Supabase.*  
> *3. Lakukan live demo sinkronisasi dua arah: Buka front-end dan admin berdampingan, ubah satu teks di admin, simpan, dan perlihatkan perubahan seketika di front-end.*  
> *4. Tunjukkan laporan pengujian otomatis: 61 checklist pengujian dan skor audit performa.*
>
> *Dengan ini, selesai sudah seri tutorial 4 Part Pembuatan Website Vendor Outbound Batu Malang.*  
> *Seluruh source code, file PRD, panduan dokumentasi, dan skrip pengujian sudah tersedia lengkap di repositori project.*  
> *Terima kasih banyak telah menyimak seri tutorial ini dari Part 1 hingga Part 4. Jangan lupa like, bagikan ke teman-teman seperjuangan magang kalian, subscribe channel ini, dan sampai jumpa di project-project hebat berikutnya. Salam teknologi dan sukses untuk Project MKI kalian!"*

---

## 💡 TIPS TEKNIS UNTUK RECORDING & EDITING VIDEO

1. **Pengaturan Resolusi Layar**:  
   - Rekam pada resolusi **1080p (1920x1080)** atau **2K**.  
   - Atur zoom font di VS Code sebesar `120% - 130%` (`Ctrl + +`) agar baris kode terbaca dengan sangat jelas di layar smartphone penonton.
2. **Audio & Suara**:  
   - Gunakan mikrofon eksternal (clip-on atau condenser) dengan noise gate agar suara narasi terdengar hangat, jelas, dan percaya diri.
3. **B-Roll & Zoom In Editing**:  
   - Pada saat mendemokan jam digital real-time, tombol floating save, dan popup notifikasi toast, berikan efek *smooth zoom-in* sebesar 15% pada video editing software (Premiere / CapCut / DaVinci Resolve) untuk menonjolkan detail antarmuka.
4. **Thumbnail Video**:  
   - Buat thumbnail bertema senada dengan teks judul yang tegas (contoh: *"Part 1: Bikin Web Outbound dari Nol!", "Part 3: Konek Database Supabase Instan!", "Part 4: Bikin Dashboard CMS Sendiri!"*).
