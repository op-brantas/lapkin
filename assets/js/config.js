// ============================================================
// config.js — Single source of truth
// Semua konstanta aplikasi. Ubah di sini, berlaku global.
// ============================================================

export const APP = {
  name: 'BBWS Brantas',
  version: '2.0.0',
  org: 'Kementerian PUPR',
};

// ------------------------------------------------------------
// SUPABASE
// ------------------------------------------------------------
export const SUPABASE = {
  url: 'https://YOUR-PROJECT.supabase.co',   // ← ganti
  anonKey: 'YOUR-ANON-KEY',                  // ← ganti
};

// ------------------------------------------------------------
// TABEL & KOLOM (fiksasi nama!)
// ------------------------------------------------------------
export const TABLES = {
  users: 'users',
  laporan: 'laporan',
  laporanPeserta: 'laporan_peserta',
  tugas: 'tugas',
  tugasPenerima: 'tugas_penerima',
};

export const COLUMNS = {
  users: {
    id: 'id_petugas',
    nama: 'nama',
    role: 'role',
    jabatan: 'jabatan',
    daerahIrigasi: 'daerah_irigasi',
    noHp: 'no_hp',
    wilayahKorsda: 'wilayah_korsda',
    kejuron: 'kejuron',
    pintuRuas: 'pintu_ruas',
    fotoPegawai: 'foto_pegawai',   // ← FIX: tanpa _id
    fotoApps: 'foto_apps',         // ← FIX: tanpa _id
    authId: 'auth_id',
    aktif: 'aktif',
  },
};

// ------------------------------------------------------------
// ROLE
// ------------------------------------------------------------
export const ROLES = {
  ADMIN: 'admin',
  PIMPINAN: 'pimpinan',
  PPA: 'ppa',
  PEKARYA: 'pekarya',
  STAF_PENGAMAT: 'staf_pengamat',
};

export const ROLE_LABELS = {
  admin: 'Admin',
  pimpinan: 'Pimpinan',
  ppa: 'PPA',
  pekarya: 'Pekarya',
  staf_pengamat: 'Staf Pengamat',
};

// ------------------------------------------------------------
// DAERAH IRIGASI
// ------------------------------------------------------------
export const DAFTAR_DI = [
  'D.I Bening', 'D.I Lodoyo', 'D.I Delta Brantas', 'D.I Kedungkandang',
  'D.I Molek', 'D.I Banyuputih', 'D.I Baru', 'D.I Bedadung',
  'D.I Bondoyudo', 'D.I Jatiroto', 'D.I Kali Setail', 'D.I Pekalen',
  'D.I Pondok Waluh', 'D.I Porolinggo', 'D.I Sampean',
];

// ------------------------------------------------------------
// GAS (Google Apps Script) — Upload Drive
// ------------------------------------------------------------
export const GAS = {
  uploadUrl: 'https://script.google.com/macros/s/AKfycbwtrtqcocpYEFq1IK0arNzj0WHw5w8jSf7XJqMyAPHVt6c5XJ4uJaVF-yNrh3ekMfiwgQ/exec',
  // shared secret — harus sama dengan yang dicek di GAS
  sharedSecret: 'BBWS-BRANTAS-2025',
  timeoutMs: 30000,
  maxRetries: 3,
  retryDelayMs: 2000,
};

// ------------------------------------------------------------
// KAMERA
// ------------------------------------------------------------
export const CAMERA = {
  // 0%, 50%, 100%
  modes: ['0', '50', '100'],
  jpegQuality: 0.82,           // ← kompres (sebelumnya PNG default)
  targetMaxWidth: 1920,        // resize sebelum upload
  idbName: 'BBWS_Kamera_DB',
  idbVersion: 3,               // ← naikkan versi karena skema baru
  idbStorePhotos: 'captured_photos',
  idbStoreQueue: 'upload_queue', // ← BARU: antrian upload
};

// ------------------------------------------------------------
// UI
// ------------------------------------------------------------
export const UI = {
  toastMs: 3200,
  confirmDangerColor: '#DC2626',
};

// ------------------------------------------------------------
// PATHS
// ------------------------------------------------------------
export const PATHS = {
  home: 'home.html',
  login: 'index.html',
  kamera: 'kamera.html',
  laporan: 'laporan.html',
  tugas: 'tugas.html',
  raport: 'raport.html',
  peta: 'peta.html',
  profile: 'profile.html',
  adminPegawai: 'admin-pegawai.html',
  logo: 'assets/img/logo.png',
  logoBbws: 'assets/img/logo-bbws.svg',
  pegawaiFallback: 'assets/img/pegawai.png',
};

// ------------------------------------------------------------
// STORAGE KEYS
// ------------------------------------------------------------
export const STORAGE = {
  lastProfile: 'bbws_last_valid_profile_v1',
  session: 'bbws_session',
  sessionMeta: 'bbws_session_photos_v2',
  cachedReports: 'bbws_cached_reports_v1',
};
