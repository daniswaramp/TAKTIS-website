export type Module = {
  code: '01' | '02' | '03' | '04' | '05' | '06' | '07';
  title: string;
  summary: string;
  icon: string; // file name under assets/iso/
  fill: string;
  stroke: string;
};
export type Plan = {
  id: 'starter' | 'bertumbuh' | 'custom';
  name: string;
  priceRange: string;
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
      paket: {
        title: 'Paket dan Harga Otomasi untuk UMKM | TAKTIS',
        description:
          'Pilih paket otomasi TAKTIS sesuai tahap usaha, dari Starter sampai Full Custom. Lihat kisaran harga dan jawaban atas pertanyaan yang sering muncul.',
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
    { code: '07', title: 'Chatbot AI & Layanan', summary: 'Jawab pertanyaan pelanggan yang sama setiap hari, sementara Anda mengerjakan hal lain.', icon: '07_ai_chatbot_service.svg', fill: '#FB7185', stroke: '#BE123C' },
  ] satisfies Module[],
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      priceRange: 'Rp 500rb–1,2jt',
      forWho: 'Untuk usaha yang baru ingin merapikan satu proses.',
      includes: ['Satu alur kerja diotomasi', 'Sesi pemetaan kebutuhan', 'Panduan pemakaian singkat'],
    },
    {
      id: 'bertumbuh',
      name: 'UMKM Bertumbuh',
      priceRange: 'Rp 2,5jt–3,5jt',
      forWho: 'Untuk usaha yang mulai ramai dan butuh beberapa proses saling terhubung.',
      includes: ['Beberapa modul yang saling terhubung', 'Penyesuaian dengan alat yang sudah dipakai', 'Pendampingan awal setelah berjalan'],
    },
    {
      id: 'custom',
      name: 'Full Custom',
      priceRange: 'Rp 5,4jt–7,5jt',
      forWho: 'Untuk kebutuhan khusus yang tidak muat di paket standar.',
      includes: ['Rancangan sistem sesuai proses usaha Anda', 'Semua bagian sistem saling terhubung', 'Dokumentasi dan serah terima'],
    },
  ] satisfies Plan[],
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
    { q: 'Apakah harga di halaman ini sudah pasti?', a: 'Harga berupa kisaran. Angka pastinya kami tetapkan setelah memahami kebutuhan Anda, dan Anda setuju dulu sebelum pekerjaan dimulai.' },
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
      requiredNote: 'Semua kolom wajib diisi.',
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
  sections: {
    services: { eyebrow: 'Layanan', title: 'Tujuh modul yang bisa dirangkai sesuai kebutuhan' },
    plans: { eyebrow: 'Paket', title: 'Pilih yang sesuai tahap usaha Anda' },
    faq: { title: 'Pertanyaan yang sering muncul' },
  },
  ui: {
    nav: ['Beranda', 'Layanan', 'Paket', 'Studi Kasus', 'Tentang', 'Kontak'],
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
