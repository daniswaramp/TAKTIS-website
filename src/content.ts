import type { SectorId } from './lib/pages';

export type Module = {
  code: '01' | '02' | '03' | '04' | '05' | '06' | '07';
  title: string;
  summary: string;
  icon: string;
  fill: string;
  stroke: string;
  color: string;
};

export type ExtensionModule = {
  code: '08' | '09' | '10' | '11' | '12' | '13';
  title: string;
  summary: string;
  color: string;
};

export type SectorGroup = 'usaha' | 'pendidikan' | 'riset';

export type Sector = {
  id: SectorId;
  group: SectorGroup;
  name: string;
  title: string;
  short: string;
  pain: string[];
  modules: string[];
  scenario: {
    title: string;
    before: string[];
    after: string[];
  };
  waMessage: string;
  seo: { title: string; description: string };
};

export type PlanVps = { id: 'free' | 'shared' | 'dedicated'; label: string; note: string };

export type Plan = {
  id: 'spark' | 'lite' | 'starter' | 'growth' | 'enterprise';
  name: string;
  /** Short hook line under the plan name. */
  hook: string;
  /** Typical delivery time, e.g. "± 1 hari kerja". */
  delivery: string;
  priceFrom: string;
  /** Second price line: monthly fee or "one-off" note. */
  priceNote: string;
  forWho: string;
  /** Services included. */
  includes: string[];
  /** Backend / VPS choices; empty when the plan has no backend. */
  vps: PlanVps[];
  /** Demo examples only (TAKTIS has no clients yet). */
  examples: string[];
  pros: string[];
  cons: string[];
  featured: boolean;
  /** Small one-off products shown in their own row below the main plans. */
  oneOff: boolean;
  /** Shown as the "need more" strip under the automation plans: no price, delivery, backend or details. */
  contactOnly?: boolean;
  /** Price amount alone, shown under the "Mulai dari" label (empty for the contact strip). */
  price: string;
  /** Call-to-action button label. */
  cta: string;
  /** Small quiet badge next to the name, e.g. "Sekali bayar". */
  tag?: string;
  /** Line above the includes list, e.g. "Semua di Starter, ditambah:". */
  includesLead?: string;
  /** Collapsible technical details: summary label and rows. */
  techSummary?: string;
  tech?: { label: string; text: string }[];
};

export type Faq = { q: string; a: string };

export type OpnameItem = {
  code: string;
  name: string;
  status: 'Sinkron' | 'Data hilang';
};

export type HeroInteraction = {
  id: string;
  buyerTag: string;
  buyerSignal: string;
  automationLabel: string;
  automationLine: string;
  resolvedTag: string;
  resolvedReply: string;
};

