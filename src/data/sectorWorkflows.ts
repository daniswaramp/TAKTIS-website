import type { Lang } from '../i18n';
import type { SectorId } from '../lib/pages';

export interface WorkflowStep {
  badge: string;
  title: string;
  desc: string;
  prop: string;
  secondaryProp?: string;
  detail: string;
}

export interface SectorWorkflowData {
  subtitle: string;
  steps: WorkflowStep[];
}

export const sectorWorkflows: Record<Lang, Record<SectorId, SectorWorkflowData>> = {
  "id": {
    "fnb-retail": {
      "subtitle": "Alur pesan & kasir langsung memotong stok dapur tanpa rekap manual.",
      "steps": [
        {
          "badge": "01 · Pesanan Masuk",
          "title": "Kasir & Chat WhatsApp",
          "prop": "prop-pos-tablet",
          "secondaryProp": "prop-wa-bubble",
          "desc": "Pesanan dari meja kasir atau WhatsApp pelanggan masuk dalam satu antrean.",
          "detail": "Contoh: \"2 Es Kopi Susu + 1 Croissant\" otomatis tercatat tanpa ketik ulang di spreadsheet."
        },
        {
          "badge": "02 · Hub TAKTIS",
          "title": "Potong Stok & Hitung Total",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-coffee-stock",
          "desc": "TAKTIS memotong stok bahan baku sesuai resep dan mengirim total bayar otomatis.",
          "detail": "Susu UHT & biji kopi langsung berkurang; peringatan muncul otomatis saat mendekati batas aman."
        },
        {
          "badge": "03 · Hasil Tersinkron",
          "title": "Laporan & Rekap Harian Rapi",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Omzet harian, stok sisa, dan struk pelanggan tersinkron seketika.",
          "detail": "Tutup kasir malam hari cukup cek satu ringkasan—nol selisih antara catatan dan laci."
        }
      ]
    },
    "manufaktur-kecil": {
      "subtitle": "Dari permintaan produksi khusus hingga kontrol batch bahan baku dalam satu alur.",
      "steps": [
        {
          "badge": "01 · Order & Perakitan",
          "title": "SPK & Lini Produksi",
          "prop": "prop-assembly-gear",
          "secondaryProp": "prop-wa-bubble",
          "desc": "Pesanan khusus atau batch baru langsung memicu daftar komponen yang dibutuhkan.",
          "detail": "Tim bengkel tahu persis prioritas kerja hari ini tanpa mencari catatan kertas yang tercecer."
        },
        {
          "badge": "02 · Hub TAKTIS",
          "title": "Validasi Komponen & Progres",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-qr-scanner",
          "desc": "Setiap tahap perakitan memperbarui status pesanan dan stok suku cadang otomatis.",
          "detail": "Jika komponen menipis, sistem menandai pengadaan sebelum produksi terhenti."
        },
        {
          "badge": "03 · Hasil Tersinkron",
          "title": "Batch Siap Kirim & Terlacak",
          "prop": "prop-batch-box",
          "secondaryProp": "check-sync-seal",
          "desc": "Barang jadi masuk ke daftar siap kirim beserta catatan biaya per batch.",
          "detail": "Pelanggan mendapat kabar status pengerjaan secara otomatis begitu unit selesai."
        }
      ]
    },
    "distribusi-logistik": {
      "subtitle": "Scan barang keluar-masuk agar stok gudang dan tagihan reseller selalu cocok.",
      "steps": [
        {
          "badge": "01 · Terima & Scan",
          "title": "Cek Barcode Gudang",
          "prop": "prop-qr-scanner",
          "secondaryProp": "prop-wa-bubble",
          "desc": "Order reseller dan barang masuk gudang dipindai langsung dari perangkat tim.",
          "detail": "Menggantikan pencatatan surat jalan manual yang rawan salah hitung kuantitas."
        },
        {
          "badge": "02 · Hub TAKTIS",
          "title": "Sinkron Stok Multi-Gudang",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-batch-box",
          "desc": "TAKTIS membagi alokasi stok antar gudang dan menyiapkan surat jalan otomatis.",
          "detail": "Stok gudang utama dan cabang selalu real-time setiap ada pengiriman keluar."
        },
        {
          "badge": "03 · Hasil Tersinkron",
          "title": "Pengiriman & Piutang Jelas",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Reseller menerima konfirmasi pengiriman dan jadwal jatuh tempo yang terpantau.",
          "detail": "Tim keuangan langsung melihat tagihan mana yang sudah lunas dan mana yang perlu diingatkan."
        }
      ]
    },
    "kreator-media": {
      "subtitle": "Brief klien, jadwal tayang, dan persetujuan konten rapi tanpa tenggelam di chat.",
      "steps": [
        {
          "badge": "01 · Brief & DM Masuk",
          "title": "Permintaan Klien Terkumpul",
          "prop": "prop-wa-bubble",
          "secondaryProp": "prop-pos-tablet",
          "desc": "Pesan dari WhatsApp atau DM kolaborasi langsung masuk menjadi kartu brief terstruktur.",
          "detail": "Tidak ada lagi revisi atau detail produk yang tertinggal di riwayat chat panjang."
        },
        {
          "badge": "02 · Hub TAKTIS",
          "title": "Jadwalkan Produksi & Review",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-booking-cal",
          "desc": "TAKTIS mengatur tenggat editing, pengingat review klien, dan jadwal tayang.",
          "detail": "Editor dan talent mendapat notifikasi otomatis saat materi siap ditinjau."
        },
        {
          "badge": "03 · Hasil Tersinkron",
          "title": "Konten Tayang & Invoice Siap",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Begitu konten disetujui dan tayang, ringkasan performa & tagihan langsung dibuat.",
          "detail": "Tim kreator bisa fokus berkarya tanpa pusing mengejar administrasi proyek."
        }
      ]
    },
    "eksportir": {
      "subtitle": "Pantau kesiapan kontainer, dokumen ekspor, dan status batch dari satu tempat.",
      "steps": [
        {
          "badge": "01 · Kesiapan Batch",
          "title": "Verifikasi Kemasan & Lot",
          "prop": "prop-batch-box",
          "secondaryProp": "prop-assembly-gear",
          "desc": "Data berat, jumlah karton, dan nomor lot dari gudang terkumpul otomatis.",
          "detail": "Memastikan packing list dan invoice ekspor selalu sama dengan fisik di gudang."
        },
        {
          "badge": "02 · Hub TAKTIS",
          "title": "Validasi & Scan Muat",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-qr-scanner",
          "desc": "TAKTIS mencocokkan barang yang dimuat dengan dokumen pengiriman dan jadwal kapal.",
          "detail": "Mengurangi risiko selisih dokumen saat pemeriksaan kepabeanan atau buyer."
        },
        {
          "badge": "03 · Hasil Tersinkron",
          "title": "Dokumen & Tracking Rapi",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Buyer menerima pembaruan pengiriman dan dokumen ekspor yang konsisten.",
          "detail": "Tim operasional tidak perlu menyalin ulang data antar lembar kerja."
        }
      ]
    },
    "event-komunitas": {
      "subtitle": "Registrasi peserta, konfirmasi tiket WhatsApp, hingga check-in lokasi tanpa antre.",
      "steps": [
        {
          "badge": "01 · Pendaftaran Peserta",
          "title": "Jadwal & Kuota Tiket",
          "prop": "prop-booking-cal",
          "secondaryProp": "prop-wa-bubble",
          "desc": "Peserta memilih sesi dan mendaftar; kuota kursi otomatis terpotong.",
          "detail": "Mendukung pendaftaran individu maupun rombongan komunitas dengan konfirmasi instan."
        },
        {
          "badge": "02 · Hub TAKTIS",
          "title": "Kirim Tiket QR & Pengingat",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-qr-scanner",
          "desc": "TAKTIS mengirim e-tiket dan pengingat H-1 ke WhatsApp peserta secara otomatis.",
          "detail": "Panitia tidak perlu mengirim pesan pengingat satu per satu menjelang acara."
        },
        {
          "badge": "03 · Hasil Tersinkron",
          "title": "Check-in Cepat & Rekap Hadir",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Scan di meja registrasi langsung mencatat daftar hadir dan sertifikat peserta.",
          "detail": "Data kehadiran akurat seketika setelah acara dimulai."
        }
      ]
    },
    "sekolah-pelatihan": {
      "subtitle": "Absensi, rekap nilai tugas, dan laporan perkembangan peserta terhubung otomatis.",
      "steps": [
        {
          "badge": "01 · Input Kelas & Tugas",
          "title": "Rekap Nilai & Kehadiran",
          "prop": "prop-grade-sheet",
          "secondaryProp": "prop-booking-cal",
          "desc": "Pengajar mengisi absensi atau skor kelas dari satu tampilan ringkas.",
          "detail": "Menghilangkan pekerjaan menyalin nilai dari banyak file ke format rapor."
        },
        {
          "badge": "02 · Hub TAKTIS",
          "title": "Susun Profil & Progres",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-patient-card",
          "desc": "TAKTIS menggabungkan riwayat kehadiran, nilai, dan catatan pengajar per peserta.",
          "detail": "Setiap peserta memiliki kartu perkembangan yang selalu mutakhir."
        },
        {
          "badge": "03 · Hasil Tersinkron",
          "title": "Laporan Siap Kirim",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Ringkasan perkembangan siap dibagikan ke wali murid atau koordinator pelatihan.",
          "detail": "Administrasi akademik selesai jauh lebih cepat setiap akhir pekan atau semester."
        }
      ]
    },
    "riset": {
      "subtitle": "Data observasi lapangan langsung terolah menjadi grafik bersih dan terarsip rapi.",
      "steps": [
        {
          "badge": "01 · Catatan Lapangan",
          "title": "Input Data & Grafik Awal",
          "prop": "prop-lab-chart",
          "secondaryProp": "prop-qr-scanner",
          "desc": "Data sampel, kuesioner, atau pengukuran lab masuk dalam format seragam.",
          "detail": "Mengurangi kesalahan pengetikan saat memindahkan catatan kertas ke komputer."
        },
        {
          "badge": "02 · Hub TAKTIS",
          "title": "Bersihkan & Kelompokkan",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-grade-sheet",
          "desc": "TAKTIS memvalidasi kelengkapan entri dan mengelompokkan variabel secara otomatis.",
          "detail": "Data yang belum lengkap langsung ditandai agar mudah ditindaklanjuti."
        },
        {
          "badge": "03 · Hasil Tersinkron",
          "title": "Dataset Siap Analisis",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Tim peneliti langsung mendapatkan tabel terstruktur dan ringkasan tren terkini.",
          "detail": "Waktu persiapan data berkurang drastis sehingga fokus penuh pada analisis."
        }
      ]
    }
  },
  "en": {
    "fnb-retail": {
      "subtitle": "Order and POS flows automatically deduct kitchen stock without manual recaps.",
      "steps": [
        {
          "badge": "01 · Incoming Orders",
          "title": "POS & WhatsApp Chat",
          "prop": "prop-pos-tablet",
          "secondaryProp": "prop-wa-bubble",
          "desc": "Orders from the cashier counter or customer WhatsApp land in one queue.",
          "detail": "Example: \"2 Iced Lattes + 1 Croissant\" is logged automatically without re-typing into a spreadsheet."
        },
        {
          "badge": "02 · TAKTIS Hub",
          "title": "Deduct Stock & Calculate Total",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-coffee-stock",
          "desc": "TAKTIS deducts recipe ingredients automatically and sends the payment total.",
          "detail": "Milk and coffee beans update live; alerts trigger automatically when stock nears the minimum threshold."
        },
        {
          "badge": "03 · Synced Output",
          "title": "Clean Daily Reports & Recaps",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Daily revenue, remaining stock, and customer receipts sync instantly.",
          "detail": "Closing the register at night takes one summary check—zero mismatch between notes and the drawer."
        }
      ]
    },
    "manufaktur-kecil": {
      "subtitle": "From custom production requests to raw-material batch control in one workflow.",
      "steps": [
        {
          "badge": "01 · Order & Assembly",
          "title": "Work Orders & Production Line",
          "prop": "prop-assembly-gear",
          "secondaryProp": "prop-wa-bubble",
          "desc": "Custom orders or new batches automatically generate the required bill of materials.",
          "detail": "The workshop team knows today's exact priorities without hunting through scattered paper notes."
        },
        {
          "badge": "02 · TAKTIS Hub",
          "title": "Validate Parts & Progress",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-qr-scanner",
          "desc": "Each assembly stage updates order status and spare-parts stock automatically.",
          "detail": "When components run low, the system flags procurement before production stalls."
        },
        {
          "badge": "03 · Synced Output",
          "title": "Ready-to-Ship & Traceable Batches",
          "prop": "prop-batch-box",
          "secondaryProp": "check-sync-seal",
          "desc": "Finished goods enter the ready-to-ship list along with cost records per batch.",
          "detail": "Customers receive automatic progress notifications as soon as their units are completed."
        }
      ]
    },
    "distribusi-logistik": {
      "subtitle": "Scan outbound and inbound goods so warehouse stock and reseller invoices always match.",
      "steps": [
        {
          "badge": "01 · Receive & Scan",
          "title": "Warehouse Barcode Check",
          "prop": "prop-qr-scanner",
          "secondaryProp": "prop-wa-bubble",
          "desc": "Reseller orders and incoming goods are scanned directly from team devices.",
          "detail": "Replaces manual delivery-note logging that is prone to quantity miscounts."
        },
        {
          "badge": "02 · TAKTIS Hub",
          "title": "Multi-Warehouse Stock Sync",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-batch-box",
          "desc": "TAKTIS allocates stock across warehouses and prepares delivery notes automatically.",
          "detail": "Main and branch warehouse counts stay real-time on every outbound shipment."
        },
        {
          "badge": "03 · Synced Output",
          "title": "Clear Shipments & Receivables",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Resellers receive shipping confirmations and tracked payment due dates.",
          "detail": "Finance teams immediately see which invoices are paid and which need a reminder."
        }
      ]
    },
    "kreator-media": {
      "subtitle": "Client briefs, publishing schedules, and content approvals organized without getting lost in chat.",
      "steps": [
        {
          "badge": "01 · Briefs & DMs",
          "title": "Client Requests Collected",
          "prop": "prop-wa-bubble",
          "secondaryProp": "prop-pos-tablet",
          "desc": "Messages from WhatsApp or collaboration DMs turn into structured brief cards.",
          "detail": "No more revisions or product details buried in long chat threads."
        },
        {
          "badge": "02 · TAKTIS Hub",
          "title": "Schedule Production & Review",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-booking-cal",
          "desc": "TAKTIS manages editing deadlines, client review reminders, and publish dates.",
          "detail": "Editors and talent get notified automatically when drafts are ready for review."
        },
        {
          "badge": "03 · Synced Output",
          "title": "Published & Ready to Invoice",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Once content is approved and live, performance summaries and invoices are generated.",
          "detail": "Creative teams can focus on producing work instead of chasing project admin."
        }
      ]
    },
    "eksportir": {
      "subtitle": "Track container readiness, export documents, and batch status from one place.",
      "steps": [
        {
          "badge": "01 · Batch Readiness",
          "title": "Verify Packaging & Lots",
          "prop": "prop-batch-box",
          "secondaryProp": "prop-assembly-gear",
          "desc": "Weight, carton counts, and lot numbers from the warehouse are gathered automatically.",
          "detail": "Ensures packing lists and export invoices always match physical stock in the warehouse."
        },
        {
          "badge": "02 · TAKTIS Hub",
          "title": "Validate & Load Scan",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-qr-scanner",
          "desc": "TAKTIS matches loaded goods against shipping documents and vessel schedules.",
          "detail": "Reduces document discrepancies during customs or buyer inspections."
        },
        {
          "badge": "03 · Synced Output",
          "title": "Consistent Docs & Tracking",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Buyers receive shipment updates and consistent export paperwork.",
          "detail": "Operations teams no longer copy-paste data across multiple spreadsheets."
        }
      ]
    },
    "event-komunitas": {
      "subtitle": "Participant registration, WhatsApp ticket confirmation, and fast on-site check-in without queues.",
      "steps": [
        {
          "badge": "01 · Registration",
          "title": "Schedule & Ticket Quota",
          "prop": "prop-booking-cal",
          "secondaryProp": "prop-wa-bubble",
          "desc": "Attendees pick a session and register; seat quotas update automatically.",
          "detail": "Supports individual and group community sign-ups with instant confirmation."
        },
        {
          "badge": "02 · TAKTIS Hub",
          "title": "Send QR Tickets & Reminders",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-qr-scanner",
          "desc": "TAKTIS sends e-tickets and D-1 reminders to attendees via WhatsApp automatically.",
          "detail": "Organizers never have to message participants one by one before event day."
        },
        {
          "badge": "03 · Synced Output",
          "title": "Fast Check-In & Attendance Recap",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Scanning at the registration desk logs attendance and triggers participant certificates.",
          "detail": "Attendance data is accurate the moment the event begins."
        }
      ]
    },
    "sekolah-pelatihan": {
      "subtitle": "Attendance, assignment scores, and student progress reports connected automatically.",
      "steps": [
        {
          "badge": "01 · Class & Tasks",
          "title": "Grades & Attendance Input",
          "prop": "prop-grade-sheet",
          "secondaryProp": "prop-booking-cal",
          "desc": "Instructors log attendance or class scores from a single concise view.",
          "detail": "Eliminates copying grades from multiple files into report cards."
        },
        {
          "badge": "02 · TAKTIS Hub",
          "title": "Build Profiles & Progress",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-patient-card",
          "desc": "TAKTIS combines attendance history, scores, and instructor notes per student.",
          "detail": "Every student has an up-to-date progress card at all times."
        },
        {
          "badge": "03 · Synced Output",
          "title": "Reports Ready to Send",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Progress summaries are ready to share with parents or training coordinators.",
          "detail": "Academic admin wraps up far faster every week or semester."
        }
      ]
    },
    "riset": {
      "subtitle": "Field observation data turns directly into clean charts and structured archives.",
      "steps": [
        {
          "badge": "01 · Field Notes",
          "title": "Data Input & Initial Charts",
          "prop": "prop-lab-chart",
          "secondaryProp": "prop-qr-scanner",
          "desc": "Sample data, surveys, or lab measurements enter in a uniform format.",
          "detail": "Cuts transcription errors when moving paper field notes onto a computer."
        },
        {
          "badge": "02 · TAKTIS Hub",
          "title": "Clean & Categorize",
          "prop": "taktis-hub-emblem",
          "secondaryProp": "prop-grade-sheet",
          "desc": "TAKTIS validates entry completeness and groups variables automatically.",
          "detail": "Incomplete records are flagged immediately for quick follow-up."
        },
        {
          "badge": "03 · Synced Output",
          "title": "Analysis-Ready Datasets",
          "prop": "prop-taktis-logo",
          "secondaryProp": "check-sync-seal",
          "desc": "Researchers immediately receive structured tables and up-to-date trend summaries.",
          "detail": "Data preparation time drops sharply so teams can focus on analysis."
        }
      ]
    }
  }
};
