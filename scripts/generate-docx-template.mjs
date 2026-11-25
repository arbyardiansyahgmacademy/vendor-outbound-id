import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import fs from "fs";
import path from "path";

const dir = path.resolve("public/templates");
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// 1. Generate Full Markdown Template
const mdContent = `---
title: Panduan Lengkap Mempersiapkan Corporate Gathering & Outbound di Malang Raya 2026
slug: panduan-persiapan-corporate-gathering-malang-2026
category: Panduan Outbound
excerpt: Panduan komprehensif persiapan corporate gathering dan outbound kantor di Malang Raya 2026. Mulai dari timeline H-60, pemilihan zona venue Batu & Bromo, desain rundown seimbang, hingga tips efisiensi anggaran.
answerFirst: Corporate gathering di Malang Raya menawarkan kombinasi terbaik antara udara sejuk pegunungan (18°C - 24°C), ratusan pilihan resort dan lapangan outbound hijau, serta aksesibilitas cepat via Tol Trans Jawa dan Bandara Abdulrachman Saleh. Ini adalah solusi tuntas menyegarkan motivasi kerja dan mengikis sekat komunikasi antar divisi.
thumbnailUrl: /images/hero-bromo-sunrise.webp
status: published
faq1_question: Berapa jumlah minimum dan maksimum peserta untuk gathering di Provider Outbound?
faq1_answer: Layanan kami fleksibel mulai dari rombongan skala kecil 20 peserta, medium 50-100 orang, hingga mega-gathering korporasi di atas 500 orang dengan manajemen logistik profesional.
faq2_question: Apakah paket outbound Provider Outbound sudah mencakup transportasi dan akomodasi all-in?
faq2_answer: Ya, kami menyediakan paket lengkap All-In mulai dari bus pariwisata eksekutif, rekomendasi hotel/resort/glamping, katering prasmanan, fasilitator berlisensi BNSP, sound system, perizinan, hingga dokumentasi foto dan video drone.
faq3_question: Bagaimana rencana cadangan jika cuaca mendadak hujan saat sesi outdoor?
faq3_answer: Seluruh venue rekanan kami memiliki pendopo atau ballroom semi-indoor. Fasilitator kami telah tersertifikasi untuk menjalankan contingency plan berupa indoor dynamic games berenergi tinggi tanpa mengurangi esensi pembelajaran.
---

# Panduan Lengkap Mempersiapkan Corporate Gathering & Outbound di Malang Raya 2026

## 1. Mengapa Malang Raya Jadi Destinasi Pilihan Utama Corporate Gathering 2026?
Memasuki tahun 2026, dinamika dunia industri bergerak semakin cepat dan menuntut ketahanan mental serta kecepatan adaptasi tinggi. Tekanan target tahunan, rutinitas kerja hibrida, serta interaksi serba digital kerap melahirkan fenomena silo mentality dan keletihan kerja (work burnout). Oleh karena itu, agenda tahunan corporate gathering bukan lagi sekadar agenda jalan-jalan biasa, melainkan investasi strategis manajemen untuk merekatkan kembali tali sinergi, menumbuhkan rasa kepemilikan (sense of belonging), dan menyelaraskan visi korporasi.

Malang Raya—yang mencakup Kota Malang, Kota Wisata Batu, dan Kabupaten Malang—terus menempati urutan teratas destinasi favorit perusahaan nasional maupun BUMN. Ketinggian wilayah yang berada di lereng Gunung Arjuno, Panderman, dan Semeru menghadirkan atmosfer sejuk alami yang secara ilmiah terbukti menurunkan hormon kortisol penyebab stres. Peserta dapat bernapas lega, melepaskan kepenatan rutinitas kota metropolitan, dan membuka diri dalam setiap sesi kebersamaan.

<!-- BACA JUGA BOX 1 -->
<div class="baca-juga-box">
<div class="icon"><i class="fas fa-book-open"></i></div>
<div class="thumb">
<img src="/images/dest-batu-malang.webp" alt="10 Tips Menentukan Lokasi Outbound" loading="lazy">
</div>
<div class="content">
<div class="label">Tips HRD &amp; Panitia</div>
<h4><a href="/blog/panduan-memilih-lokasi-outbound-batu-malang">10 Tips Krusial Menentukan Lokasi Outbound yang Nyaman &amp; Aman untuk Karyawan</a></h4>
<p>Ketahui kriteria kelayakan kontur lapangan rumput, akses bus besar, dan rasio toilet sebelum mengunci lokasi acara kantor.</p>
</div>
</div>

## 2. Timeline Terstruktur Persiapan Gathering Perusahaan (H-60 Hingga Hari H)
Keberhasilan gathering perusahaan berskala besar ditentukan oleh perencanaan yang matang sejak jauh hari. Sering kali panitia internal kewalahan karena menunda koordinasi vendor hingga mendekati hari pelaksanaan. Berikut alur kerja profesional yang terbukti menjaga kelancaran persiapan:

### A. Fase H-60: Pembentukan Panitia & Penentuan Objective Acara
Bentuk panitia kecil lintas departemen (Ketua, Acara, Logistik, Akomodasi, Konsumsi). Rumuskan target inti: apakah fokus pada rekonsiliasi tim (team building intensif), apresiasi kinerja (leisure & rewarding), atau peluncuran target kuartal baru. Output: Dokumen Project Charter dan estimasi plafon anggaran per peserta.

### B. Fase H-45: Penetapan Tanggal & Survei Lokasi / Venue
Lakukan survei fisik atau virtual terhadap calon venue. Pastikan kapasitas ballroom sesuai jumlah audiens saat gala dinner dan lapangan outdoor memiliki drainase yang baik saat terjadi hujan mendadak. Output: Rekomendasi 2 alternatif venue dan pemesanan slot tanggal (blocking date).

### C. Fase H-30: Pemilihan Provider Outbound Berlisensi & Finalisasi Rundown
Pilihlah event organizer lokal yang memiliki trainer berlisensi BNSP. Diskusikan skema simulasi game agar relevan dengan budaya kerja perusahaan Anda dan tidak bersifat kekanak-kanakan. Output: Perjanjian kerja sama vendor (MOU) dan rundown kegiatan menit-demi-menit.

### D. Fase H-14: Konfirmasi Peserta, Pembuatan Seragam & Logistik
Kunci daftar peserta (rooming list hotel, seating plan bus), produksi kaos gathering, cetak merchandise, serta siapkan data alergi makanan atau riwayat medis khusus dari karyawan. Output: Data final peserta dan checklist perlengkapan medis siaga.

### E. Fase H-1 s/d Hari H: Technical Meeting & Eksekusi Acara
Briefing akhir antara panitia internal dengan tim fasilitator Vendor Outbound di lokasi. Pastikan seluruh sound system, peralatan simulasi, dan konsumsi siap tepat waktu. Output: Acara berjalan mulus, panitia dapat ikut bersenang-senang tanpa terbebani masalah teknis.

## 3. Tiga Zona Venue Gathering Terbaik di Malang Raya
Setiap zona di Malang Raya menyuguhkan karakteristik unik yang dapat disesuaikan dengan profil karyawan perusahaan Anda:

- **Zona 1: Kota Wisata Batu (The Resort & Conference Hub)**: Cocok untuk perusahaan yang menginginkan fasilitas lengkap hotel bintang empat/lima, ballroom megah untuk rapat kerja, serta lapangan rumput private di dalam area resort. Suasana malam hari dimeriahkan oleh udara dingin dan pemandangan gemerlap lampu kota (city lights).
- **Zona 2: Coban Rondo, Pujon & Trawas (The Pure Nature & Pine Forest)**: Sangat pas bagi perusahaan berjiwa dinamis yang menghendaki konsep menyatu dengan alam. Dikelilingi rimbunnya hutan pinus yang teduh, kawasan ini menawarkan sensasi outbound alam, fun offroad jeep, river rafting, hingga konsep camping/glamping premium.
- **Zona 3: Kawasan Eksotis Bromo Tengger (The Ultimate Adventure Retreat)**: Dirancang bagi manajemen dan tim yang mendambakan pengalaman legendaris tak terlupakan. Menikmati fajar emas (golden sunrise) di atas ketinggian 2.300 mdpl, menjelajahi lautan pasir dengan konvoi jeep 4x4, dan melangsungkan sesi refleksi tim di tengah megahnya kaldera Bromo.

## 4. Seni Merancang Rundown: Formula Proporsional 40-30-30
Kesalahan fatal yang sering dilakukan panitia pemula adalah menyusun jadwal kegiatan yang terlalu padat tanpa jeda istirahat yang cukup. Akibatnya, pada malam hari peserta sudah kelelahan saat sesi gala dinner berlangsung. Terapkan prinsip proporsi seimbang 40-30-30:

- **40% Sesi Kolaborasi & Experiential Learning**: Dilaksanakan di pagi hari (pukul 08.00 - 11.30) saat energi peserta berada pada titik puncak dan paparan sinar matahari pagi masih menyegarkan. Sesi ini diisi dengan ice breaking, energizer, dan simulasi tim strategis.
- **30% Sesi Leisure, Relaksasi & Kuliner**: Memberikan waktu luang (free time) bagi peserta untuk menikmati fasilitas hotel, berenang, berfoto, atau sekadar beristirahat santai tanpa intervensi tugas kelompok.
- **30% Sesi Apresiasi & Celebration**: Diselenggarakan pada malam hari melalui agenda Gala Dinner, live music akustik, pengumuman pemenang award departemen, dan refleksi komitmen bersama menuju target perusahaan berikutnya.

<!-- BACA JUGA BOX 2 -->
<div class="baca-juga-box">
<div class="icon"><i class="fas fa-book-open"></i></div>
<div class="thumb">
<img src="/images/prog-glamping.webp" alt="Glamping vs Hotel Resort" loading="lazy">
</div>
<div class="content">
<div class="label">Komparasi Akomodasi</div>
<h4><a href="/blog/glamping-vs-hotel-gathering-malang">Glamping vs Hotel Bintang: Mana Paling Pas untuk Gathering Perusahaan Anda?</a></h4>
<p>Bedah tuntas kelebihan dan kekurangan konsep outbound alam terbuka vs kenyamanan resort modern di Kota Wisata Batu.</p>
</div>
</div>

## 5. Kunci Efisiensi Anggaran Corporate Gathering Tanpa Memangkas Kualitas
Mendapatkan persetujuan bujet dari bagian Finance / Direksi sering kali menjadi tantangan terbesar panitia. Terapkan strategi efisiensi berikut agar kegiatan tetap prestisius dengan biaya terkontrol:

- **Pilih Pelaksanaan di Hari Kerja (Weekday)**: Harga sewa ballroom resort, kamar hotel, dan armada bus pariwisata pada hari Selasa hingga Kamis umumnya lebih hemat 20% hingga 35% dibandingkan akhir pekan, sekaligus memberikan privasi venue yang jauh lebih lengang.
- **Gunakan Skema Paket Terpadu (All-In)**: Mengontrak satu vendor lokal terpercaya untuk mengelola akomodasi, katering, transportasi, perizinan, dan instruktur jauh lebih hemat dibandingkan panitia mengurus puluhan vendor terpisah yang sarat biaya tersembunyi.
- **Optimasi Rasio Kapasitas Transportasi**: Sesuaikan pemilihan jenis armada (Big Bus 50 seat, Medium Bus 31 seat, atau HiAce 14 seat) dengan jumlah peserta pasti guna menghindari membayar kursi kosong.
- **Kombinasikan Menu Khas Nusantara**: Menu prasmanan tradisional Jawa Timur yang disajikan secara higienis dan hangat sering kali lebih disukai peserta serta jauh lebih bersahabat dari segi biaya dibandingkan menu internasional.

## 6. Checklist Praktis Panitia Corporate Gathering 2026
Gunakan daftar periksa cepat berikut untuk memverifikasi kesiapan operasional tim Anda:

- **Checklist 1**: Target acara & batasan bujet disetujui pimpinan tertinggi perusahaan.
- **Checklist 2**: Kontrak venue utama (hotel/lapangan) terkunci dengan klausul pembatalan yang jelas.
- **Checklist 3**: Provider outbound lokal berlisensi resmi BNSP telah dipilih dan disetujui.
- **Checklist 4**: Rundown menit-demi-menit disusun dengan buffer waktu darurat (minimal 30 menit).
- **Checklist 5**: Data rombongan kamar hotel (rooming list) dan denah tempat duduk bus telah selesai diverifikasi.
- **Checklist 6**: Seragam acara dan name tag dibagikan selambat-lambatnya H-2 kegiatan.
- **Checklist 7**: Tim medis, kotak P3K standar outdoor, dan kontak RS rujukan terdekat telah siap siaga.

## 7. Kesimpulan: Melangkah Maju Bersama Tim yang Solid
Corporate gathering dan outbound bukan sekadar tentang bersenang-senang di luar ruang kerja. Ini adalah ruang dialog yang jujur, wahana untuk merayakan pencapaian masa lalu, serta landasan untuk mengumpulkan kembali energi juang tim menuju target perusahaan yang lebih gemilang.

Dengan perencanaan yang terstruktur, pemilihan lokasi yang tepat, serta pemanduan profesional dari fasilitator yang berdedikasi, acara gathering kantor Anda di Malang Raya dijamin akan menjadi pengalaman berkesan yang terus dikenang sepanjang masa.
`;

