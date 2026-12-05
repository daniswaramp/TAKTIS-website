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
  },
  hero: {
    eyebrow: 'Mitra IT & otomasi untuk UMKM dan solopreneur',
    title: 'Kerja lebih sedikit, hasil lebih banyak.',
    lede: 'TAKTIS membantu usaha kecil di Indonesia menyerahkan pekerjaan berulang kepada otomasi agentik, supaya Anda fokus pada hal yang membesarkan usaha.',
    ctaPrimary: 'Chat via WhatsApp',
    ctaSecondary: 'Konsultasi Gratis',
  },
  problem: {
    title: 'Masalahnya bukan kurang semangat, tapi kurang tangan.',
    points: [
      'Menghitung dan mencatat secara manual membuat angka di catatan sering berbeda dengan kondisi sebenarnya.',
      'Pemilik usaha kecil harus mengerjakan semuanya sendiri, dan satu orang tidak bisa mengerjakan banyak hal sekaligus.',
      'Otomasi agentik mengambil alih bagian yang berulang, sehingga waktu Anda kembali untuk pelanggan dan pertumbuhan.',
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
      includes: ['Beberapa modul terintegrasi', 'Penyesuaian dengan alat yang sudah dipakai', 'Pendampingan awal setelah berjalan'],
    },
    {
      id: 'custom',
      name: 'Full Custom',
      priceRange: 'Rp 5,4jt–7,5jt',
      forWho: 'Untuk kebutuhan khusus yang tidak muat di paket standar.',
      includes: ['Rancangan sistem sesuai proses usaha Anda', 'Integrasi lintas modul', 'Dokumentasi dan serah terima'],
    },
  ] satisfies Plan[],
  retainer: {
    name: 'Retainer (opsional)',
    price: 'Rp 400rb/bln',
    note: 'Perawatan, perbaikan kecil, dan penyesuaian berkala setelah sistem berjalan.',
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
      'Tim data cukup menarik satu query untuk melihat selisihnya.',
    ],
    note: 'Studi kasus ini dari pekerjaan nyata dan ditulis tanpa menyebut nama klien.',
  },
  about: {
    title: 'Tentang saya',
    body: [
      'Saya memulai TAKTIS karena melihat banyak pemilik usaha kecil masih menghitung dan mencatat secara manual, sehingga angkanya sering tidak cocok dengan kenyataan.',
      'Mereka juga sering bekerja sendirian atau dengan tim yang sangat kecil, jadi sulit mengerjakan banyak hal sekaligus.',
      'Di era revolusi industri ini, saya ingin menunjukkan bagaimana otomasi agentik dapat menaikkan produktivitas dan hasil usaha mereka. Saya bekerja langsung dengan pemilik usaha, dari memahami proses sampai sistemnya berjalan.',
    ],
    name: null as string | null,
    photo: null as string | null,
  },
  faq: [
    { q: 'Apakah saya perlu paham teknologi?', a: 'Tidak. Anda cukup menceritakan proses yang paling merepotkan, dan saya yang merancang serta menyiapkan sistemnya.' },
    { q: 'Berapa lama sampai sistemnya jalan?', a: 'Tergantung paket dan kerumitan proses. Setelah sesi pemetaan, saya sampaikan perkiraan waktunya sebelum Anda memutuskan.' },
    { q: 'Apakah harga di halaman ini sudah pasti?', a: 'Harga berupa kisaran. Angka pastinya saya tetapkan setelah memahami kebutuhan Anda, dan Anda setuju dulu sebelum pekerjaan dimulai.' },
    { q: 'Bagaimana dengan data usaha saya?', a: 'Data tetap milik Anda. Saya hanya mengakses yang diperlukan untuk pekerjaan, dan kita sepakati bersama sebelumnya.' },
    { q: 'Apakah ada biaya bulanan?', a: 'Tidak wajib. Retainer Rp 400rb/bln bersifat opsional untuk perawatan dan penyesuaian setelah sistem berjalan.' },
    { q: 'Bagaimana cara memulai?', a: 'Hubungi lewat WhatsApp atau jadwalkan konsultasi gratis. Ceritakan prosesnya, lalu kita lihat bagian mana yang paling layak diotomasi lebih dulu.' },
  ] satisfies Faq[],
  contact: {
    title: 'Mari bicara tentang usaha Anda',
    lede: 'Pilih cara yang paling nyaman. Semua berujung ke saya langsung.',
    privacyNote: 'Tombol jadwal dan formulir membuka halaman Google. Data yang Anda isi di sana dipakai hanya untuk menanggapi permintaan Anda.',
  },
};
