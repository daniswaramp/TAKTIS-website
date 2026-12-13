export type ModuleCode = '01' | '02' | '03' | '04' | '05' | '06' | '07';

export const MODULE_CODES: readonly ModuleCode[] = ['01', '02', '03', '04', '05', '06', '07'];

export interface StockSkuItem {
  id: string;
  sku: string;
  supplier: string;
  name: string;
  qty: number;
  min: number;
}

export interface ProductionBatch {
  id: string;
  code: string;
  name: string;
  stage: number;
}

export interface ApiEndpointItem {
  id: string;
  name: string;
  status: 'sync' | 'miss';
  latency: number;
  lastSync: string;
}

export interface SalesOrderItem {
  id: string;
  code: string;
  channel: 'Shopee' | 'WhatsApp' | 'Web';
  customer: string;
  items: number;
  status: 'queue' | 'process' | 'done';
}

export interface ContentDayItem {
  id: string;
  active: boolean;
}

export interface ContentChannelItem {
  id: string;
  name: string;
  time: string;
  active: boolean;
}

export interface CrmContactItem {
  id: string;
  name: string;
  tag: string;
  due: string;
  done: boolean;
}

export interface BotPromptItem {
  id: string;
  label: string;
  question: string;
  answer: string;
  intent: string;
  latency: string;
}

export interface ModuleBase {
  code: ModuleCode;
  title: string;
  subtitle: string;
  icon: string;
  features: string[];
}