fs.writeFileSync(path.join(dir, "template-artikel-outbound.md"), mdContent, "utf-8");
fs.writeFileSync(path.join(dir, "contoh-artikel-siap-impor.md"), mdContent, "utf-8");
console.log("Markdown templates generated successfully!");

// 2. Build Rich Document for DOCX
const doc = new Document({
  sections: [
    {
      properties: {},
      children: [
        // Metadata Lines (Clean text runs without bold label to ensure clean Mammoth parsing)
        new Paragraph({ text: "JUDUL: Panduan Lengkap Mempersiapkan Corporate Gathering & Outbound di Malang Raya 2026" }),
        new Paragraph({ text: "KATEGORI: Panduan Outbound" }),
        new Paragraph({ text: "SLUG: panduan-persiapan-corporate-gathering-malang-2026" }),
        new Paragraph({ text: "RINGKASAN: Panduan komprehensif persiapan corporate gathering dan outbound kantor di Malang Raya 2026. Mulai dari timeline H-60, pemilihan zona venue Batu & Bromo, desain rundown seimbang, hingga tips efisiensi anggaran." }),
        new Paragraph({ text: "ANSWER-FIRST: Corporate gathering di Malang Raya menawarkan kombinasi terbaik antara udara sejuk pegunungan (18°C - 24°C), ratusan pilihan resort dan lapangan outbound hijau, serta aksesibilitas cepat via Tol Trans Jawa dan Bandara Abdulrachman Saleh. Ini adalah solusi tuntas menyegarkan motivasi kerja dan mengikis sekat komunikasi antar divisi." }),
        new Paragraph({ text: "THUMBNAIL: /images/hero-bromo-sunrise.webp" }),
        new Paragraph({ text: "STATUS: published" }),
        new Paragraph({ text: "FAQ 1 TANYA: Berapa jumlah minimum dan maksimum peserta untuk gathering di Provider Outbound?" }),
        new Paragraph({ text: "FAQ 1 JAWAB: Layanan kami fleksibel mulai dari rombongan skala kecil 20 peserta, medium 50-100 orang, hingga mega-gathering korporasi di atas 500 orang dengan manajemen logistik profesional." }),
        new Paragraph({ text: "FAQ 2 TANYA: Apakah paket outbound Provider Outbound sudah mencakup transportasi dan akomodasi all-in?" }),
        new Paragraph({ text: "FAQ 2 JAWAB: Ya, kami menyediakan paket lengkap All-In mulai dari bus pariwisata eksekutif, rekomendasi hotel/resort/glamping, katering prasmanan, fasilitator berlisensi BNSP, sound system, perizinan, hingga dokumentasi foto dan video drone." }),
        new Paragraph({ text: "FAQ 3 TANYA: Bagaimana rencana cadangan jika cuaca mendadak hujan saat sesi outdoor?" }),
        new Paragraph({ text: "FAQ 3 JAWAB: Seluruh venue rekanan kami memiliki pendopo atau ballroom semi-indoor. Fasilitator kami telah tersertifikasi untuk menjalankan contingency plan berupa indoor dynamic games berenergi tinggi tanpa mengurangi esensi pembelajaran." }),
        new Paragraph({ text: "" }),

        // Heading 1
        new Paragraph({
          text: "Panduan Lengkap Mempersiapkan Corporate Gathering & Outbound di Malang Raya 2026",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({ text: "" }),

        // Bab 1
        new Paragraph({
          text: "1. Mengapa Malang Raya Jadi Destinasi Pilihan Utama Corporate Gathering 2026?",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: "Memasuki tahun 2026, dinamika dunia industri bergerak semakin cepat dan menuntut ketahanan mental serta kecepatan adaptasi tinggi. Tekanan target tahunan, rutinitas kerja hibrida, serta interaksi serba digital kerap melahirkan fenomena silo mentality dan keletihan kerja (work burnout). Oleh karena itu, agenda tahunan corporate gathering bukan lagi sekadar agenda jalan-jalan biasa, melainkan investasi strategis manajemen untuk merekatkan kembali tali sinergi, menumbuhkan rasa kepemilikan (sense of belonging), dan menyelaraskan visi korporasi.",
        }),
        new Paragraph({
          text: "Malang Raya—yang mencakup Kota Malang, Kota Wisata Batu, dan Kabupaten Malang—terus menempati urutan teratas destinasi favorit perusahaan nasional maupun BUMN. Ketinggian wilayah yang berada di lereng Gunung Arjuno, Panderman, dan Semeru menghadirkan atmosfer sejuk alami yang secara ilmiah terbukti menurunkan hormon kortisol penyebab stres. Peserta dapat bernapas lega, melepaskan kepenatan rutinitas kota metropolitan, dan membuka diri dalam setiap sesi kebersamaan.",
        }),
        new Paragraph({ text: "" }),

        // Baca Juga Box 1
        new Paragraph({
          text: '<div class="baca-juga-box"><div class="icon"><i class="fas fa-book-open"></i></div><div class="thumb"><img src="/images/dest-batu-malang.webp" alt="10 Tips Menentukan Lokasi Outbound" loading="lazy"></div><div class="content"><div class="label">Tips HRD &amp; Panitia</div><h4><a href="/blog/panduan-memilih-lokasi-outbound-batu-malang">10 Tips Krusial Menentukan Lokasi Outbound yang Nyaman &amp; Aman untuk Karyawan</a></h4><p>Ketahui kriteria kelayakan kontur lapangan rumput, akses bus besar, dan rasio toilet sebelum mengunci lokasi acara kantor.</p></div></div>',
        }),
        new Paragraph({ text: "" }),

        // Bab 2
        new Paragraph({
          text: "2. Timeline Terstruktur Persiapan Gathering Perusahaan (H-60 Hingga Hari H)",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: "Keberhasilan gathering perusahaan berskala besar ditentukan oleh perencanaan yang matang sejak jauh hari. Sering kali panitia internal kewalahan karena menunda koordinasi vendor hingga mendekati hari pelaksanaan. Berikut alur kerja profesional yang terbukti menjaga kelancaran persiapan:",
        }),
        new Paragraph({
          text: "A. Fase H-60: Pembentukan Panitia & Penentuan Objective Acara",
          heading: HeadingLevel.HEADING_3,
        }),
        new Paragraph({
          text: "Bentuk panitia kecil lintas departemen (Ketua, Acara, Logistik, Akomodasi, Konsumsi). Rumuskan target inti: apakah fokus pada rekonsiliasi tim (team building intensif), apresiasi kinerja (leisure & rewarding), atau peluncuran target kuartal baru. Output: Dokumen Project Charter dan estimasi plafon anggaran per peserta.",
        }),
        new Paragraph({
          text: "B. Fase H-45: Penetapan Tanggal & Survei Lokasi / Venue",
          heading: HeadingLevel.HEADING_3,
        }),
        new Paragraph({
          text: "Lakukan survei fisik atau virtual terhadap calon venue. Pastikan kapasitas ballroom sesuai jumlah audiens saat gala dinner dan lapangan outdoor memiliki drainase yang baik saat terjadi hujan mendadak. Output: Rekomendasi 2 alternatif venue dan pemesanan slot tanggal (blocking date).",
        }),
        new Paragraph({
          text: "C. Fase H-30: Pemilihan Provider Outbound Berlisensi & Finalisasi Rundown",
          heading: HeadingLevel.HEADING_3,
        }),
        new Paragraph({
          text: "Pilihlah event organizer lokal yang memiliki trainer berlisensi BNSP. Diskusikan skema simulasi game agar relevan dengan budaya kerja perusahaan Anda dan tidak bersifat kekanak-kanakan. Output: Perjanjian kerja sama vendor (MOU) dan rundown kegiatan menit-demi-menit.",
        }),
        new Paragraph({
          text: "D. Fase H-14: Konfirmasi Peserta, Pembuatan Seragam & Logistik",
          heading: HeadingLevel.HEADING_3,
        }),
        new Paragraph({
          text: "Kunci daftar peserta (rooming list hotel, seating plan bus), produksi kaos gathering, cetak merchandise, serta siapkan data alergi makanan atau riwayat medis khusus dari karyawan. Output: Data final peserta dan checklist perlengkapan medis siaga.",
        }),
        new Paragraph({
          text: "E. Fase H-1 s/d Hari H: Technical Meeting & Eksekusi Acara",
          heading: HeadingLevel.HEADING_3,
        }),
        new Paragraph({
          text: "Briefing akhir antara panitia internal dengan tim fasilitator Vendor Outbound di lokasi. Pastikan seluruh sound system, peralatan simulasi, dan konsumsi siap tepat waktu. Output: Acara berjalan mulus, panitia dapat ikut bersenang-senang tanpa terbebani masalah teknis.",
        }),
        new Paragraph({ text: "" }),

        // Bab 3
        new Paragraph({
          text: "3. Tiga Zona Venue Gathering Terbaik di Malang Raya",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: "Setiap zona di Malang Raya menyuguhkan karakteristik unik yang dapat disesuaikan dengan profil karyawan perusahaan Anda:",
        }),
        new Paragraph({
          text: "• Zona 1: Kota Wisata Batu (The Resort & Conference Hub): Cocok untuk perusahaan yang menginginkan fasilitas lengkap hotel bintang empat/lima, ballroom megah untuk rapat kerja, serta lapangan rumput private di dalam area resort. Suasana malam hari dimeriahkan oleh udara dingin dan pemandangan gemerlap lampu kota (city lights).",
        }),
        new Paragraph({
          text: "• Zona 2: Coban Rondo, Pujon & Trawas (The Pure Nature & Pine Forest): Sangat pas bagi perusahaan berjiwa dinamis yang menghendaki konsep menyatu dengan alam. Dikelilingi rimbunnya hutan pinus yang teduh, kawasan ini menawarkan sensasi outbound alam, fun offroad jeep, river rafting, hingga konsep camping/glamping premium.",
        }),
        new Paragraph({
          text: "• Zona 3: Kawasan Eksotis Bromo Tengger (The Ultimate Adventure Retreat): Dirancang bagi manajemen dan tim yang mendambakan pengalaman legendaris tak terlupakan. Menikmati fajar emas (golden sunrise) di atas ketinggian 2.300 mdpl, menjelajahi lautan pasir dengan konvoi jeep 4x4, dan melangsungkan sesi refleksi tim di tengah megahnya kaldera Bromo.",
        }),
        new Paragraph({ text: "" }),

        // Bab 4
        new Paragraph({
          text: "4. Seni Merancang Rundown: Formula Proporsional 40-30-30",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: "Kesalahan fatal yang sering dilakukan panitia pemula adalah menyusun jadwal kegiatan yang terlalu padat tanpa jeda istirahat yang cukup. Akibatnya, pada malam hari peserta sudah kelelahan saat sesi gala dinner berlangsung. Terapkan prinsip proporsi seimbang 40-30-30:",
        }),
        new Paragraph({
          text: "• 40% Sesi Kolaborasi & Experiential Learning: Dilaksanakan di pagi hari (pukul 08.00 - 11.30) saat energi peserta berada pada titik puncak dan paparan sinar matahari pagi masih menyegarkan. Sesi ini diisi dengan ice breaking, energizer, dan simulasi tim strategis.",
        }),
        new Paragraph({
          text: "• 30% Sesi Leisure, Relaksasi & Kuliner: Memberikan waktu luang (free time) bagi peserta untuk menikmati fasilitas hotel, berenang, berfoto, atau sekadar beristirahat santai tanpa intervensi tugas kelompok.",
        }),
        new Paragraph({
          text: "• 30% Sesi Apresiasi & Celebration: Diselenggarakan pada malam hari melalui agenda Gala Dinner, live music akustik, pengumuman pemenang award departemen, dan refleksi komitmen bersama menuju target perusahaan berikutnya.",
        }),
        new Paragraph({ text: "" }),

        // Baca Juga Box 2
        new Paragraph({
          text: '<div class="baca-juga-box"><div class="icon"><i class="fas fa-book-open"></i></div><div class="thumb"><img src="/images/prog-glamping.webp" alt="Glamping vs Hotel Resort" loading="lazy"></div><div class="content"><div class="label">Komparasi Akomodasi</div><h4><a href="/blog/glamping-vs-hotel-gathering-malang">Glamping vs Hotel Bintang: Mana Paling Pas untuk Gathering Perusahaan Anda?</a></h4><p>Bedah tuntas kelebihan dan kekurangan konsep outbound alam terbuka vs kenyamanan resort modern di Kota Wisata Batu.</p></div></div>',
        }),
        new Paragraph({ text: "" }),

        // Bab 5
        new Paragraph({
          text: "5. Kunci Efisiensi Anggaran Corporate Gathering Tanpa Memangkas Kualitas",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: "Mendapatkan persetujuan bujet dari bagian Finance / Direksi sering kali menjadi tantangan terbesar panitia. Terapkan strategi efisiensi berikut agar kegiatan tetap prestisius dengan biaya terkontrol:",
        }),
        new Paragraph({
          text: "• Pilih Pelaksanaan di Hari Kerja (Weekday): Harga sewa ballroom resort, kamar hotel, dan armada bus pariwisata pada hari Selasa hingga Kamis umumnya lebih hemat 20% hingga 35% dibandingkan akhir pekan, sekaligus memberikan privasi venue yang jauh lebih lengang.",
        }),
        new Paragraph({
          text: "• Gunakan Skema Paket Terpadu (All-In): Mengontrak satu vendor lokal terpercaya untuk mengelola akomodasi, katering, transportasi, perizinan, dan instruktur jauh lebih hemat dibandingkan panitia mengurus puluhan vendor terpisah yang sarat biaya tersembunyi.",
        }),
        new Paragraph({
          text: "• Optimasi Rasio Kapasitas Transportasi: Sesuaikan pemilihan jenis armada (Big Bus 50 seat, Medium Bus 31 seat, atau HiAce 14 seat) dengan jumlah peserta pasti guna menghindari membayar kursi kosong.",
        }),
        new Paragraph({
          text: "• Kombinasikan Menu Khas Nusantara: Menu prasmanan tradisional Jawa Timur yang disajikan secara higienis dan hangat sering kali lebih disukai peserta serta jauh lebih bersahabat dari segi biaya dibandingkan menu internasional.",
        }),
        new Paragraph({ text: "" }),

        // Bab 6
        new Paragraph({
          text: "6. Checklist Praktis Panitia Corporate Gathering 2026",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: "Gunakan daftar periksa cepat berikut untuk memverifikasi kesiapan operasional tim Anda:",
        }),
        new Paragraph({ text: "• Checklist 1: Target acara & batasan bujet disetujui pimpinan tertinggi perusahaan." }),
        new Paragraph({ text: "• Checklist 2: Kontrak venue utama (hotel/lapangan) terkunci dengan klausul pembatalan yang jelas." }),
        new Paragraph({ text: "• Checklist 3: Provider outbound lokal berlisensi resmi BNSP telah dipilih dan disetujui." }),
        new Paragraph({ text: "• Checklist 4: Rundown menit-demi-menit disusun dengan buffer waktu darurat (minimal 30 menit)." }),
        new Paragraph({ text: "• Checklist 5: Data rombongan kamar hotel (rooming list) dan denah tempat duduk bus telah selesai diverifikasi." }),
        new Paragraph({ text: "• Checklist 6: Seragam acara dan name tag dibagikan selambat-lambatnya H-2 kegiatan." }),
        new Paragraph({ text: "• Checklist 7: Tim medis, kotak P3K standar outdoor, dan kontak RS rujukan terdekat telah siap siaga." }),
        new Paragraph({ text: "" }),

        // Bab 7
        new Paragraph({
          text: "7. Kesimpulan: Melangkah Maju Bersama Tim yang Solid",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: "Corporate gathering dan outbound bukan sekadar tentang bersenang-senang di luar ruang kerja. Ini adalah ruang dialog yang jujur, wahana untuk merayakan pencapaian masa lalu, serta landasan untuk mengumpulkan kembali energi juang tim menuju target perusahaan yang lebih gemilang.",
        }),
        new Paragraph({
          text: "Dengan perencanaan yang terstruktur, pemilihan lokasi yang tepat, serta pemanduan profesional dari fasilitator yang berdedikasi, acara gathering kantor Anda di Malang Raya dijamin akan menjadi pengalaman berkesan yang terus dikenang sepanjang masa.",
        }),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(path.join(dir, "template-artikel-outbound.docx"), buffer);
  fs.writeFileSync(path.join(dir, "contoh-artikel-siap-impor.docx"), buffer);
  console.log("Both DOCX template and sample created successfully via docx library!");
});
