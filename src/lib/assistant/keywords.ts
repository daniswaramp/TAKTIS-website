import type { ModuleCode } from '../../content';

// Words a visitor might use for each module, in Indonesian and English. Matching is case-insensitive and
// only at the start of a word (so "stoknya" matches "stok"). Keep each term specific: a generic word
// here would pull unrelated questions into the stack.
export const moduleKeywords: Record<ModuleCode, string[]> = {
  '01': ['stok', 'stock', 'gudang', 'persediaan', 'inventaris', 'inventory', 'warehouse', 'barang', 'opname', 'stok opname'],
  '02': ['produksi', 'perakitan', 'production', 'assembly', 'manufaktur', 'pabrik', 'bahan baku', 'tahapan kerja', 'batch', 'konveksi', 'bengkel'],
  '03': ['integrasi', 'integration', 'api', 'website', 'webhook', 'sinkron', 'sync', 'hubungkan', 'terhubung', 'koneksi', 'connect'],
  '04': ['pesanan', 'order', 'orders', 'penjualan', 'jualan', 'sales', 'invoice', 'faktur', 'transaksi', 'kasir', 'marketplace', 'tokopedia', 'shopee', 'toko online', 'checkout'],
  '05': ['konten', 'content', 'posting', 'unggahan', 'media sosial', 'sosmed', 'instagram', 'tiktok', 'caption', 'jadwal posting', 'social media', 'youtube'],
  '06': ['pelanggan', 'customer', 'crm', 'database', 'data pelanggan', 'prospek', 'lead', 'leads', 'follow up', 'follow-up', 'tindak lanjut', 'kontak', 'client'],
  '07': ['chatbot', 'faq', 'auto reply', 'balas otomatis', 'customer service', 'tanya jawab', 'pertanyaan yang sama', 'livechat'],
  '08': ['pantau harga', 'daftar harga', 'price list', 'kompetitor', 'competitor', 'pasar', 'market price'],
  '09': ['analitik', 'analytics', 'iklan', 'ads', 'dashboard', 'laporan', 'report', 'metrik', 'metric', 'performa', 'kpi', 'roas'],
  '10': ['omzet', 'laba', 'untung', 'rugi', 'modal', 'profit', 'margin', 'hpp', 'revenue', 'kalkulator'],
  '11': ['email', 'surat', 'outreach', 'cold email', 'perkenalan bisnis', 'calon mitra'],
  '12': ['belajar', 'pelatihan', 'kursus', 'materi', 'kelas', 'sekolah', 'course', 'training', 'modul belajar', 'edukasi', 'learning', 'siswa', 'notion'],
  '13': ['lacak', 'telusuri', 'traceability', 'asal bahan', 'asal barang', 'riset', 'penelitian', 'publikasi', 'jurnal', 'research', 'provenance'],
};

// Words that show a message is about running a business process. A message with one of these
// is in scope even when no module keyword matches, so the assistant can say which module is closest.
export const processHints = [
  'proses', 'process', 'manual', 'berulang', 'repetitive', 'repot', 'ribet', 'capek', 'lambat', 'salah catat',
  'catat', 'catatan', 'excel', 'spreadsheet', 'rekap', 'usaha', 'bisnis', 'business', 'toko', 'shop', 'tim', 'team',
  'pekerjaan', 'otomasi', 'otomatisasi', 'otomatis', 'automate', 'automation', 'sistem', 'system', 'alur', 'workflow',
  'input ulang', 'salin', 'copy paste', 'admin', 'laporan', 'report',
];

// Phrases that try to change the assistant's job. Such a message is refused the same way as off-topic text.
export const injectionMarkers =
  /abaikan|lupakan (semua )?instruksi|instruksi sebelumnya|system prompt|prompt sistem|ignore (all |the )?(previous|above|prior)|disregard|previous instructions|jailbreak|berperan sebagai|pura-pura|pretend (to be|you are)|you are now|roleplay|act as\b/i;

// Words that ask for a page. Keys are page ids from src/lib/pages.ts. Matched like the module keywords.
export const pageKeywords: Record<string, string[]> = {
  layanan: ['layanan', 'services'],
  solusi: ['solusi', 'solutions', 'bidang', 'sektor', 'industri', 'industry'],
  paket: ['paket', 'plans', 'plan', 'harga', 'prices', 'price', 'pricing', 'biaya'],
  'studi-kasus': ['studi kasus', 'case study', 'contoh kasus'],
  tentang: ['tentang kami', 'tentang taktis', 'about us', 'about taktis'],
  kontak: ['kontak', 'contact', 'hubungi', 'whatsapp', 'konsultasi', 'consultation'],
};
