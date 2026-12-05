# TAKTIS website

Halaman Bahasa Indonesia untuk TAKTIS, mitra IT dan otomasi untuk UMKM dan solopreneur. React + Vite + TypeScript, di-render menjadi HTML statis saat build, dihosting di Cloudflare Pages.

## Menjalankan

```powershell
npm install
npm run dev        # http://localhost:5173
npm test           # unit test dan tes skrip
npm run build      # build + sitemap/robots + pemeriksaan hasil build
```

## Mengubah isi

- **Teks, harga, FAQ, studi kasus, Tentang kami:** `src/content.ts` (Indonesia) dan `src/content.en.ts` (Inggris). Ubah keduanya agar sama.
- **Nomor WhatsApp, URL situs, tautan jadwal Google Calendar dan Google Form:** `src/site.config.ts`. `bookingUrl` dan `formUrl` bernilai `null` sampai diisi; tombolnya baru muncul setelah URL `https://` diisi. Nama dan foto di Tentang kami diisi lewat `about.name` dan `about.photo` di kedua file konten.
- **Analitik (opsional):** set `VITE_GA_ID` (ID GA4) saat build. Analitik hanya jalan setelah pengunjung menekan Setuju.

## Deploy ke Cloudflare Pages

```powershell
npx wrangler login
npx wrangler pages project create taktis --production-branch main
npm run build
npx wrangler pages deploy dist --project-name taktis --branch feat-react-site
```

Tidak ada rahasia atau database di versi ini.

## Pemeriksaan kerahasiaan

`npm run check:confidential` memindai folder yang dipublikasikan. Istilah tambahan yang tidak boleh muncul ditaruh di `.confidential-terms` (satu per baris, tidak di-commit).
