import type { SectorId } from './lib/sectorIds';

// 01-07 are the core modules; 08-13 are extension modules offered per sector.
export type ModuleCode = '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12' | '13';
export type Module = {
  code: ModuleCode;
  title: string;
  summary: string;
  icon: string; // file name under assets/iso/
  fill: string;
  stroke: string;
};
export type Sector = {
  id: SectorId;
  group: 'usaha' | 'pendidikan' | 'riset';
  name: string; // short name for cards and the form select
  title: string; // page headline (the only h1 on the sector page)
  short: string; // one line for the hub and the picker
  pain: string[];
  modules: ModuleCode[];
  scenario: { title: string; before: string[]; after: string[] };
  waMessage: string;
  seo: { title: string; description: string };
};
export type Plan = {
  id: 'starter' | 'bertumbuh' | 'custom';
  name: string;
  priceFrom: string;
  forWho: string;
  includes: string[];
};
export type Faq = { q: string; a: string };

export const content = {
  seo: {
    title: 'TAKTIS | Otomasi dan Solusi IT untuk UMKM',
    description:
      'TAKTIS membantu UMKM dan solopreneur di Indonesia mengotomasi pekerjaan berulang: stok, pesanan, konten, pelanggan, dan chatbot. Konsultasi pertama gratis.',
    pages: {
      layanan: {
        title: 'Layanan Otomasi untuk UMKM dan Solopreneur | TAKTIS',
        description:
          'Tujuh layanan otomasi dari TAKTIS untuk usaha kecil: stok, produksi, integrasi, pesanan, konten, data pelanggan, dan chatbot yang menjawab sendiri.',
      },
      solusi: {
        title: 'Solusi Otomasi untuk Berbagai Bidang | TAKTIS',
        description:
          'Lihat solusi otomasi TAKTIS untuk F&B, manufaktur kecil, distribusi, kreator, eksportir, komunitas, sekolah, dan riset. Pilih yang paling mirip dengan Anda.',
      },
      paket: {
        title: 'Paket dan Harga Otomasi untuk UMKM | TAKTIS',
        description:
          'Pilih paket otomasi TAKTIS sesuai tahap usaha, dari Starter sampai Full Custom. Lihat harga mulai dari dan jawaban atas pertanyaan yang sering muncul.',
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
  },
  cta: {
    title: 'Siap merapikan proses yang paling merepotkan?',
    text: 'Konsultasi pertama gratis. Ceritakan prosesnya lewat WhatsApp atau formulir, lalu kita lihat bagian mana yang paling layak diotomasi lebih dulu.',
    secondary: 'Kirim pertanyaan',
  },
  hero: {
    eyebrow: 'Mitra IT & otomasi untuk UMKM dan solopreneur',
    title: 'Kerja lebih sedikit, hasil lebih banyak.',
    lede: 'TAKTIS membantu usaha kecil di Indonesia menyerahkan pekerjaan berulang kepada sistem pintar yang bekerja sendiri, supaya Anda fokus pada hal yang membesarkan usaha.',
    note: 'Konsultasi pertama gratis. Ceritakan proses yang paling merepotkan.',
    toolsIntro: 'Bisa dihubungkan dengan alat yang sudah Anda pakai',
    toolsNote: 'Logo dan nama merek milik pemiliknya masing-masing.',
    ctaPrimary: 'Chat via WhatsApp',
    ctaSecondary: 'Konsultasi Gratis',
  },
  problem: {
    title: 'Masalahnya bukan kurang semangat, tapi kurang tangan.',    points: [
      'Menghitung dan mencatat secara manual membuat angka di catatan sering berbeda dengan kondisi sebenarnya.',
      'Pemilik usaha kecil harus mengerjakan semuanya sendiri, dan satu orang tidak bisa mengerjakan banyak hal sekaligus.',
      'Otomasi mengambil alih bagian yang berulang, sehingga waktu Anda kembali untuk pelanggan dan pertumbuhan.',
    ],
  },
  modules: [
    { code: '01', title: 'Gudang & Stok', summary: 'Catat dan cocokkan stok dengan kondisi nyata, tanpa kertas dan input ulang.', icon: '01_warehouse_stock.svg', fill: '#38BDF8', stroke: '#0369A1' },
    { code: '02', title: 'Produksi & Perakitan', summary: 'Pantau tahapan kerja dari bahan sampai barang jadi dalam satu tampilan.', icon: '02_production_tracking.svg', fill: '#818CF8', stroke: '#4338CA' },
    { code: '03', title: 'Integrasi Web & API', summary: 'Hubungkan website, aplikasi, dan alat yang sudah Anda pakai agar data mengalir sendiri.', icon: '03_web_api_taktis_core.svg', fill: '#14B8A6', stroke: '#0F766E' },
    { code: '04', title: 'Penjualan & Pesanan', summary: 'Terima, catat, dan lacak pesanan dari berbagai kanal tanpa salin-tempel.', icon: '04_sales_orders.svg', fill: '#FBBF24', stroke: '#B45309' },
    { code: '05', title: 'Otomatisasi Konten', summary: 'Siapkan dan jadwalkan konten rutin supaya kehadiran online tetap jalan.', icon: '05_content_automation.svg', fill: '#34D399', stroke: '#047857' },
    { code: '06', title: 'CRM & Database', summary: 'Simpan data pelanggan dan riwayatnya rapi, lengkap dengan pengingat tindak lanjut.', icon: '06_crm_database.svg', fill: '#A78BFA', stroke: '#6D28D9' },
    { code: '07', title: 'Chatbot AI & Layanan', summary: 'Jawab pertanyaan yang sama setiap hari, juga dari dokumen Anda sendiri, sementara Anda mengerjakan hal lain.', icon: '07_ai_chatbot_service.svg', fill: '#FB7185', stroke: '#BE123C' },
  ] satisfies Module[],
  // Extra modules that sector pages can pick from. Icons reuse existing isometric artwork until new ones are drawn.
  extensionModules: [
    { code: '08', title: 'Pemantau Pasar & Harga', summary: 'Kumpulkan daftar barang dan harga dari sumber yang boleh diakses secara berkala, lalu rapikan dalam satu tabel.', icon: 'how_it_works_sync.svg', fill: '#38BDF8', stroke: '#0369A1' },
    { code: '09', title: 'Analitik & Iklan', summary: 'Lihat angka penjualan dan iklan dalam satu dasbor, dengan pelacakan iklan yang dipasang dengan benar.', icon: 'taktis_system_flow.svg', fill: '#818CF8', stroke: '#4338CA' },
    { code: '10', title: 'Kalkulator Omzet & Laba', summary: 'Hitung omzet, modal, dan laba bersih otomatis dari data penjualan Anda.', icon: '04_sales_orders.svg', fill: '#FBBF24', stroke: '#B45309' },
    { code: '11', title: 'Email Perkenalan Bisnis', summary: 'Susun dan jadwalkan email perkenalan ke calon pelanggan bisnis, lengkap dengan pengingat tindak lanjut.', icon: 'contact_dispatch.svg', fill: '#34D399', stroke: '#047857' },
    { code: '12', title: 'Modul Belajar & Animasi', summary: 'Materi belajar di aplikasi web atau Notion, animasi penjelasan 2D/3D, serta ringkasan dan diagram alur.', icon: 'approach_delivery_path.svg', fill: '#A78BFA', stroke: '#6D28D9' },
    { code: '13', title: 'Pelacakan & Riset', summary: 'Telusuri asal dan perjalanan data atau bahan, dan temukan publikasi yang terbit berulang di bidang Anda.', icon: 'items/shared_record_hub.svg', fill: '#14B8A6', stroke: '#0F766E' },
  ] satisfies Module[],
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      priceFrom: 'Mulai dari Rp 499rb',
      forWho: 'Untuk usaha yang baru ingin merapikan satu proses.',
      includes: ['Satu alur kerja diotomasi', 'Sesi pemetaan kebutuhan', 'Panduan pemakaian singkat'],
    },
    {
      id: 'bertumbuh',
      name: 'UMKM Bertumbuh',
      priceFrom: 'Mulai dari Rp 1,999jt',
      forWho: 'Untuk usaha yang mulai ramai dan butuh beberapa proses saling terhubung.',
      includes: ['Beberapa modul yang saling terhubung', 'Penyesuaian dengan alat yang sudah dipakai', 'Pendampingan awal setelah berjalan'],
    },
    {
      id: 'custom',
      name: 'Full Custom',
      priceFrom: 'Mulai dari Rp 3,999jt',
      forWho: 'Untuk kebutuhan khusus yang tidak muat di paket standar.',
      includes: ['Rancangan sistem sesuai proses usaha Anda', 'Semua bagian sistem saling terhubung', 'Dokumentasi dan serah terima'],
    },
  ] satisfies Plan[],
  // Every sector scenario is an illustration, never a real client story (the page labels it "Contoh skenario").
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
        title: 'Otomasi untuk F&B dan Retail | TAKTIS',
        description:
          'Rapikan stok bahan, pesanan, dan data pelanggan kafe, restoran, atau toko Anda dengan otomasi dari TAKTIS. Konsultasi pertama gratis lewat WhatsApp.',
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
        title: 'Otomasi untuk Manufaktur Kecil dan Bengkel | TAKTIS',
        description:
          'Pantau bahan, tahap produksi, dan pesanan sampai barang jadi dalam satu tampilan. TAKTIS membantu bengkel dan produksi kecil. Konsultasi pertama gratis.',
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
        title: 'Otomasi untuk Distribusi dan Logistik | TAKTIS',
        description:
          'Cocokkan stok antar gudang, catat pesanan reseller, dan lacak pengiriman dalam satu data. TAKTIS membantu distributor kecil. Konsultasi pertama gratis.',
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
        title: 'Otomasi untuk Kreator dan Media | TAKTIS',
        description:
          'Jadwalkan konten, kumpulkan angka audiens dalam satu dasbor, dan rapikan kerja sama sponsor. TAKTIS membantu kreator dan tim media. Konsultasi pertama gratis.',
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
        title: 'Otomasi untuk Eksportir dan Pelaku Ekspor | TAKTIS',
        description:
          'Pantau harga pasar tujuan, rapikan data calon pembeli, dan jadwalkan email perkenalan bisnis. TAKTIS membantu eksportir kecil. Konsultasi pertama gratis.',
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
        title: 'Otomasi untuk Event dan Komunitas | TAKTIS',
        description:
          'Rekap pendaftaran, kirim pengingat otomatis, dan simpan data peserta untuk acara berikutnya. TAKTIS membantu penyelenggara event dan komunitas. Konsultasi gratis.',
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
        title: 'Otomasi untuk Sekolah dan Lembaga Pelatihan | TAKTIS',
        description:
          'Susun modul belajar daring, animasi penjelasan, ringkasan materi, dan chatbot yang menjawab dari materi Anda sendiri. Hubungi TAKTIS untuk konsultasi gratis.',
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
          'Lacak asal dan perjalanan data dalam satu dasbor, dan pantau publikasi yang terbit berulang di bidang Anda. TAKTIS membantu tim riset. Konsultasi gratis.',
      },
    },
  ] satisfies Sector[],
  sectorsSection: {
    eyebrow: 'Solusi',
    title: 'Pilih bidang yang paling mirip dengan Anda',
    lede: 'Modul yang sama dirangkai berbeda untuk tiap bidang. Pilih yang paling dekat, lalu ceritakan kebutuhan Anda.',
    groups: { usaha: 'Untuk usaha', pendidikan: 'Untuk pendidikan', riset: 'Untuk riset' },
    open: 'Lihat solusi',
    painTitle: 'Yang sering menyita waktu',
    modulesTitle: 'Modul yang biasanya dipakai',
    scenarioLabel: 'Contoh skenario',
    scenarioNote: 'Ini gambaran contoh, bukan cerita klien nyata.',
    beforeLabel: 'Sebelum',
    afterLabel: 'Sesudah',
    priceNote: 'Harga mengikuti paket yang sama untuk semua bidang. Angka pastinya kami tetapkan setelah memahami kebutuhan Anda.',
    ask: 'Tanya untuk bidang ini',
    pickerTitle: 'Pilih bidang Anda',
    pickerLede: 'Lihat contoh otomasi yang paling dekat dengan usaha atau lembaga Anda.',
    notListed: 'Bidang Anda belum tercantum? Ceritakan lewat WhatsApp, kami bantu petakan.',
  },
  caseStudy: {
    title: 'Dari hitung kertas ke data yang langsung cocok',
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
    eyebrow: 'Studi kasus',
    beforeLabel: 'Sebelum',
    afterLabel: 'Sesudah',
    compareLabel: 'Geser untuk membandingkan sebelum dan sesudah',
    screens: {
      title: 'Contoh tampilan aplikasi',
      note: 'Ilustrasi tampilan, bukan data nyata.',
      login: { caption: 'Masuk dengan akun masing-masing', alt: 'Ilustrasi halaman masuk aplikasi opname stok', title: 'Opname Stok', subtitle: 'Portal rekonsiliasi', user: 'Nama pengguna', pass: 'Kata sandi', button: 'Masuk' },
      overview: { caption: 'Ringkasan status rekonsiliasi secara langsung', alt: 'Ilustrasi dasbor ringkasan status rekonsiliasi stok', title: 'Ringkasan dasbor', live: 'Langsung', stats: ['Sinkron', 'Data hilang', 'Tidak tersedia'], progress: 'Progres keseluruhan' },
      search: { caption: 'Cari barang, lalu catat temuan beserta foto', alt: 'Ilustrasi halaman pencarian barang untuk mencatat hasil opname', title: 'Cari atau masukkan kode barang', placeholder: 'Masukkan kode barang untuk mencari...', actions: ['Sinkron', 'Data hilang', 'Tidak tersedia'] },
    },
  },
  about: {
    title: 'Tentang kami',
    body: [
      'Kami adalah mitra IT dan otomasi untuk pemilik usaha kecil di Indonesia. Banyak UMKM dan solopreneur masih menghitung dan mencatat secara manual, sehingga angka di catatan sering berbeda dengan kenyataan dan waktu habis untuk pekerjaan berulang.',
      'Kami hadir untuk mengambil alih bagian yang melelahkan itu. Dengan otomasi, kami merancang dan membangun sistem yang pas untuk cara kerja Anda: stok, pesanan, konten, pelanggan, sampai chatbot layanan.',
      'Apa pun tahap usaha Anda, dari satu proses kecil sampai sistem lengkap, kami siap mendengarkan, memetakan, dan menemani sampai sistemnya berjalan. Ceritakan proses yang paling merepotkan, dan konsultasi pertama kami berikan gratis.',
    ],
    name: null as string | null,
    photo: null as string | null,
    eyebrow: 'Mitra IT dan otomasi',
    bubble: 'Ceritakan prosesnya. Kopinya sudah siap.',
    mascotAlt: 'Maskot TAKTIS: robot ramah berheadset yang memegang secangkir kopi',
    pillarsTitle: 'Cara kami bekerja bersama Anda',
    pillars: [
      { title: 'Mendengarkan', text: 'Kami mulai dari cerita Anda: proses mana yang paling menyita waktu, bukan dari daftar fitur.' },
      { title: 'Memetakan', text: 'Kami petakan alurnya, lalu beri usulan, perkiraan waktu, dan harga pasti sebelum pekerjaan dimulai.' },
      { title: 'Menemani', text: 'Sistem kami bangun dan serahkan, lalu kami tetap menemani sampai berjalan. Perawatan setelahnya opsional.' },
    ],
  },
  faq: [
    { q: 'Apakah saya perlu paham teknologi?', a: 'Tidak. Anda cukup menceritakan proses yang paling merepotkan, dan kami yang merancang serta menyiapkan sistemnya.' },
    { q: 'Berapa lama sampai sistemnya jalan?', a: 'Tergantung paket dan kerumitan proses. Setelah sesi pemetaan, kami sampaikan perkiraan waktunya sebelum Anda memutuskan.' },
    { q: 'Apakah harga di halaman ini sudah pasti?', a: 'Harga yang tertera adalah harga mulai dari. Angka pastinya kami tetapkan setelah memahami kebutuhan Anda, dan Anda setuju dulu sebelum pekerjaan dimulai.' },
    { q: 'Bagaimana dengan data usaha saya?', a: 'Data tetap milik Anda. Kami hanya mengakses yang diperlukan untuk pekerjaan, dan kita sepakati bersama sebelumnya.' },
    { q: 'Apakah ada biaya bulanan?', a: 'Tidak wajib. Perawatan dan penyesuaian setelah sistem berjalan bersifat opsional, dan bisa kita bicarakan kapan pun dibutuhkan.' },
    { q: 'Bagaimana cara memulai?', a: 'Hubungi lewat WhatsApp atau jadwalkan konsultasi gratis. Ceritakan prosesnya, lalu kita lihat bagian mana yang paling layak diotomasi lebih dulu.' },
  ] satisfies Faq[],
  howItWorks: {
    eyebrow: 'Cara kerja',
    title: 'Dari ngobrol sampai sistem berjalan',
    steps: [
      { title: 'Ceritakan prosesnya', text: 'Hubungi lewat WhatsApp atau formulir, lalu ceritakan proses yang paling merepotkan. Konsultasi pertama gratis.' },
      { title: 'Kami petakan dan usulkan', text: 'Kami memetakan kebutuhan Anda, lalu menyampaikan usulan, perkiraan waktu, dan harga pastinya. Anda setuju dulu sebelum pekerjaan dimulai.' },
      { title: 'Kami bangun dan temani', text: 'Kami membangun sistemnya, menyerahkannya, dan menemani sampai berjalan. Perawatan lanjutan bersifat opsional.' },
    ],
  },
  contact: {
    title: 'Mari bicara tentang usaha Anda',
    lede: 'Konsultasi pertama gratis. Pilih cara yang paling nyaman, semuanya berujung ke kami langsung.',
    privacyNote: 'Data yang Anda kirim hanya dipakai untuk menanggapi permintaan Anda.',
    labels: { whatsapp: 'Chat via WhatsApp', booking: 'Jadwalkan Konsultasi Gratis', form: 'Isi Formulir' },
    waMessage: 'Halo TAKTIS, saya ingin berdiskusi tentang usaha saya.',
    form: {
      title: 'Punya pertanyaan?',
      lede: 'Tulis di sini, kami balas lewat email atau WhatsApp.',
      requiredNote: 'Semua kolom wajib diisi, kecuali bidang usaha.',
      sector: { label: 'Bidang usaha (boleh dikosongkan)', none: 'Pilih bidang', other: 'Lainnya' },
      name: 'Nama',
      email: 'Email',
      phone: 'Nomor telepon / WhatsApp',
      message: 'Pertanyaan Anda',
      submit: 'Kirim pertanyaan',
      sending: 'Mengirim…',
      success: 'Terima kasih! Pertanyaan Anda sudah kami terima. Kami akan menghubungi Anda secepatnya.',
      failed: 'Pertanyaan belum terkirim. Coba lagi, atau hubungi kami lewat WhatsApp.',
      privacy: 'Data Anda hanya disimpan untuk menanggapi pertanyaan ini dan tidak dibagikan ke pihak lain. Perlindungan spam oleh Cloudflare Turnstile.',
      errors: {
        required: 'Wajib diisi.',
        name: 'Nama minimal 2 huruf.',
        email: 'Masukkan email yang valid, misalnya nama@contoh.com.',
        phone: 'Masukkan nomor telepon yang valid (8–15 digit).',
        message: 'Pertanyaan minimal 5 karakter dan maksimal 2000 karakter.',
      },
    },
  },
  assistant: {
    launcher: 'Tanya asisten',
    launcherAria: 'Buka asisten TAKTIS',
    title: 'Asisten TAKTIS',
    close: 'Tutup',
    greeting: 'Halo, saya asisten TAKTIS. Saya bisa membantu Anda membuka halaman, melihat paket, atau mencari modul yang cocok untuk masalah usaha Anda.',
    inputLabel: 'Pertanyaan atau masalah usaha Anda',
    placeholder: 'Contoh: stok gudang sering tidak cocok',
    send: 'Kirim',
    quickChoices: 'Pilihan cepat',
    chips: { services: 'Layanan', plans: 'Paket & harga', solutions: 'Solusi', contact: 'Kontak' },
    linksLead: 'Halaman yang mungkin Anda cari:',
    plansLead: 'Paket dan harga mulai dari (angka pasti setelah konsultasi):',
    stackLead: 'Modul yang kemungkinan dipakai:',
    stackSource: {
      rules: 'Dicocokkan dari kata kunci di perangkat Anda.',
      ai: 'Dipilih oleh model AI kecil yang berjalan di browser Anda.',
    },
    noMatch: 'Belum ada yang cocok. Coba tulis dengan kata lain, pilih pilihan cepat, atau tanyakan langsung lewat WhatsApp.',
    refused: {
      empty: 'Tulis dulu pertanyaan atau masalah usaha Anda.',
      tooLong: 'Pesannya terlalu panjang. Ringkas di bawah 400 karakter.',
      offTopic: 'Asisten ini hanya membantu soal halaman, paket, dan modul TAKTIS untuk masalah usaha. Coba tanya tentang layanan, paket, atau proses usaha Anda.',
    },
    whatsappLead: 'Halo TAKTIS, saya tertarik dengan modul ini untuk usaha saya:',
    whatsapp: 'Diskusikan lewat WhatsApp',
    disclaimer: 'Ini gambaran awal. Kami memastikan kebutuhan Anda dalam konsultasi pertama yang gratis.',
    llm: {
      unsupported: 'Browser ini belum mendukung WebGPU, jadi jawaban dicocokkan dari kata kunci.',
      enable: 'Aktifkan AI lokal',
      enableNote:
        'Model kecil diunduh sekali dari penyimpanan TAKTIS di Cloudflare lalu disimpan di browser. Perangkat perlu mendukung WebGPU dan memori grafis yang cukup. Pertanyaan Anda diproses di perangkat dan tidak dikirim ke server TAKTIS.',
      loading: 'Mengunduh model… {percent}%',
      ready: 'AI lokal aktif. Pertanyaan berikutnya dibantu AI di perangkat Anda.',
      failed: 'AI lokal belum bisa berjalan di browser ini. Jawaban tetap dicocokkan dari kata kunci.',
    },
  },
  sections: {
    services: { eyebrow: 'Layanan', title: 'Tujuh modul yang bisa dirangkai sesuai kebutuhan' },
    plans: { eyebrow: 'Paket', title: 'Pilih yang sesuai tahap usaha Anda' },
    faq: { title: 'Pertanyaan yang sering muncul' },
  },
  ui: {
    nav: ['Beranda', 'Layanan', 'Solusi', 'Paket', 'Studi Kasus', 'Tentang', 'Kontak'],
    menu: 'Menu',
    menuCta: 'Konsultasi gratis',
    footerNavLabel: 'Peta situs',
    skip: 'Lewati ke konten',
    askPlan: 'Tanya paket',
    moduleAlt: 'Ilustrasi modul',
    heroAlt: 'Ilustrasi isometrik alur kerja usaha kecil yang terhubung dan berjalan otomatis',
    consent: {
      aria: 'Persetujuan analitik',
      text: 'Kami memakai analitik anonim untuk memahami halaman mana yang berguna.',
      accept: 'Setuju',
      decline: 'Tolak',
    },
    switchLabel: 'Pilih bahasa',
  },
};

export type Content = typeof content;
