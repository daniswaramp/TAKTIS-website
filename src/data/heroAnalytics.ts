import type { Lang } from '../i18n';

export interface StockItem {
  name: string;
  qty: string;
  runway: string;
  pct: number;
  low: boolean;
  burn: string;
  note: string;
}

export interface GrowthPoint {
  label: string;
  orders: number;
  delta: string;
}

export interface HeroAnalyticsData {
  stock: StockItem[];
  orders: GrowthPoint[];
}

export const heroAnalyticsData: Record<Lang, HeroAnalyticsData> = {
  "id": {
    "stock": [
      {
        "name": "Kopi Arabika",
        "qty": "42 kg",
        "runway": "±14 hari",
        "pct": 68,
        "low": false,
        "burn": "Pemakaian ~3,0 kg/hari",
        "note": "Restock aman · Min. 10 kg"
      },
      {
        "name": "Susu Oat",
        "qty": "18 L",
        "runway": "±5 hari",
        "pct": 26,
        "low": true,
        "burn": "Pemakaian ~3,6 L/hari",
        "note": "Perlu PO dalam 48 jam"
      },
      {
        "name": "Gula Aren Cair",
        "qty": "24 L",
        "runway": "±12 hari",
        "pct": 58,
        "low": false,
        "burn": "Pemakaian ~2,0 L/hari",
        "note": "Supplier: Sumber Manis"
      }
    ],
    "orders": [
      {
        "label": "Jul",
        "orders": 940,
        "delta": "+8,2%"
      },
      {
        "label": "Agu",
        "orders": 1120,
        "delta": "+19,1%"
      },
      {
        "label": "Sep",
        "orders": 1285,
        "delta": "+14,7%"
      },
      {
        "label": "Okt",
        "orders": 1410,
        "delta": "+9,7%"
      },
      {
        "label": "Nov",
        "orders": 1556,
        "delta": "+10,4%"
      },
      {
        "label": "Des",
        "orders": 1842,
        "delta": "+18,4%"
      }
    ]
  },
  "en": {
    "stock": [
      {
        "name": "Arabica Coffee",
        "qty": "42 kg",
        "runway": "±14 days",
        "pct": 68,
        "low": false,
        "burn": "Usage ~3.0 kg/day",
        "note": "Healthy stock · Min. 10 kg"
      },
      {
        "name": "Oat Milk",
        "qty": "18 L",
        "runway": "±5 days",
        "pct": 26,
        "low": true,
        "burn": "Usage ~3.6 L/day",
        "note": "PO needed within 48h"
      },
      {
        "name": "Liquid Palm Sugar",
        "qty": "24 L",
        "runway": "±12 days",
        "pct": 58,
        "low": false,
        "burn": "Usage ~2.0 L/day",
        "note": "Supplier: Sumber Manis"
      }
    ],
    "orders": [
      {
        "label": "Jul",
        "orders": 940,
        "delta": "+8.2%"
      },
      {
        "label": "Aug",
        "orders": 1120,
        "delta": "+19.1%"
      },
      {
        "label": "Sep",
        "orders": 1285,
        "delta": "+14.7%"
      },
      {
        "label": "Oct",
        "orders": 1410,
        "delta": "+9.7%"
      },
      {
        "label": "Nov",
        "orders": 1556,
        "delta": "+10.4%"
      },
      {
        "label": "Dec",
        "orders": 1842,
        "delta": "+18.4%"
      }
    ]
  }
};