export const content = {
  seo: {
    title: 'TAKTIS | Otomasi dan Solusi IT untuk UMKM',
    description:
      'TAKTIS membantu UMKM dan solopreneur di Indonesia mengotomasi pekerjaan berulang: stok, pesanan, konten, pelanggan, dan chatbot. Konsultasi pertama gratis.',
    pages: {
      layanan: {
        title: 'Layanan Otomasi untuk UMKM dan Solopreneur | TAKTIS',
        description:
          'Tujuh modul inti dan enam modul tambahan dari TAKTIS untuk usaha kecil: stok, produksi, integrasi, pesanan, konten, CRM, hingga chatbot.',
      },
      solusi: {
        title: 'Solusi Otomasi untuk Berbagai Bidang Usaha | TAKTIS',
        description:
          'Pilih bidang usaha yang paling dekat dengan Anda: F&B dan retail, bengkel, distribusi, kreator, eksportir, komunitas, sekolah, dan tim riset.',
      },
      paket: {
        title: 'Paket dan Harga Otomasi untuk UMKM | TAKTIS',
        description:
          'Pilih paket otomasi TAKTIS sesuai tahap usaha, dari Spark hingga Growth. Lihat harga mulai dari dan jawaban atas pertanyaan yang sering muncul.',
      },
      'studi-kasus': {
        title: 'Studi Kasus: Dari Hitung Kertas ke Data | TAKTIS',
        description:
          'Lihat bagaimana TAKTIS merapikan pencatatan stok dari pekerjaan nyata, dari hitung kertas sampai data yang langsung cocok, tanpa menyebut nama klien.',
      },
      tentang: {
        title: 'Tentang TAKTIS, Mitra IT dan Otomasi UMKM',
        description:
          'Kenali TAKTIS, mitra IT dan otomasi untuk pemilik usaha kecil di Indonesia. Kami mendengarkan, memetakan, dan menemani sampai sistemnya berjalan.',
      },
      kontak: {
        title: 'Hubungi TAKTIS | Konsultasi Pertama Gratis',
        description:
          'Ceritakan proses usaha yang paling merepotkan lewat WhatsApp atau formulir pertanyaan. Konsultasi pertama dengan TAKTIS gratis, kami siap mendengarkan.',
      },
    },
    modules: {
      'modul-01': {
        title: 'Modul 01: Otomasi Gudang dan Stok UMKM | TAKTIS',
        description:
          'Demo interaktif Modul 01 TAKTIS untuk memantau SKU gudang, mendeteksi supplier otomatis, dan menjaga rasio stok aman real-time bagi pemilik UMKM Indonesia.',
      },
      'modul-02': {
        title: 'Modul 02: Pelacakan Produksi dan Perakitan | TAKTIS',
        description:
          'Demo interaktif Modul 02 TAKTIS untuk memantau tahap kerja batch produksi mulai dari potong, rakit, kontrol kualitas, hingga pengemasan siap kirim rapi.',
      },
      'modul-03': {
        title: 'Modul 03: Integrasi Web, Marketplace & API | TAKTIS',
        description:
          'Demo interaktif Modul 03 TAKTIS untuk sinkronisasi otomatis stok toko online, webhook marketplace, dan pemantauan latensi API serta retry endpoint tertunda.',
      },
      'modul-04': {
        title: 'Modul 04: Antrean Penjualan dan Pesanan | TAKTIS',
        description:
          'Demo interaktif Modul 04 TAKTIS untuk mengelola antrean pesanan lintas kanal WhatsApp, marketplace, dan web dengan pembaruan status pemrosesan cepat tepat.',
      },
      'modul-05': {
        title: 'Modul 05: Otomatisasi Jadwal Konten UMKM | TAKTIS',
        description:
          'Demo interaktif Modul 05 TAKTIS untuk mengatur jadwal tayang konten mingguan, kontrol aktif atau jeda per kanal, serta kalkulasi volume unggahan otomatis.',
      },
      'modul-06': {
        title: 'Modul 06: Sistem CRM dan Database Pelanggan | TAKTIS',
        description:
          'Demo interaktif Modul 06 TAKTIS untuk melacak daftar prioritas tindak lanjut pelanggan bisnis, penanda segmen pembeli, dan rasio penyelesaian retensi.',
      },
      'modul-07': {
        title: 'Modul 07: Chatbot AI dan Layanan Pelanggan | TAKTIS',
        description:
          'Demo interaktif Modul 07 TAKTIS untuk menguji asisten layanan pelanggan otomatis yang terhubung ke data stok gudang dan jadwal pengiriman pesanan real-time.',
      },
    },
  },
  cta: {
    title: 'Siap merapikan proses yang paling merepotkan?',
    text: 'Konsultasi pertama gratis. Ceritakan prosesnya lewat formulir atau WhatsApp, lalu kita lihat bagian mana yang paling layak diotomasi lebih dulu.',
    secondary: 'Kirim pertanyaan',
  },
  hero: {
    title: 'Kerja lebih sedikit, hasil lebih banyak.',
    titleLead: 'Kerja lebih sedikit,',
    titleHighlight: 'hasil lebih banyak.',
    eyebrow: 'Otomasi Seller ↔ Pembeli untuk UMKM',
    lede: 'TAKTIS membantu usaha kecil di Indonesia menyerahkan pekerjaan berulang kepada sistem pintar yang bekerja sendiri, supaya Anda fokus pada hal yang membesarkan usaha.',
    note: 'Konsultasi pertama gratis. Ceritakan proses yang paling merepotkan.',
    ctaPrimary: 'Chat via WhatsApp',
    ctaSecondary: 'Konsultasi gratis',
    sellerBadge: 'Anda (Penjual) · Terhubung TAKTIS',
    buyerBadge: 'Pembeli · Terbalas Otomatis',
    interactions: [
      {
        id: 'orders',
        buyerTag: 'Pembeli · Pesanan',
        buyerSignal: 'Kak, mau pesan 3 paket kopi & kirim hari ini?',
        automationLabel: 'TAKTIS · Pesanan',
        automationLine: 'Catat pesanan, potong stok & kirim total otomatis',
        resolvedTag: 'Tercatat <2 dtk',
        resolvedReply: 'Total Rp 245rb terkonfirmasi, pesanan masuk antrean',
      },
      {
        id: 'stock',
        buyerTag: 'Pembeli · Cek Stok',
        buyerSignal: 'Ukuran L warna hitam masih tersedia berapa pcs?',
        automationLabel: 'TAKTIS · Stok',
        automationLine: 'Periksa stok gudang & kunci kuota pesanan masuk',
        resolvedTag: 'Stok Cocok',
        resolvedReply: 'Tersedia 8 pcs, link pembayaran siap dikirim',
      },
      {
        id: 'quote',
        buyerTag: 'Pembeli · Status',
        buyerSignal: 'Pesanan kustom #2048 sudah sampai tahap mana?',
        automationLabel: 'TAKTIS · Produksi',
        automationLine: 'Ambil progres bengkel terbaru & kirim kabar otomatis',
        resolvedTag: 'Terkirim',
        resolvedReply: 'Sedang finishing, siap diambil besok pukul 10.00',
      },
      {
        id: 'followup',
        buyerTag: 'Pembeli · Katalog',
        buyerSignal: 'Bisa kirim daftar harga grosir bulan ini?',
        automationLabel: 'TAKTIS · Balas',
        automationLine: 'Kirim katalog terbaru & jadwalkan tindak lanjut CRM',
        resolvedTag: 'Terbalas',
        resolvedReply: 'Katalog terkirim, pengingat follow-up aktif',
      },
    ] satisfies HeroInteraction[],
  },
  problem: {
    title: 'Masalahnya bukan kurang semangat, tapi kurang tangan',
    points: [
      'Menghitung dan mencatat secara manual membuat angka di catatan sering berbeda dengan kondisi sebenarnya.',
      'Pemilik usaha kecil harus mengerjakan semuanya sendiri, dan satu orang tidak bisa mengerjakan banyak hal sekaligus.',
      'Otomasi mengambil alih bagian yang berulang, sehingga waktu Anda kembali untuk pelanggan dan pertumbuhan.',
    ],
  },
  modules: [
    {
      code: '01',
      title: 'Gudang & Stok',
      summary: 'Catat dan cocokkan stok dengan kondisi nyata, tanpa kertas dan input ulang.',
      icon: '01_warehouse_stock.svg',
      fill: '#38BDF8',
      stroke: '#0369A1',
      color: '#0D9488',
    },
    {
      code: '02',
      title: 'Produksi & Perakitan',
      summary: 'Pantau tahapan kerja dari bahan sampai barang jadi dalam satu tampilan.',
      icon: '02_production_tracking.svg',
      fill: '#818CF8',
      stroke: '#4338CA',
      color: '#1C737F',
    },
    {
      code: '03',
      title: 'Integrasi Web & API',
      summary: 'Hubungkan website, aplikasi, dan alat yang sudah Anda pakai agar data mengalir sendiri.',
      icon: '03_web_api_taktis_core.svg',
      fill: '#14B8A6',
      stroke: '#0F766E',
      color: '#14B8A6',
    },
    {
      code: '04',
      title: 'Penjualan & Pesanan',
      summary: 'Terima, catat, dan lacak pesanan dari berbagai kanal tanpa salin-tempel.',
      icon: '04_sales_orders.svg',
      fill: '#FBBF24',
      stroke: '#B45309',
      color: '#0284C7',
    },
    {
      code: '05',
      title: 'Otomatisasi Konten',
      summary: 'Siapkan dan jadwalkan konten rutin supaya kehadiran online tetap jalan.',
      icon: '05_content_automation.svg',
      fill: '#34D399',
      stroke: '#047857',
      color: '#0D9488',
    },
    {
      code: '06',
      title: 'CRM & Database',
      summary: 'Simpan data pelanggan dan riwayatnya rapi, lengkap dengan pengingat tindak lanjut.',
      icon: '06_crm_database.svg',
      fill: '#A78BFA',
      stroke: '#6D28D9',
      color: '#133C61',
    },
    {
      code: '07',
      title: 'Chatbot AI & Layanan',
      summary: 'Jawab pertanyaan yang sama setiap hari, juga dari dokumen Anda sendiri, sementara Anda mengerjakan hal lain.',
      icon: '07_ai_chatbot_service.svg',
      fill: '#FB7185',
      stroke: '#BE123C',
      color: '#1C737F',
    },
  ] satisfies Module[],
  extensionModules: [
    {
      code: '08',
      title: 'Pemantau Pasar & Harga',
      summary: 'Kumpulkan daftar barang dan harga dari sumber yang boleh diakses secara berkala, lalu rapikan dalam satu tabel.',
      color: '#0D9488',
    },
    {
      code: '09',
      title: 'Analitik & Iklan',
      summary: 'Lihat angka penjualan dan iklan dalam satu dasbor, dengan pelacakan iklan yang dipasang dengan benar.',
      color: '#0284C7',
    },
    {
      code: '10',
      title: 'Kalkulator Omzet & Laba',
      summary: 'Hitung omzet, modal, dan laba bersih otomatis dari data penjualan Anda.',
      color: '#1C737F',
    },
    {
      code: '11',
      title: 'Email Perkenalan Bisnis',
      summary: 'Susun dan jadwalkan email perkenalan ke calon pelanggan bisnis, lengkap dengan pengingat tindak lanjut.',
      color: '#14B8A6',
    },
    {
      code: '12',
      title: 'Modul Belajar & Animasi',
      summary: 'Materi belajar di aplikasi web atau Notion, animasi penjelasan 2D/3D, serta ringkasan dan diagram alur.',
      color: '#133C61',
    },
    {
      code: '13',
      title: 'Pelacakan & Riset',
      summary: 'Telusuri asal dan perjalanan data atau bahan, dan temukan publikasi yang terbit berulang di bidang Anda.',
      color: '#0D9488',
    },
  ] satisfies ExtensionModule[],
  sectors: [
    {
      id: 'fnb-retail',
      group: 'usaha',
      name: 'F&B dan retail',
      title: 'Otomasi untuk kafe, restoran, dan toko',
      short: 'Stok bahan, pesanan, dan pelanggan tetap rapi.',
      pain: [
        'Stok bahan dan barang sering selisih dengan catatan, terutama saat ramai.',
        'Pesanan masuk dari banyak kanal dan dicatat ulang satu per satu.',
        'Sulit tahu menu atau barang mana yang benar-benar memberi laba.',
      ],
      modules: ['01', '04', '06', '10'],
      scenario: {
        title: 'Toko atau kafe dengan beberapa kanal pesanan',
        before: [
          'Pesanan dari kasir, WhatsApp, dan marketplace dicatat terpisah.',
          'Stok dihitung manual di akhir pekan.',
          'Laba per menu dihitung dengan kalkulator.',
        ],
        after: [
          'Semua pesanan masuk ke satu daftar.',
          'Stok berkurang otomatis dan ada pengingat saat hampir habis.',
          'Omzet dan laba per menu terlihat setiap hari.',
        ],
      },
      waMessage: 'Halo TAKTIS, saya punya usaha F&B atau retail dan ingin berdiskusi tentang otomasi.',
      seo: {
        title: 'Otomasi F&B, Kafe, Restoran & Toko | TAKTIS',
        description:
          'Rapikan stok bahan, pesanan multi-kanal, dan data pelanggan kafe, restoran, atau toko Anda dengan otomasi dari TAKTIS. Konsultasi pertama gratis.',
      },
    },
    {
      id: 'manufaktur-kecil',
      group: 'usaha',
      name: 'Manufaktur kecil dan bengkel',
      title: 'Otomasi untuk bengkel dan produksi skala kecil',
      short: 'Pantau bahan, tahap kerja, dan pesanan sampai barang jadi.',
      pain: [
        'Sulit tahu pesanan sedang di tahap mana tanpa bertanya ke tim.',
        'Bahan baku habis atau menumpuk karena stok tidak terpantau.',
        'Pelanggan sering menanyakan status, dan jawabannya harus dicari dulu.',
      ],
      modules: ['02', '01', '04', '03'],
      scenario: {
        title: 'Bengkel dengan banyak pesanan khusus',
        before: [
          'Status pesanan dicatat di buku dan grup chat.',
          'Bahan dicek manual sebelum mulai kerja.',
          'Pelanggan harus menelepon untuk tahu progres.',
        ],
        after: [
          'Setiap pesanan punya tahapan yang terlihat oleh tim.',
          'Stok bahan tercatat dan ada pengingat saat menipis.',
          'Pelanggan bisa dikabari status secara otomatis.',
        ],
      },
      waMessage: 'Halo TAKTIS, saya punya bengkel atau usaha produksi kecil dan ingin berdiskusi tentang otomasi.',
      seo: {
        title: 'Otomasi Manufaktur Kecil & Bengkel | TAKTIS',
        description:
          'Pantau bahan baku, tahapan kerja, dan progres pesanan hingga barang jadi dalam satu tampilan. TAKTIS membantu bengkel dan produksi skala kecil.',
      },
    },
    {
      id: 'distribusi-logistik',
      group: 'usaha',
      name: 'Distribusi dan logistik',
      title: 'Otomasi untuk distributor dan pengiriman',
      short: 'Stok antar lokasi, pesanan, dan pengiriman dalam satu data.',
      pain: [
        'Stok di beberapa gudang atau toko sulit dicocokkan.',
        'Pesanan reseller dan pengiriman dicatat di tempat berbeda.',
        'Selisih barang baru ketahuan setelah terlambat.',
      ],
      modules: ['01', '04', '03', '06'],
      scenario: {
        title: 'Distributor dengan beberapa gudang dan reseller',
        before: [
          'Tiap gudang punya catatan stok sendiri.',
          'Pesanan reseller diteruskan lewat chat.',
          'Rekap pengiriman disusun manual di akhir hari.',
        ],
        after: [
          'Stok semua lokasi terlihat dalam satu tampilan.',
          'Pesanan reseller tercatat dan bisa dilacak.',
          'Rekap pengiriman tersusun otomatis.',
        ],
      },
      waMessage: 'Halo TAKTIS, saya bergerak di distribusi atau logistik dan ingin berdiskusi tentang otomasi.',
      seo: {
        title: 'Otomasi Distribusi, Gudang & Logistik | TAKTIS',
        description:
          'Satukan data stok antar gudang, pesanan reseller, dan rekap pengiriman dalam satu sistem otomatis. Konsultasi pertama bersama TAKTIS gratis.',
      },
    },
    {
      id: 'kreator-media',
      group: 'usaha',
      name: 'Kreator dan media',
      title: 'Otomasi untuk kreator dan tim konten',
      short: 'Jadwal konten, angka audiens, dan kerja sama sponsor.',
      pain: [
        'Konten dibuat dan diunggah satu per satu di banyak platform.',
        'Angka audiens tersebar di banyak aplikasi.',
        'Tawaran kerja sama dan sponsor tercecer di chat dan email.',
      ],
      modules: ['05', '09', '06', '11'],
      scenario: {
        title: 'Kreator dengan beberapa kanal',
        before: [
          'Jadwal unggah dicatat di catatan ponsel.',
          'Angka tiap platform dibuka satu per satu.',
          'Kontak sponsor dicari ulang di riwayat chat.',
        ],
        after: [
          'Konten dijadwalkan dari satu tempat.',
          'Angka audiens terkumpul dalam satu dasbor.',
          'Kontak dan tindak lanjut sponsor tersimpan rapi.',
        ],
      },
      waMessage: 'Halo TAKTIS, saya kreator atau pengelola media dan ingin berdiskusi tentang otomasi.',
      seo: {
        title: 'Otomasi untuk Kreator dan Tim Media | TAKTIS',
        description:
          'Jadwalkan konten, kumpulkan angka audiens dalam satu dasbor, dan rapikan tindak lanjut sponsor bersama TAKTIS. Konsultasi pertama gratis.',
      },
    },
    {
      id: 'eksportir',
      group: 'usaha',
      name: 'Eksportir',
      title: 'Otomasi untuk eksportir dan pelaku ekspor',
      short: 'Pantau harga pasar, calon pembeli, dan data pengiriman.',
      pain: [
        'Mencari dan memantau harga pasar tujuan memakan waktu.',
        'Daftar calon pembeli dan riwayat percakapan tidak terkumpul.',
        'Menghubungi calon pembeli baru dilakukan satu per satu.',
      ],
      modules: ['08', '06', '11', '03'],
      scenario: {
        title: 'Eksportir produk kecil dengan banyak calon pembeli',
        before: [
          'Harga pasar dicari manual tiap kali ada tawaran.',
          'Calon pembeli dicatat di berbagai berkas.',
          'Email perkenalan ditulis satu per satu.',
        ],
        after: [
          'Harga pasar terkumpul dan diperbarui berkala.',
          'Calon pembeli dan riwayatnya tersimpan di satu tempat.',
          'Email perkenalan dan tindak lanjut terjadwal.',
        ],
      },
      waMessage: 'Halo TAKTIS, saya eksportir atau ingin mulai ekspor, dan ingin berdiskusi tentang otomasi.',
      seo: {
        title: 'Otomasi untuk Eksportir & Pelaku Ekspor | TAKTIS',
        description:
          'Pantau harga pasar tujuan, kelola daftar calon pembeli luar negeri, dan jadwalkan email perkenalan secara otomatis bersama TAKTIS.',
      },
    },
    {
      id: 'event-komunitas',
      group: 'usaha',
      name: 'Event dan komunitas',
      title: 'Otomasi untuk penyelenggara event dan komunitas',
      short: 'Pendaftaran, data peserta, dan kabar ke peserta.',
      pain: [
        'Pendaftaran masuk dari banyak tempat dan harus direkap manual.',
        'Pengingat dan kabar ke peserta dikirim satu per satu.',
        'Data peserta sulit dipakai lagi untuk acara berikutnya.',
      ],
      modules: ['03', '06', '05', '07'],
      scenario: {
        title: 'Komunitas yang rutin mengadakan acara',
        before: [
          'Pendaftar dicatat dari formulir, chat, dan pesan langsung.',
          'Pengingat dikirim manual menjelang acara.',
          'Peserta lama sulit dihubungi lagi.',
        ],
        after: [
          'Semua pendaftar masuk ke satu daftar.',
          'Pengingat dan informasi terkirim otomatis.',
          'Data peserta tersimpan untuk acara berikutnya.',
        ],
      },
      waMessage: 'Halo TAKTIS, saya penyelenggara event atau pengelola komunitas dan ingin berdiskusi tentang otomasi.',
      seo: {
        title: 'Otomasi Penyelenggara Event & Komunitas | TAKTIS',
        description:
          'Kumpulkan pendaftaran peserta dari berbagai kanal, kirim pengingat acara otomatis, dan simpan basis data anggota untuk acara berikutnya.',
      },
    },
    {
      id: 'sekolah-pelatihan',
      group: 'pendidikan',
      name: 'Sekolah dan lembaga pelatihan',
      title: 'Otomasi untuk sekolah dan lembaga pelatihan',
      short: 'Materi belajar daring, ringkasan, dan chatbot dari materi Anda.',
      pain: [
        'Materi tersebar di banyak berkas dan sulit dipakai ulang.',
        'Pertanyaan peserta yang sama dijawab berulang oleh pengajar.',
        'Menyusun ringkasan dan diagram alur menyita waktu pengajar.',
      ],
      modules: ['12', '07', '05', '06'],
      scenario: {
        title: 'Lembaga pelatihan dengan banyak peserta',
        before: [
          'Materi dikirim lewat berkas dan grup chat.',
          'Pertanyaan yang sama dijawab pengajar satu per satu.',
          'Ringkasan materi dibuat manual.',
        ],
        after: [
          'Materi tersusun dalam satu modul belajar daring.',
          'Chatbot menjawab dari materi lembaga itu sendiri.',
          'Ringkasan dan diagram alur tersusun lebih cepat.',
        ],
      },
      waMessage: 'Halo TAKTIS, saya dari sekolah atau lembaga pelatihan dan ingin berdiskusi tentang otomasi.',
      seo: {
        title: 'Otomasi Sekolah & Lembaga Pelatihan | TAKTIS',
        description:
          'Susun materi belajar daring, ringkasan materi, dan chatbot penjawab pertanyaan dari dokumen lembaga pelatihan Anda bersama TAKTIS.',
      },
    },
    {
      id: 'riset',
      group: 'riset',
      name: 'Peneliti dan lembaga riset',
      title: 'Otomasi untuk peneliti dan lembaga riset',
      short: 'Pelacakan data dan pemantauan publikasi di bidang Anda.',
      pain: [
        'Asal dan perjalanan data atau sampel sulit ditelusuri ulang.',
        'Memantau publikasi baru yang relevan dilakukan manual.',
        'Hasil dan catatan tersebar di banyak berkas.',
      ],
      modules: ['13', '09', '07', '03'],
      scenario: {
        title: 'Tim riset yang menelusuri data dan publikasi',
        before: [
          'Riwayat data dicatat di banyak berkas.',
          'Publikasi baru dicari lewat pencarian manual.',
          'Catatan antaranggota tim sulit disatukan.',
        ],
        after: [
          'Perjalanan data terlacak dalam satu dasbor.',
          'Publikasi yang terbit berulang di bidang Anda ditandai otomatis.',
          'Catatan tim tersimpan di satu tempat.',
        ],
      },
      waMessage: 'Halo TAKTIS, saya peneliti atau dari lembaga riset dan ingin berdiskusi tentang otomasi.',
      seo: {
        title: 'Otomasi untuk Peneliti dan Lembaga Riset | TAKTIS',
        description:
          'Telusuri perjalanan data dan pantau publikasi ilmiah terbaru di bidang riset Anda secara teratur dan rapi dalam satu dasbor TAKTIS.',
      },
    },
  ] satisfies Sector[],
  plans: [
    {
      id: 'spark',
      name: 'Spark',
      hook: 'Excel Anda, tampil ala Power BI.',
      delivery: '± 1 hari kerja',
      priceFrom: 'Mulai dari Rp 99.000',
      priceNote: 'Tanpa biaya bulanan',
      forWho: 'Cocok untuk pemilik usaha yang sudah mencatat penjualan atau stok di Excel dan ingin melihat ringkasannya sekilas.',
      includes: [
        '1 file dashboard Excel tampil ala Power BI (PivotTable, PivotChart, slicer)',
        'Dibuat sepenuhnya di Excel, tanpa perlu langganan Power BI',
        'Refresh sekali klik (tempel atau unggah manual) + panduan singkat',
      ],
      vps: [],
      price: 'Rp 99.000',
      cta: 'Diskusikan Spark',
      tag: 'Sekali bayar',
      examples: [
        'Dashboard penjualan per produk dan per bulan, dengan slicer',
        'Dashboard stok yang menampilkan barang yang hampir habis',
        'Ringkasan pengeluaran per kategori dengan grafik bulanan',
        'Perbandingan cabang: penjualan tiap cabang berdampingan',
      ],
      pros: [
        'Tetap memakai Excel, tanpa perlu belajar hal baru',
        'Tanpa server dan tanpa biaya tools',
        'Paling cepat selesai dan harga paling ringan',
      ],
      cons: [
        'Butuh data sumber yang rapi dan konsisten',
        'Refresh dilakukan manual',
        'Tampilannya tidak serapi Power BI',
      ],
      featured: false,
      oneOff: true,
    },
    {
      id: 'lite',
      name: 'Lite',
      hook: 'Gabung file Excel dalam sekali klik.',
      delivery: '± 2 hari kerja',
      priceFrom: 'Mulai dari Rp 499.000',
      priceNote: 'Tanpa biaya bulanan',
      forWho: 'Cocok untuk Anda yang tiap minggu menggabungkan banyak file Excel yang sama secara manual.',
      includes: [
        'Satu halaman HTML: seret file, diproses di browser, hasil langsung diunduh',
        'Bisa dipakai offline atau di-host gratis di Cloudflare Pages',
        'Unggah file secara manual (tanpa biaya server)',
      ],
      vps: [],
      price: 'Rp 499.000',
      cta: 'Diskusikan Lite',
      tag: 'Sekali bayar',
      examples: [
        'Gabungkan file Excel penjualan dari 3 cabang menjadi 1 laporan rapi',
        'Rapikan daftar pelanggan: nama, nomor HP, data ganda',
        'Cocokkan daftar harga supplier dengan kode produk sendiri',
        'Gabung laporan Shopee dan Tokopedia yang diunduh dari Seller Center',
        'Ubah export order marketplace menjadi lembar barang keluar',
      ],
      pros: [
        'Data tidak pernah keluar dari komputer Anda',
        'Tanpa biaya tools dan tanpa server',
        'Cepat dibuat dan mudah dicoba',
      ],
      cons: [
        'Laporan marketplace di-upload manual, tidak masuk otomatis',
        'Perubahan logika berarti kirim file baru',
        'File mudah disalin dan disebar',
      ],
      featured: false,
      oneOff: true,
    },
    {
      id: 'starter',
      name: 'Starter',
      hook: 'Satu modul, langsung jalan di ponsel.',
      delivery: '± 3 hari kerja',
      priceFrom: 'Mulai dari Rp 1.499.000',
      priceNote: '+ Rp 99.000/bln',
      forWho: 'Cocok untuk satu tim yang ingin menjalankan 1 alur kerja harian langsung di ponsel.',
      includes: [
        '1 modul siap pakai di ponsel, misalnya Stok atau Pesanan',
        'Panduan mulai cepat dan pelatihan tim sampai lancar',
        'Pemeliharaan rutin, hosting, dan otomasi termasuk',
      ],
      vps: [],
      price: 'Rp 1.499.000',
      cta: 'Diskusikan Starter',
      tag: '1 alur kerja',
      techSummary: 'Lihat rincian teknis & penyimpanan',
      tech: [
        { label: 'Backend', text: 'Google Sheets + hosting Cloudflare (tanpa biaya server tambahan).' },
        { label: 'Otomasi', text: 'Mesin otomasi (n8n) termasuk dalam langganan bulanan.' },
      ],
      examples: [
        'Stock opname dari HP, dengan foto',
        'Catatan order sederhana untuk order lewat WhatsApp',
        'Halaman katalog produk dengan tombol pesan via WhatsApp',
        'Catatan kas masuk dan keluar harian untuk toko kecil',
      ],
      pros: [
        'Siap dalam sekitar 3 hari kerja',
        'Data di Google Sheets yang sudah Anda kenal',
        'Langkah pertama yang ringan untuk usaha Anda',
      ],
      cons: [
        'Google Sheets kurang cocok saat data sudah besar',
        'Sedikit ruang untuk kustomisasi',
      ],
      featured: false,
      oneOff: false,
    },
    {
      id: 'growth',
      name: 'Growth',
      hook: 'Stok, pesanan, dan chat jadi satu.',
      delivery: '± 2 minggu',
      priceFrom: 'Mulai dari Rp 3.999.000',
      priceNote: '+ Rp 249.000/bln',
      forWho: 'Cocok untuk usaha kecil yang data stok, pesanan, dan chat pelanggan masih terpisah-pisah.',
      includes: [
        'Dua modul atau lebih saling terhubung (Stok, Pesanan, CRM)',
        'Koneksi siap pakai ke WhatsApp, Google Sheets, marketplace, dan form web',
        'Database terpusat dengan kapasitas lebih besar dan perawatan rutin',
      ],
      vps: [
        { id: 'free', label: 'Free tier', note: 'Supabase free tier dengan hosting Cloudflare. Tanpa biaya server tambahan.' },
        { id: 'shared', label: 'VPS bersama TAKTIS', note: 'Berjalan di VPS bersama yang dikelola TAKTIS untuk trafik dan kapasitas lebih lega.' },
        { id: 'dedicated', label: 'VPS dibeli untuk Anda', note: 'VPS dibeli atas nama usaha Anda sendiri; kami bantu pasang dan rawat.' },
      ],
      price: 'Rp 3.999.000',
      cta: 'Pilih & diskusikan Growth',
      includesLead: 'Semua di Starter, ditambah:',
      techSummary: 'Lihat rincian teknis & opsi server',
      tech: [
        { label: 'Database & otomasi', text: 'Supabase + mesin otomasi (n8n).' },
        { label: 'Hosting', text: 'Cloudflare atau VPS sesuai kapasitas data.' },
      ],
      examples: [
        'Stok dan order di satu tempat: stok berkurang otomatis saat ada order',
        'Notifikasi WhatsApp ke pemilik untuk setiap order baru',
        'Laporan penjualan harian dikirim ke Google Sheets',
        'Order dari marketplace ditarik ke satu daftar',
        'Daftar pelanggan sederhana (CRM) dengan pengingat follow-up',
      ],
      pros: [
        'Data di satu tempat, modul saling terhubung',
        'Koneksi siap pakai untuk WhatsApp, Sheets, marketplace, dan form web',
        'Backend bisa ikut berkembang bersama usaha Anda',
      ],
      cons: [
        'Setup dan testing lebih lama',
        'Gateway WhatsApp ditagih terpisah sesuai pemakaian',
        'Gateway WhatsApp yang dipakai tidak resmi, jadi nomor bisa terblokir',
      ],
      featured: true,
      oneOff: false,
    },
    {
      id: 'enterprise',
      name: 'Butuh server sendiri, POS, atau integrasi ERP?',
      hook: 'Kita mulai dengan sesi discovery lalu penawaran rinci yang itemnya bisa dikurangi atau ditambah.',
      delivery: '',
      priceFrom: '',
      priceNote: '',
      forWho: 'Untuk usaha yang butuh server sendiri, koneksi ke POS atau ERP, atau sistem yang lebih besar dari paket di atas.',
      includes: [
        'VPS Linux sendiri & PostgreSQL (SSH tunnel)',
        'API kustom ke POS/ERP',
        'Dokumentasi lengkap',
      ],
      vps: [],
      price: '',
      cta: 'Jadwalkan sesi discovery',
      examples: [
        'API kustom yang menyinkronkan stok dengan POS atau ERP',
        'Pelacakan stok dan produksi untuk banyak cabang',
        'Chatbot AI yang menjawab dari data produk Anda sendiri',
        'Dashboard pemilik: penjualan, stok, dan kas dalam satu tampilan',
      ],
      pros: [
        'Sepenuhnya mengikuti proses usaha Anda',
        'Server sendiri, data Anda terpisah',
        'Item penawaran bisa dikurangi atau ditambah',
      ],
      cons: [
        'Pengerjaan lebih lama dan lingkup bisa melebar',
        'Butuh dokumentasi, serah terima, dan kesepakatan maintenance',
        'Biaya operasional paling tinggi: VPS sendiri dan layanan managed',
      ],
      featured: false,
      oneOff: false,
      contactOnly: true,
    },
  ] as Plan[],
  caseStudy: {
    eyebrow: 'Studi kasus',
    title: 'Dari hitung kertas ke data yang langsung cocok',
    beforeLabel: 'Sebelum',
    afterLabel: 'Sesudah',
    before: [
      'Beberapa orang menghitung barang di atas kertas.',
      'Hasilnya diketik ulang ke Excel.',
      'Lalu dicek satu per satu dengan sistem lain secara manual.',
    ],
    after: [
      'Petugas mencatat jumlah dan foto barang langsung dari ponsel.',
      'Data tersinkron saat itu juga, lengkap dengan bukti foto.',
      'Tim data cukup menjalankan satu pencarian data untuk melihat selisihnya.',
    ],
    note: 'Studi kasus ini dari pekerjaan nyata dan ditulis tanpa menyebut nama klien.',
    opname: {
      heading: 'Contoh tampilan aplikasi',
      subheading: 'Coba ketik kode barang atau ubah status di bawah ini.',
      cardTitle: 'Opname Stok — Ringkasan dasbor',
      cardSubtitle: 'Ilustrasi tampilan aplikasi rekonsiliasi',
      progressText: 'Progres',
      searchLabel: 'Cari kode atau nama barang',
      searchPlaceholder: 'Mis. BRG-104...',
      filterAria: 'Filter status stok',
      filters: [
        { id: 'all', label: 'Semua' },
        { id: 'sync', label: 'Sinkron' },
        { id: 'miss', label: 'Data hilang' },
      ] as readonly { id: 'all' | 'sync' | 'miss'; label: string }[],
      syncText: 'Sinkron',
      missingText: 'Data hilang',
      emptyLabel: 'Barang tidak ditemukan',
      items: [
        { code: 'BRG-104', name: 'Kopi Arabika Gayo 1kg', status: 'Sinkron' },
        { code: 'BRG-218', name: 'Susu Oat Barista 1L', status: 'Sinkron' },
        { code: 'BRG-305', name: 'Cup Paper 12oz (Pack)', status: 'Data hilang' },
      ] satisfies OpnameItem[],
    },
  },
  about: {
    eyebrow: 'Mitra IT dan otomasi',
    title: 'Tentang kami',
    body: [
      'Kami adalah mitra IT dan otomasi untuk pemilik usaha kecil di Indonesia. Banyak UMKM dan solopreneur masih menghitung dan mencatat secara manual, sehingga angka di catatan sering berbeda dengan kenyataan dan waktu habis untuk pekerjaan berulang.',
      'Kami hadir untuk mengambil alih bagian yang melelahkan itu. Dengan otomasi, kami merancang dan membangun sistem yang pas untuk cara kerja Anda: stok, pesanan, konten, pelanggan, sampai chatbot layanan.',
      'Apa pun tahap usaha Anda, dari satu proses kecil sampai sistem lengkap, kami siap mendengarkan, memetakan, dan menemani sampai sistemnya berjalan. Ceritakan proses yang paling merepotkan, dan konsultasi pertama kami berikan gratis.',
    ],
    name: null as string | null,
    photo: null as string | null,
    pillarsTitle: 'Cara kami bekerja bersama Anda',
    pillars: [
      {
        title: 'Mendengarkan',
        text: 'Kami mulai dari cerita Anda: proses mana yang paling menyita waktu, bukan dari daftar fitur.',
      },
      {
        title: 'Memetakan',
        text: 'Kami petakan alurnya, lalu beri usulan, perkiraan waktu, dan harga pasti sebelum pekerjaan dimulai.',
      },
      {
        title: 'Menemani',
        text: 'Sistem kami bangun dan serahkan, lalu kami tetap menemani sampai berjalan. Perawatan setelahnya opsional.',
      },
    ],
  },
  faq: [
    {
      q: 'Apakah saya perlu paham teknologi?',
      a: 'Tidak. Anda cukup menceritakan proses yang paling merepotkan, dan kami yang merancang serta menyiapkan sistemnya.',
    },
    {
      q: 'Berapa lama sampai sistemnya jalan?',
      a: 'Spark sekitar 1 hari kerja, Lite 2 hari kerja, Starter 3 hari kerja, dan Growth sekitar 2 minggu. Setelah sesi pemetaan, kami sampaikan perkiraan pastinya sebelum Anda memutuskan.',
    },
    {
      q: 'Apakah harga di halaman ini sudah pasti?',
      a: 'Harga yang tertera adalah harga mulai dari. Angka pastinya kami tetapkan setelah memahami kebutuhan Anda, dan Anda setuju dulu sebelum pekerjaan dimulai.',
    },
    {
      q: 'Bagaimana dengan data usaha saya?',
      a: 'Data tetap milik Anda. Kami hanya mengakses yang diperlukan untuk pekerjaan, dan kita sepakati bersama sebelumnya.',
    },
    {
      q: 'Apakah ada biaya bulanan?',
      a: 'Spark dan Lite sekali bayar tanpa biaya bulanan. Starter ke atas ada biaya bulanan untuk hosting, database, mesin otomasi, dan pemeliharaan. Fitur baru di luar lingkup dihitung per jam kerja.',
    },
    {
      q: 'Bagaimana cara memulai?',
      a: 'Hubungi lewat WhatsApp atau jadwalkan konsultasi gratis. Ceritakan prosesnya, lalu kita lihat bagian mana yang paling layak diotomasi lebih dulu.',
    },
  ] satisfies Faq[],
  howItWorks: {
    eyebrow: 'Cara kerja',
    title: 'Dari ngobrol sampai sistem berjalan',
    steps: [
      {
        title: 'Ceritakan prosesnya',
        text: 'Hubungi lewat WhatsApp atau formulir, lalu ceritakan proses yang paling merepotkan. Konsultasi pertama gratis.',
      },
      {
        title: 'Kami petakan dan usulkan',
        text: 'Kami memetakan kebutuhan Anda, lalu menyampaikan usulan, perkiraan waktu, dan harga pastinya. Anda setuju dulu sebelum pekerjaan dimulai.',
      },
      {
        title: 'Kami bangun dan temani',
        text: 'Kami membangun sistemnya, menyerahkannya, dan menemani sampai berjalan. Perawatan lanjutan bersifat opsional.',
      },
    ],
  },
  contact: {
    title: 'Mari bicara tentang usaha Anda',
    lede: 'Konsultasi pertama gratis. Pilih cara yang paling nyaman, semuanya berujung ke kami langsung.',
    whatsappTitle: 'Chat via WhatsApp',
    whatsappHint: 'Kalau lebih suka chat, ceritakan proses usaha Anda di sini.',
    privacyTitle: 'Privasi data Anda',
    privacyNote: 'Data yang Anda kirim hanya dipakai untuk menanggapi permintaan Anda dan tidak dibagikan ke pihak lain.',
    labels: { whatsapp: 'Chat via WhatsApp', booking: 'Jadwalkan Konsultasi Gratis', form: 'Isi Formulir' },
    waMessage: 'Halo TAKTIS, saya ingin berdiskusi tentang usaha saya.',
    form: {
      title: 'Konsultasi Gratis',
      lede: 'Tulis di sini, kami balas lewat email atau WhatsApp.',
      requiredNote: 'Wajib diisi',
      name: 'Nama',
      namePlaceholder: 'Nama lengkap',
      email: 'Email',
      emailPlaceholder: 'nama@contoh.com',
      phone: 'Nomor telepon / WhatsApp',
      phonePlaceholder: '08xxxxxxxxxx',
      sector: 'Bidang usaha (opsional)',
      sectorPlaceholder: 'F&B, manufaktur, dll.',
      message: 'Pertanyaan Anda',
      messagePlaceholder: 'Ceritakan proses yang ingin diotomasi...',
      submit: 'Kirim pertanyaan',
      sending: 'Mengirim…',
      success: 'Terima kasih! Pertanyaan Anda sudah kami terima. Kami akan menghubungi Anda secepatnya.',
      failed: 'Pertanyaan belum terkirim. Coba lagi, atau hubungi kami lewat WhatsApp.',
      privacy: 'Data Anda hanya disimpan untuk menanggapi pertanyaan ini dan tidak dibagikan ke pihak lain.',
      errors: {
        required: 'Wajib diisi.',
        name: 'Nama minimal 2 huruf.',
        email: 'Masukkan email yang valid, misalnya nama@contoh.com.',
        phone: 'Masukkan nomor telepon yang valid (8–15 digit).',
        message: 'Pertanyaan minimal 5 karakter dan maksimal 2000 karakter.',
      },
    },
  },
  sections: {
    services: {
      eyebrow: 'Layanan',
      title: 'Tujuh modul inti, enam modul tambahan',
      homeTitle: 'Tujuh modul yang bisa dirangkai sesuai kebutuhan',
      lede: 'Setiap modul berdiri sendiri, namun bekerja paling baik ketika saling terhubung. Kami pilih dan susun hanya yang benar-benar menyelesaikan masalah Anda.',
      extensionTitle: 'Modul tambahan',
      extensionSubtitle: 'Dipakai sesuai kebutuhan spesifik bidang usaha Anda.',
      modulePrefix: 'Modul',
      askModule: 'Tanyakan modul ini',
    },
    sectors: {
      homeTitle: 'Pilih bidang yang paling mirip dengan Anda',
      homeSubtitle: 'Modul yang sama dirangkai berbeda untuk tiap bidang. Lihat bagaimana proses Anda bisa berubah.',
      solusiTitle: 'Pilih bidang yang paling mirip dengan Anda',
      solusiSubtitle: 'Modul yang sama dirangkai berbeda untuk tiap bidang. Pilih yang paling dekat, lalu ceritakan kebutuhan Anda.',
      groups: {
        usaha: 'Untuk usaha',
        pendidikan: 'Untuk pendidikan',
        riset: 'Untuk riset',
      } as Record<SectorGroup, string>,
      backToSolusi: 'Kembali ke semua solusi',
      painHeading: 'Yang sering menyita waktu',
      modulesHeading: 'Modul yang biasanya dipakai',
      askSector: 'Tanya untuk bidang ini',
    },
    plans: {
      eyebrow: 'Paket',
      title: 'Pilih paket sesuai tahap usaha Anda',
      subtitle: 'Harga bertanda "mulai dari" adalah perkiraan awal. Angka pastinya ditetapkan setelah memahami kebutuhan Anda, dan Anda setuju dulu sebelum pekerjaan dimulai.',
      priceFromLabel: 'Mulai dari',
      categoryLabel: 'Kategori paket TAKTIS',
      tabs: {
        otomasi: { label: 'Sistem Otomasi', hint: 'Setup + bulanan · Utama' },
        excel: { label: 'Alat Bantu Excel', hint: 'Sekali bayar · Mulai Rp 99rb' },
      },
      jump: {
        title: 'Ingin data stok, order, dan WhatsApp tersinkron otomatis tanpa unggah manual?',
        text: 'Lihat paket Starter dan Growth untuk alur kerja harian yang langsung berjalan di ponsel tim Anda.',
        cta: 'Lihat Sistem Otomasi',
      },
      compare: {
        summary: 'Bandingkan keempat paket secara berdampingan',
        aspect: 'Aspek',
        popularSuffix: '(Populer)',
        rows: [
          { label: 'Skema bayar', values: ['Sekali bayar', 'Sekali bayar', 'Setup + bulanan', 'Setup + bulanan'] },
          { label: 'Harga mulai', values: ['Rp 99.000', 'Rp 499.000', 'Rp 1.499.000 + Rp 99rb/bln', 'Rp 3.999.000 + Rp 249rb/bln'] },
          { label: 'Estimasi pengerjaan', values: ['± 1 hari kerja', '± 2 hari kerja', '± 3 hari kerja', '± 2 minggu'] },
          { label: 'Cara kerja data', values: ['Tempel manual di Excel', 'Seret & unggah manual', 'Input langsung di ponsel', 'Sinkron otomatis antar kanal'] },
          { label: 'Database & hosting', values: ['File Excel lokal', 'Offline / Cloudflare Pages', 'Google Sheets + Cloudflare', 'Supabase + Cloudflare / VPS'] },
        ],
      },
      askPlan: 'Tanya paket ini',
      contactUs: 'Hubungi kami',
      popular: 'Paling populer',
      deliveryLabel: 'Siap dalam',
      monthlyIncludes: 'Spark dan Lite sekali bayar. Biaya bulanan Starter ke atas sudah termasuk hosting, database sesuai paket, mesin otomasi (n8n), serta pemeliharaan dan pembaruan.',
      servicesHeading: 'Layanan',
      backendHeading: 'Backend',
      detailsOpen: 'Lihat rincian',
      detailsClose: 'Tutup',
      examplesHeading: 'Contoh aplikasi (demo)',
      examplesNote: 'Contoh ilustrasi. TAKTIS belum punya klien, jadi ini bukan proyek yang sudah dikerjakan.',
      prosHeading: 'Kelebihan',
      consHeading: 'Kekurangan',
      exclusions: 'Ditagih terpisah: pemakaian API atau AI (misalnya Gemini, Veo), gateway WhatsApp sesuai pemakaian, domain dan email, langganan pihak ketiga, serta support 24/7.',
    },
    faq: { title: 'Pertanyaan yang sering muncul' },
  },
  legal: {
    backHome: 'Kembali ke beranda',
    reopenCookieBtn: 'Ubah Pengaturan Cookie',
    privasi: {
      id: 'privasi' as const,
      title: 'Kebijakan Privasi',
      subtitle: 'Model "Routing Only" — kami menjaga data usaha Anda tetap minimal, rahasia, dan berada di kendali Anda.',
      seo: {
        title: 'Kebijakan Privasi & Keamanan Data | TAKTIS',
        description:
          'Pelajari bagaimana TAKTIS menerapkan model Routing Only, menyimpan pertanyaan formulir kontak secara aman, dan menjaga kerahasiaan data bisnis Anda.',
      },
      sections: [
        {
          heading: '1. Model Pengolahan Data ("Routing Only")',
          body: 'Situs web TAKTIS berfungsi sebagai lapisan informasi dan perutean komunikasi melalui WhatsApp serta email. Kami tidak menyediakan pendaftaran akun langsung atau basis data profil pengguna di situs ini.',
        },
        {
          heading: '2. Penyimpanan Formulir Kontak',
          body: 'Pertanyaan yang dikirimkan melalui formulir kontak situs diproses dan disimpan secara aman menggunakan Cloudflare D1 untuk memastikan pesan terkirim dengan andal, mencegah kehilangan pesan, dan menjaga jejak audit komunikasi bisnis.',
        },
        {
          heading: '3. Modul Siap Pakai & Sistem Kustom',
          body: 'Modul siap pakai TAKTIS beroperasi tanpa pengumpulan data pribadi pengunjung. Untuk pembangunan sistem kustom, seluruh alur kerja dan data operasional klien dilindungi dengan kerahasiaan ketat.',
        },
        {
          heading: '4. Hak Penghapusan Data',
          body: 'Anda dapat meminta penghapusan data pertanyaan Anda kapan saja melalui halaman Penghapusan Data atau lewat saluran resmi TAKTIS.',
        },
      ],
    },
    syarat: {
      id: 'syarat' as const,
      title: 'Syarat & Ketentuan Layanan',
      subtitle: 'Ketentuan layanan, batas tanggung jawab, pembayaran sistem kustom, dan penyelesaian sengketa TAKTIS.',
      seo: {
        title: 'Syarat & Ketentuan Layanan Otomasi | TAKTIS',
        description:
          'Baca ketentuan layanan TAKTIS terkait batas tanggung jawab platform, kewajiban klien, jadwal pembayaran sistem kustom, serta penyelesaian sengketa.',
      },
      sections: [
        {
          heading: '1. Batas Tanggung Jawab Dua Tingkat',
          body: 'TAKTIS bertanggung jawab atas konfigurasi dan pembangunan infrastruktur sistem yang kami buat. TAKTIS tidak bertanggung jawab atas gangguan layanan, perubahan kebijakan, atau pemadaman dari platform AI eksternal maupun penyedia hosting/infrastruktur pihak ketiga.',
        },
        {
          heading: '2. Tanggung Jawab Klien',
          body: 'Klien bertanggung jawab penuh atas kepatuhan penggunaan platform, keamanan kredensial akun, kepatuhan terhadap ketentuan layanan perpesanan, serta pemeliharaan langganan pihak ketiga (VPS, hosting, dan domain).',
        },
        {
          heading: '3. Pembayaran, Pembatalan & Hak Kekayaan Intelektual',
          body: 'Untuk sistem kustom, uang muka disepakati saat proposal disetujui untuk menutup penyiapan infrastruktur awal, dan pelunasan dilakukan saat serah terima kredensial dan kepemilikan.',
        },
        {
          heading: '4. Hukum yang Berlaku & Penyelesaian Sengketa',
          body: 'Ketentuan ini tunduk pada hukum Republik Indonesia dengan domisili hukum di Jakarta, Indonesia. Setiap perselisihan wajib melalui masa audit dan negosiasi itikad baik terlebih dahulu sebelum menempuh jalur hukum formal.',
        },
      ],
    },
    cookie: {
      id: 'cookie' as const,
      title: 'Kebijakan Cookie & Pelacakan',
      subtitle: 'Pelacakan analitik bersifat opt-in ketat — tidak ada skrip pelacakan yang berjalan sebelum Anda memberi persetujuan.',
      seo: {
        title: 'Kebijakan Cookie & Analitik Opt-In | TAKTIS',
        description:
          'TAKTIS hanya menjalankan analitik anonim setelah persetujuan eksplisit Anda serta menyimpan preferensi lokal bahasa, tema, dan izin cookie di browser.',
      },
      sections: [
        {
          heading: '1. Analitik Berbasis Persetujuan',
          body: 'TAKTIS menggunakan analitik secara anonim untuk memahami halaman yang paling bermanfaat. Pengumpulan data bersifat opt-in ketat dengan penyaringan data pribadi sebelum diproses.',
        },
        {
          heading: '2. Perlindungan Spam & Penyimpanan Lokal',
          body: 'Formulir kontak dilindungi tanpa pelacakan invasif. Browser hanya menyimpan preferensi lokal taktis-consent, taktis-lang, dan taktis-theme.',
        },
      ],
    },
    'hapus-data': {
      id: 'hapus-data' as const,
      title: 'Prosedur Penghapusan Data',
      subtitle: 'Ajukan penghapusan riwayat pertanyaan atau data komunikasi Anda dari sistem kami.',
      seo: {
        title: 'Prosedur Penghapusan Data Pengguna | TAKTIS',
        description:
          'Pelajari cara mengajukan permohonan penghapusan riwayat pertanyaan formulir kontak dan data komunikasi Anda dari sistem penyimpanan data TAKTIS.',
      },
      sections: [
        {
          heading: '1. Cara Mengajukan Permintaan',
          body: 'Kirimkan pesan melalui WhatsApp resmi TAKTIS atau alamat kontak dengan mencantumkan nama dan nomor atau email yang sebelumnya Anda gunakan pada formulir kontak.',
        },
        {
          heading: '2. Proses Penghapusan Internal',
          body: 'Tim kami akan menghapus entri pertanyaan terkait secara permanen dari basis data Cloudflare D1 untuk menjaga kebersihan data serta memenuhi permintaan privasi Anda.',
        },
      ],
    },
  },
  ui: {
    nav: ['Beranda', 'Layanan', 'Solusi', 'Paket', 'Studi Kasus', 'Tentang', 'Kontak'],
    navTopLinks: ['layanan', 'solusi', 'paket', 'studi-kasus', 'tentang'] as const,
    menu: 'Menu',
    menuClose: 'Tutup menu',
    menuCta: 'Konsultasi Gratis',
    footerNavLabel: 'Peta situs',
    footerLegalLabel: 'Legal & Privasi',
    footerTagline: 'Otomasi operasional untuk UMKM dan solopreneur',
    copyright: '© 2026 TAKTIS',
    cookieSettings: 'Pengaturan Cookie',
    skip: 'Lewati ke konten',
    askPlan: 'Tanya paket',
    themeLabel: 'Ganti mode terang atau gelap',
    backToTop: 'Kembali ke atas',
    consent: {
      aria: 'Persetujuan analitik',
      text: 'Kami memakai analitik anonim hanya setelah Anda setuju.',
      privacyLink: 'Kebijakan Privasi',
      cookieLink: 'Kebijakan Cookie',
      accept: 'Setuju',
      decline: 'Tolak',
    },
    switchLabel: 'Pilih bahasa',
  },
};

export type Content = typeof content;