export const MODULE_DEMOS_ID = {
  "01": {
    "code": "01",
    "title": "Gudang & Stok",
    "subtitle": "Monitoring SKU, deteksi prefix supplier, dan rasio stok sehat real-time.",
    "icon": "package",
    "features": [
      "Auto-deteksi supplier dari prefix SKU (MTA, KRN, SBY)",
      "Peringatan ambang minimum stok per karton/unit",
      "Kalkulasi rasio kesehatan gudang secara langsung"
    ],
    "state": {
      "filterSupplier": "ALL",
      "items": [
        {
          "id": "sku-1",
          "sku": "MTA-014",
          "supplier": "MTA",
          "name": "Karton Box 40x30",
          "qty": 84,
          "min": 30
        },
        {
          "id": "sku-2",
          "sku": "KRN-082",
          "supplier": "KRN",
          "name": "Lakban Bening 48mm",
          "qty": 18,
          "min": 25
        },
        {
          "id": "sku-3",
          "sku": "SBY-109",
          "supplier": "SBY",
          "name": "Bubble Wrap 50m",
          "qty": 96,
          "min": 20
        },
        {
          "id": "sku-4",
          "sku": "MTA-205",
          "supplier": "MTA",
          "name": "Label Thermal 100x150",
          "qty": 50,
          "min": 20
        }
      ]
    }
  },
  "02": {
    "code": "02",
    "title": "Produksi & Perakitan",
    "subtitle": "Pelacakan tahap kerja batch produksi dari bahan hingga siap kirim.",
    "icon": "factory",
    "features": [
      "4 tahap terstruktur: Potong, Rakit, QC, Packing",
      "Pembaruan progres batch satu klik tanpa reload",
      "Validasi kesiapan pengiriman per nomor batch"
    ],
    "state": {
      "stages": [
        "Potong",
        "Rakit",
        "QC",
        "Packing"
      ],
      "batches": [
        {
          "id": "b-1",
          "code": "PRD-881",
          "name": "Unit Display A2",
          "stage": 2
        },
        {
          "id": "b-2",
          "code": "PRD-882",
          "name": "Modul Rak Besi",
          "stage": 3
        },
        {
          "id": "b-3",
          "code": "PRD-883",
          "name": "Panel Akrilik Custom",
          "stage": 1
        }
      ]
    }
  },
  "03": {
    "code": "03",
    "title": "Integrasi Web & API",
    "subtitle": "Simulasi sinkronisasi webhook, marketplace, dan endpoint toko web.",
    "icon": "plugs-connected",
    "features": [
      "Sinkronisasi stok & pesanan multi-kanal via REST/Webhook",
      "Deteksi endpoint tertunda untuk retry otomatis",
      "Log latensi per konektor dalam milidetik"
    ],
    "state": {
      "endpoints": [
        {
          "id": "ep-1",
          "name": "Website Toko (Webhook)",
          "status": "sync",
          "latency": 94,
          "lastSync": "13:18"
        },
        {
          "id": "ep-2",
          "name": "Shopee OpenAPI v2",
          "status": "sync",
          "latency": 138,
          "lastSync": "13:15"
        },
        {
          "id": "ep-3",
          "name": "Tokopedia Inventory",
          "status": "miss",
          "latency": 410,
          "lastSync": "11:40"
        }
      ]
    }
  },
  "04": {
    "code": "04",
    "title": "Penjualan & Pesanan",
    "subtitle": "Antrean pesanan lintas kanal dengan pembaruan status pemrosesan cepat.",
    "icon": "shopping-cart",
    "features": [
      "Filter instan berdasarkan kanal WhatsApp, Shopee, dan Web",
      "Siklus status cepat: Antre → Proses → Selesai",
      "Ringkasan antrean real-time tanpa berpindah halaman"
    ],
    "state": {
      "filterChannel": "ALL",
      "orders": [
        {
          "id": "ord-1",
          "code": "ORD-4091",
          "channel": "Shopee",
          "customer": "Toko Sinar Jaya",
          "items": 12,
          "status": "queue"
        },
        {
          "id": "ord-2",
          "code": "ORD-4092",
          "channel": "WhatsApp",
          "customer": "CV Maju Bersama",
          "items": 5,
          "status": "process"
        },
        {
          "id": "ord-3",
          "code": "ORD-4093",
          "channel": "Web",
          "customer": "Budi Santoso",
          "items": 3,
          "status": "done"
        }
      ]
    }
  },
  "05": {
    "code": "05",
    "title": "Otomatisasi Konten",
    "subtitle": "Penjadwalan distribusi konten mingguan dan kontrol kanal otomatis.",
    "icon": "calendar-check",
    "features": [
      "Toggle hari tayang mingguan (Senin–Minggu)",
      "Kontrol aktif/jeda per kanal distribusi konten",
      "Kalkulasi otomatis volume unggahan mingguan"
    ],
    "state": {
      "days": [
        {
          "id": "Sen",
          "active": true
        },
        {
          "id": "Sel",
          "active": false
        },
        {
          "id": "Rab",
          "active": true
        },
        {
          "id": "Kam",
          "active": false
        },
        {
          "id": "Jum",
          "active": true
        },
        {
          "id": "Sab",
          "active": true
        },
        {
          "id": "Min",
          "active": false
        }
      ],
      "channels": [
        {
          "id": "ch-1",
          "name": "Instagram Reels",
          "time": "10:00 WIB",
          "active": true
        },
        {
          "id": "ch-2",
          "name": "TikTok Shop Feed",
          "time": "15:30 WIB",
          "active": true
        },
        {
          "id": "ch-3",
          "name": "Email Newsletter",
          "time": "08:00 WIB",
          "active": false
        }
      ]
    }
  },
  "06": {
    "code": "06",
    "title": "CRM & Database",
    "subtitle": "Pelacakan tindak lanjut pelanggan B2B/B2C dan status retensi.",
    "icon": "users-three",
    "features": [
      "Daftar prioritas follow-up dengan penanda segmen",
      "Centang status selesai instan menggunakan indikator warna",
      "Pantauan rasio penyelesaian kontak harian"
    ],
    "state": {
      "contacts": [
        {
          "id": "c-1",
          "name": "PT Nusantara Logistik",
          "tag": "Enterprise",
          "due": "Hari ini",
          "done": false
        },
        {
          "id": "c-2",
          "name": "Rina Kusuma",
          "tag": "Repeat Buyer",
          "due": "16:00 WIB",
          "done": false
        },
        {
          "id": "c-3",
          "name": "Kopi Kenangan Mitra",
          "tag": "Wholesale",
          "due": "Selesai",
          "done": true
        }
      ]
    }
  },
  "07": {
    "code": "07",
    "title": "Chatbot AI & Layanan",
    "subtitle": "Pratinjau respons cepat asisten AI untuk pertanyaan pelanggan umum.",
    "icon": "robot",
    "features": [
      "3 skenario prompt siap uji (Stok, Resi, Jadwal)",
      "Integrasi langsung dengan data gudang & pesanan",
      "Respons natural berbahasa Indonesia dalam < 1 detik"
    ],
    "state": {
      "activePromptId": "p-1",
      "prompts": [
        {
          "id": "p-1",
          "label": "Cek Stok Karton",
          "question": "Halo, Karton Box 40x30 (MTA-014) masih ready berapa pcs?",
          "answer": "Halo! Stok Karton Box 40x30 (MTA-014) saat ini tersedia 84 pcs di gudang utama dan siap dikirim hari ini.",
          "intent": "inventory.check",
          "latency": "0.4s"
        },
        {
          "id": "p-2",
          "label": "Lacak Resi Order",
          "question": "Pesanan ORD-4091 atas nama Toko Sinar Jaya sudah sampai mana?",
          "answer": "Pesanan ORD-4091 (12 item via Shopee) sedang dalam antrean packing dan dijadwalkan pickup kurir pukul 16:00 WIB.",
          "intent": "order.track",
          "latency": "0.5s"
        },
        {
          "id": "p-3",
          "label": "Jadwal Pengiriman",
          "question": "Batas order jam berapa supaya ikut pengiriman hari yang sama?",
          "answer": "Pesanan yang terkonfirmasi sebelum pukul 15:00 WIB (Senin–Sabtu) akan diproses dan dikirim di hari yang sama.",
          "intent": "faq.shipping",
          "latency": "0.3s"
        }
      ]
    }
  }
} as const;

