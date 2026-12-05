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
- **Halaman:** situs terdiri dari enam halaman terpisah (Beranda, Layanan, Paket, Studi Kasus, Tentang, Kontak), tiap halaman jadi file HTML sendiri saat build. Daftarnya ada di `src/lib/pages.ts` (urutan sama dengan `ui.nav`) dan susunan isinya di `src/pages/Pages.tsx`. Menambah halaman: tambah di `pages.ts`, `src/routes.tsx`, `Pages.tsx`, label di `ui.nav` dan `seo.pages` kedua file konten; sitemap dan pemeriksaan build mengikuti otomatis.
- **Analitik (opsional):** set `VITE_GA_ID` (ID GA4) saat build. Analitik hanya jalan setelah pengunjung menekan Setuju.

## Deploy ke Cloudflare Pages

```powershell
npx wrangler login
npx wrangler pages project create taktis --production-branch main
npm run build
npx wrangler pages deploy dist --project-name taktis --branch feat-react-site
```

## Formulir pertanyaan

Formulir "Punya pertanyaan?" (nama, email, telepon, pertanyaan; semua wajib) mengirim ke `functions/api/contact.ts`, yang menyimpan pesan di database Cloudflare D1 `taktis-contacts` (tabel `messages`, skema di `migrations/0001_messages.sql`). Spam dijaga oleh kolom jebakan tersembunyi dan Cloudflare Turnstile.

Membaca pesan masuk:

- Dasbor Cloudflare: Storage & databases, D1, `taktis-contacts`, tab Tables.
- Atau di terminal:

```powershell
npx wrangler d1 execute taktis-contacts --remote --command "SELECT id, created_at, name, email, phone, message FROM messages ORDER BY id DESC LIMIT 20"
```

Tidak ada pemberitahuan otomatis saat pesan masuk, jadi periksa secara berkala. Kunci rahasia Turnstile (`TURNSTILE_SECRET`) disimpan di pengaturan proyek Pages, bukan di repo; kunci situs yang publik ada di `src/site.config.ts`.

## Pemeriksaan kerahasiaan

`npm run check:confidential` memindai folder yang dipublikasikan. Istilah tambahan yang tidak boleh muncul ditaruh di `.confidential-terms` (satu per baris, tidak di-commit).
