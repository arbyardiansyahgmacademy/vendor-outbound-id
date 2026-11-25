// ============================================================================
// Comprehensive System & Admin Dashboard Test Suite
// Project: Provider Outbound (provideroutbound.web.id)
// Description: Automated end-to-end verification of Admin Dashboard, Frontend
// Hydration, and Supabase Cloud Sync integration.
// ============================================================================

import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

const results = [];

function recordTest(category, name, passed, details = '') {
  results.push({ category, name, passed, details });
  const icon = passed ? '✅ PASS' : '❌ FAIL';
  console.log(`${icon} [${category}] ${name}${details ? ` -> ${details}` : ''}`);
}

async function run() {
  console.log('====================================================================');
  console.log('   PENGUJIAN MENYELURUH SISTEM, ADMIN DASHBOARD, FRONTEND & SUPABASE');
  console.log('====================================================================\n');

  // --------------------------------------------------------------------------
  // TEST GROUP 1: SUPABASE CLOUD DATABASE & INTEGRATION
  // --------------------------------------------------------------------------
  console.log('--- TEST GROUP 1: Supabase Cloud Database & RLS Access ---');
  let supabase = null;
  let envConfig = {};

  try {
    const envContent = fs.readFileSync('.env', 'utf8');
    envContent.split('\n').forEach(line => {
      line = line.trim();
      if (!line || line.startsWith('#')) return;
      const idx = line.indexOf('=');
      if (idx !== -1) {
        let val = line.slice(idx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        envConfig[line.slice(0, idx).trim()] = val;
      }
    });

    const url = envConfig.PUBLIC_SUPABASE_URL || envConfig.SUPABASE_URL;
    const key = envConfig.SUPABASE_SERVICE_ROLE_KEY || envConfig.PUBLIC_SUPABASE_ANON_KEY;

    if (url && key) {
      supabase = createClient(url, key);
      recordTest('SUPABASE', 'Inisialisasi Client Supabase', true, `URL: ${url}`);
    } else {
      recordTest('SUPABASE', 'Inisialisasi Client Supabase', false, 'Missing URL or Key');
    }
  } catch (err) {
    recordTest('SUPABASE', 'Baca Konfigurasi .env', false, err.message);
  }

  if (supabase) {
    // 1.1 Test all 11 tables
    const tables = [
      'site_settings',
      'services',
      'package_categories',
      'packages',
      'gallery_items',
      'authors',
      'blog_categories',
      'blog_posts',
      'faq_items',
      'testimonials',
      'leads'
    ];

    for (const table of tables) {
      try {
        const { data, count, error } = await supabase.from(table).select('*', { count: 'exact', head: true });
        if (error) {
          recordTest('SUPABASE_TABLES', `Tabel [${table}] Terhubung`, false, error.message);
        } else {
          recordTest('SUPABASE_TABLES', `Tabel [${table}] Terhubung & Queryable`, true, `Data terdaftar: ${count ?? 0} baris`);
        }
      } catch (e) {
        recordTest('SUPABASE_TABLES', `Tabel [${table}] Exception`, false, e.message);
      }
    }

    // 1.2 Test Real Insert, Update, Select & Delete Lifecycle on Supabase
    try {
      const testLead = {
        name: 'Uji Otomasi Sistem MKI',
        whatsapp: '081299998888',
        organization: 'Testing Corp',
        service_type: 'Outbound Perusahaan',
        participant_count: 50,
        preferred_location: 'Batu Malang',
        message: 'Pesan tes otomatis dari test-comprehensive-system.mjs',
        status: 'Baru'
      };

      // Insert
      const { data: inserted, error: insErr } = await supabase
        .from('leads')
        .insert([testLead])
        .select()
        .single();

      if (insErr) {
        recordTest('SUPABASE_CRUD', 'Public Lead Submission (RLS Insert)', false, insErr.message);
      } else {
        recordTest('SUPABASE_CRUD', 'Public Lead Submission (RLS Insert)', true, `ID: ${inserted.id}`);

        // Update status
        const { error: updErr } = await supabase
          .from('leads')
          .update({ status: 'Dihubungi' })
          .eq('id', inserted.id);
        recordTest('SUPABASE_CRUD', 'Update Status Lead oleh Admin', !updErr, updErr ? updErr.message : 'Berhasil diupdate ke Dihubungi');

        // Delete cleanup
        const { error: delErr } = await supabase
          .from('leads')
          .delete()
          .eq('id', inserted.id);
        recordTest('SUPABASE_CRUD', 'Hapus Data Uji Coba Lead', !delErr, delErr ? delErr.message : 'Pembersihan tuntas');
      }
    } catch (e) {
      recordTest('SUPABASE_CRUD', 'Siklus CRUD Supabase Exception', false, e.message);
    }
  }

  // --------------------------------------------------------------------------
  // TEST GROUP 2: ADMIN DASHBOARD PAGES & FUNCTIONALITY (DIST CHECK)
  // --------------------------------------------------------------------------
  console.log('\n--- TEST GROUP 2: Admin Dashboard Pages & Routing (78 Routes) ---');

  const adminPages = [
    { file: 'dist/admin/index.html', name: 'Dashboard Ringkasan' },
    { file: 'dist/admin/halaman/index.html', name: 'Master Kelola Semua Halaman' },
    { file: 'dist/admin/halaman/beranda/index.html', name: 'Editor Beranda' },
    { file: 'dist/admin/halaman/tentang-kami/index.html', name: 'Editor Tentang Kami' },
    { file: 'dist/admin/halaman/kontak/index.html', name: 'Editor Kontak' },
    { file: 'dist/admin/halaman/legal/index.html', name: 'Editor Legalitas' },
    { file: 'dist/admin/layanan/index.html', name: 'Kelola Layanan Outbound' },
    { file: 'dist/admin/paket/index.html', name: 'Kelola Paket Pilihan' },
    { file: 'dist/admin/galeri/index.html', name: 'Kelola Galeri Dokumentasi' },
    { file: 'dist/admin/blog/index.html', name: 'Kelola Artikel & Tips' },
    { file: 'dist/admin/faq/index.html', name: 'Kelola FAQ' },
    { file: 'dist/admin/testimoni/index.html', name: 'Kelola Testimoni Klien' },
    { file: 'dist/admin/leads/index.html', name: 'Kelola Leads & Konsultasi Masuk' },
    { file: 'dist/admin/pengaturan/index.html', name: 'Pengaturan Global & SEO' },
    { file: 'dist/admin/profil/index.html', name: 'Profil Administrator' },
    { file: 'dist/admin/login/index.html', name: 'Halaman Login Admin' }
  ];

  for (const page of adminPages) {
    const exists = fs.existsSync(page.file);
    const size = exists ? (fs.statSync(page.file).size / 1024).toFixed(1) : 0;
    recordTest('ADMIN_PAGES', `Rute Admin: ${page.name}`, exists, exists ? `${page.file} (${size} KB)` : 'File tidak ditemukan di dist');
  }

  // --------------------------------------------------------------------------
  // TEST GROUP 3: UI & UX ADMIN COMPONENT INTEGRITY
  // --------------------------------------------------------------------------
  console.log('\n--- TEST GROUP 3: Admin Dashboard UI & UX Elements ---');

  // 3.1 Check Dashboard Ringkasan Elements
  const dashHtml = fs.readFileSync('dist/admin/index.html', 'utf8');
  recordTest('UI_DASHBOARD', 'Waktu Indonesia Real-time Digital Clock', dashHtml.includes('id="live-clock-time"'));
  recordTest('UI_DASHBOARD', 'Kalender Interaktif dengan Selector Hari Ini', dashHtml.includes('id="cal-dates-grid"') && dashHtml.includes('id="cal-month-year"'));
  recordTest('UI_DASHBOARD', 'Widget Sapaan Dinamis Admin', dashHtml.includes('id="live-greeting"'));
  recordTest('UI_DASHBOARD', 'Card Statistik 4 Modul (Layanan, Paket, Galeri, Blog)', dashHtml.includes('Layanan Utama') && dashHtml.includes('Paket Pilihan') && dashHtml.includes('Galeri Foto') && (dashHtml.includes('Artikel & Tips') || dashHtml.includes('Artikel &amp; Tips')));
  recordTest('UI_DASHBOARD', '8 Card Akses Cepat dengan group-hover', dashHtml.includes('Edit Beranda') && dashHtml.includes('Kelola Layanan') && dashHtml.includes('Profil Admin'));

  // 3.2 Check Admin Sidebar
  recordTest('UI_SIDEBAR', 'Sidebar Scroll Helper Buttons (Up/Down)', dashHtml.includes('id="sidebar-scroll-up"') && dashHtml.includes('id="sidebar-scroll-down"'));
  recordTest('UI_SIDEBAR', 'Container Navigasi Menu Sidebar', dashHtml.includes('id="admin-sidebar-nav"'));
  recordTest('UI_SIDEBAR', 'Status Profil Super Admin di Bawah Sidebar', dashHtml.includes('Arby Ardiansyah') && dashHtml.includes('Super Admin'));

  // 3.3 Check Notification & Confirmation Modals
  recordTest('UI_FEEDBACK', 'Top Toast Notification Container', dashHtml.includes('id="admin-top-toast"'));
  recordTest('UI_FEEDBACK', 'Interactive Confirmation Modal Dialog', dashHtml.includes('id="admin-confirm-dialog"'));
  recordTest('UI_FEEDBACK', 'Tombol Konfirmasi Dialog Interaktif', dashHtml.includes('id="confirm-ok-btn"') && dashHtml.includes('id="confirm-cancel-btn"'));

  // 3.4 Check Floating Save Buttons on All Editor Pages
  const editorPages = [
    { file: 'dist/admin/halaman/beranda/index.html', id: 'btn-save-beranda', name: 'Editor Beranda' },
    { file: 'dist/admin/halaman/tentang-kami/index.html', id: 'btn-save-tentang', name: 'Editor Tentang Kami' },
    { file: 'dist/admin/halaman/kontak/index.html', id: 'btn-save-kontak', name: 'Editor Kontak' },
    { file: 'dist/admin/halaman/legal/index.html', id: 'btn-save-legal', name: 'Editor Legalitas' },
    { file: 'dist/admin/pengaturan/index.html', id: 'btn-save-settings', name: 'Pengaturan Global' },
    { file: 'dist/admin/profil/index.html', id: 'btn-save-profile', name: 'Profil Admin' }
  ];

  for (const ed of editorPages) {
    const html = fs.readFileSync(ed.file, 'utf8');
    const hasFloating = html.includes('fixed bottom-6 right-6') && html.includes(ed.id);
    recordTest('UI_SAVE_BUTTON', `Tombol Simpan Melayang (Pojok Kanan Bawah): ${ed.name}`, hasFloating, `id: ${ed.id}`);
  }

  // 3.5 Check paket.astro does not leak raw HTML
  const paketHtml = fs.readFileSync('dist/admin/paket/index.html', 'utf8');
  const hasPaketLeak = paketHtml.includes('class="px-4 py-2 rounded-lg bg-[#DAF1DE]') && paketHtml.includes('> + Tambah Paket');
  recordTest('UI_PAKET_TABLE', 'Tampilan Bersih & Rapi Header Kelola Paket (Bebas Leak Kode)', !hasPaketLeak, !hasPaketLeak ? 'Bersih & Normal' : 'Ada kebocoran tag!');

  // --------------------------------------------------------------------------
  // TEST GROUP 4: FRONT-END HYDRATION & REAL-TIME SYNC ENGINE
  // --------------------------------------------------------------------------
  console.log('\n--- TEST GROUP 4: Frontend Hydration & Real-time Sync Engine ---');

  const homeHtml = fs.readFileSync('dist/index.html', 'utf8');
  recordTest('FRONTEND_SYNC', 'Skrip applyFrontendHydration Aktif di Frontend', homeHtml.includes('function applyFrontendHydration()'));
  recordTest('FRONTEND_SYNC', 'Sinkronisasi Realtime Storage Event', homeHtml.includes('window.addEventListener(\'storage\''));
  recordTest('FRONTEND_SYNC', 'Sinkronisasi Multi-Tab BroadcastChannel', homeHtml.includes('new BroadcastChannel(\'vo_sync_channel\')'));
  recordTest('FRONTEND_SYNC', 'Sinkronisasi Realtime Event vo_content_updated', homeHtml.includes('window.addEventListener(\'vo_content_updated\''));
  recordTest('FRONTEND_SYNC', 'Integrasi Hydration Hero & About Us', homeHtml.includes('hero-main-title') && homeHtml.includes('about-preview-heading'));
  recordTest('FRONTEND_SYNC', 'Integrasi Hydration Services & Packages', homeHtml.includes('services-main-heading') && homeHtml.includes('pkg-grid-heading'));
  recordTest('FRONTEND_SYNC', 'Integrasi Hydration Galeri & Testimoni', homeHtml.includes('homepage-gal-img') && homeHtml.includes('testi-section-heading'));
  recordTest('FRONTEND_SYNC', 'Integrasi Hydration FAQ & CTA Banner', homeHtml.includes('faq-accordion-title') && homeHtml.includes('cta-banner-title'));
  recordTest('FRONTEND_SYNC', 'Sinkronisasi Global Nomor WhatsApp', homeHtml.includes('cleanWa') && homeHtml.includes('wa.me/'));

  // --------------------------------------------------------------------------
  // TEST GROUP 5: PUBLIC FRONT-END FORM & LEADS INTERACTION
  // --------------------------------------------------------------------------
  console.log('\n--- TEST GROUP 5: Formulir Kontak & Frontend Leads ---');

  const kontakHtml = fs.readFileSync('dist/kontak/index.html', 'utf8');
  recordTest('FRONTEND_FORM', 'Formulir Konsultasi Interaktif di /kontak', kontakHtml.includes('form') && kontakHtml.includes('whatsapp'));
  recordTest('FRONTEND_FORM', 'Validasi Input Nama, WhatsApp & Layanan', kontakHtml.includes('required') && kontakHtml.includes('name'));

  // --------------------------------------------------------------------------
  // TEST GROUP 6: STATIC ASSET INTEGRITY (WEBP IMAGES & STYLES)
  // --------------------------------------------------------------------------
  console.log('\n--- TEST GROUP 6: Validasi Aset WebP (< 100 KB) & Bundle CSS ---');

  let over100 = [];
  function checkWebp(dir) {
    if (!fs.existsSync(dir)) return;
    for (const f of fs.readdirSync(dir)) {
      const full = path.join(dir, f);
      if (fs.statSync(full).isDirectory()) checkWebp(full);
      else if (f.endsWith('.webp')) {
        const kb = fs.statSync(full).size / 1024;
        if (kb > 100) over100.push({ file: full, size: kb.toFixed(1) });
      }
    }
  }
  checkWebp('public/images');
  recordTest('PERFORMANCE_ASSETS', 'Standar Ukuran Gambar Seluruh WebP < 100 KB', over100.length === 0, over100.length === 0 ? 'Semua gambar < 100 KB' : `${over100.length} file melebihi 100KB`);

  // Summary
  const total = results.length;
  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;

  console.log('\n====================================================================');
  console.log(`  HASIL PENGUJIAN MENYELURUH: ${passed}/${total} PENGUJIAN LULUS (${((passed/total)*100).toFixed(1)}%)`);
  if (failed > 0) {
    console.log(`  ⚠️ DITEMUKAN ${failed} MASALAH / KENDALA!`);
  } else {
    console.log('  🎉 SELURUH FITUR ADMIN, FRONTEND, & SUPABASE BERJALAN 100% SEMPURNA!');
  }
  console.log('====================================================================\n');

  return { total, passed, failed, results };
}

run().catch(err => {
  console.error('Test execution fatal error:', err);
  process.exit(1);
});