export const MODULE_DEMOS_EN = {
  "01": {
    "title": "Warehouse & Inventory",
    "subtitle": "SKU monitoring, supplier prefix detection, and real-time healthy stock ratio.",
    "features": [
      "Auto-detect supplier from SKU prefix (MTA, KRN, SBY)",
      "Minimum stock threshold alerts per carton/unit",
      "Live warehouse health ratio calculation"
    ],
    "itemNames": {
      "sku-1": "Carton Box 40x30",
      "sku-2": "Clear Tape 48mm",
      "sku-3": "Bubble Wrap 50m",
      "sku-4": "Thermal Label 100x150"
    }
  },
  "02": {
    "title": "Production & Assembly",
    "subtitle": "Track production batch stages from raw materials to ready-to-ship.",
    "features": [
      "4 structured stages: Cut, Assemble, QC, Pack",
      "One-click batch progress updates without reloading",
      "Shipment readiness validation per batch number"
    ],
    "stages": [
      "Cut",
      "Assemble",
      "QC",
      "Pack"
    ],
    "batchNames": {
      "b-1": "Display Unit A2",
      "b-2": "Steel Rack Module",
      "b-3": "Custom Acrylic Panel"
    }
  },
  "03": {
    "title": "Web & API Integration",
    "subtitle": "Simulate webhook, marketplace, and web-store endpoint synchronization.",
    "features": [
      "Multi-channel stock & order sync via REST/Webhook",
      "Delayed endpoint detection for automatic retries",
      "Per-connector latency logging in milliseconds"
    ],
    "epNames": {
      "ep-1": "Web Store (Webhook)",
      "ep-2": "Shopee OpenAPI v2",
      "ep-3": "Tokopedia Inventory"
    }
  },
  "04": {
    "title": "Sales & Orders",
    "subtitle": "Cross-channel order queue with fast processing status updates.",
    "features": [
      "Instant filtering by WhatsApp, Shopee, and Web channels",
      "Quick status cycle: Queued -> Processing -> Done",
      "Real-time queue summary without switching pages"
    ]
  },
  "05": {
    "title": "Content Automation",
    "subtitle": "Weekly content distribution scheduling and automated channel controls.",
    "features": [
      "Weekly publishing day toggles (Mon–Sun)",
      "Active/paused controls per distribution channel",
      "Automatic weekly post volume calculation"
    ],
    "dayLabels": {
      "Sen": "Mon",
      "Sel": "Tue",
      "Rab": "Wed",
      "Kam": "Thu",
      "Jum": "Fri",
      "Sab": "Sat",
      "Min": "Sun"
    }
  },
  "06": {
    "title": "CRM & Database",
    "subtitle": "B2B/B2C customer follow-up tracking and retention status.",
    "features": [
      "Priority follow-up list with segment tags",
      "Instant completion toggle with color status indicators",
      "Daily contact completion ratio tracking"
    ],
    "dueLabels": {
      "Hari ini": "Today",
      "16:00 WIB": "16:00 WIB",
      "Selesai": "Done"
    }
  },
  "07": {
    "title": "AI Chatbot & Service",
    "subtitle": "Quick preview of AI assistant responses for common customer questions.",
    "features": [
      "3 ready-to-test prompt scenarios (Stock, Tracking, Schedule)",
      "Direct integration with warehouse & order data",
      "Natural responses in under 1 second"
    ],
    "prompts": {
      "p-1": {
        "label": "Check Carton Stock",
        "question": "Hi, how many Carton Box 40x30 (MTA-014) are currently in stock?",
        "answer": "Hi! Carton Box 40x30 (MTA-014) currently has 84 pcs available in the main warehouse and is ready to ship today."
      },
      "p-2": {
        "label": "Track Order",
        "question": "Where is order ORD-4091 for Toko Sinar Jaya right now?",
        "answer": "Order ORD-4091 (12 items via Shopee) is in the packing queue and scheduled for courier pickup at 16:00 WIB."
      },
      "p-3": {
        "label": "Shipping Cutoff",
        "question": "What is the order cutoff time for same-day shipping?",
        "answer": "Orders confirmed before 15:00 WIB (Mon–Sat) are processed and shipped on the same day."
      }
    }
  }
} as const;
