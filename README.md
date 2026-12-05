# TAKTIS website

Halaman Bahasa Indonesia dan Inggris untuk TAKTIS, mitra IT dan otomasi untuk UMKM dan solopreneur. React + Vite + TypeScript, di-render menjadi HTML statis saat build, dihosting di Cloudflare Pages dengan visual editor `/admin` dan database Cloudflare D1.

## Menjalankan

```powershell
npm install
npm run dev        # http://localhost:5173
npm test           # unit test dan tes skrip
npm run build      # build + sitemap/robots + pemeriksaan hasil build
```

## Visual Editor (`/admin`) & CRM Leads

- **Visual Editor (`/admin`):** Studio drag-and-drop berbasis `@measured/puck` untuk menyusun ulang blok halaman dan mengubah teks (`ID`/`EN`) secara langsung tanpa rebuild. Layout tersimpan di tabel `pages` Cloudflare D1 (`migrations/0002_pages.sql`) melalui `functions/api/pages.ts`.
- **CRM Leads (`/admin` → tab CRM Leads):** Menampilkan pesan masuk dari tabel `messages` Cloudflare D1 melalui `functions/api/leads.ts`.
- **Panduan setup lengkap:** Lihat [`docs/CLOUDFLARE-SETUP.md`](docs/CLOUDFLARE-SETUP.md) untuk langkah menghubungkan Cloudflare Pages (`NODE_VERSION=22`), migrasi D1, Turnstile, dan Cloudflare Zero Trust Access.

## Mengubah isi secara langsung di kode

- **Teks, harga, FAQ, studi kasus, Tentang kami:** `src/content.ts` (Indonesia) dan `src/content.en.ts` (Inggris). Ubah keduanya agar sama.
- **Nomor WhatsApp, URL situs, tautan jadwal Google Calendar dan Google Form:** `src/site.config.ts`. `bookingUrl` dan `formUrl` bernilai `null` sampai diisi; tombolnya baru muncul setelah URL `https://` diisi. Nama dan foto di Tentang kami diisi lewat `about.name` dan `about.photo` di kedua file konten.
- **Halaman:** situs terdiri dari enam halaman publik terpisah (Beranda, Layanan, Paket, Studi Kasus, Tentang, Kontak), tiap halaman jadi file HTML sendiri saat build. Daftarnya ada di `src/lib/pages.ts` (urutan sama dengan `ui.nav`) dan susunan isinya di `src/pages/Pages.tsx`.
- **Analitik (opsional):** set `VITE_GA_ID` (ID GA4) saat build. Analitik hanya jalan setelah pengunjung menekan Setuju.

## Deploy ke Cloudflare Pages

```powershell
npx wrangler login
npx wrangler d1 execute taktis-contacts --remote --file=migrations/0001_messages.sql
npx wrangler d1 execute taktis-contacts --remote --file=migrations/0002_pages.sql
npm run build
npx wrangler pages deploy dist --project-name taktis --branch main
```

## Formulir pertanyaan

Formulir "Punya pertanyaan?" (nama, email, telepon, pertanyaan; semua wajib) mengirim ke `functions/api/contact.ts`, yang menyimpan pesan di database Cloudflare D1 `taktis-contacts` (tabel `messages`, skema di `migrations/0001_messages.sql`). Spam dijaga oleh kolom jebakan tersembunyi dan Cloudflare Turnstile.

Kunci rahasia Turnstile (`TURNSTILE_SECRET`) disimpan di pengaturan proyek Pages, bukan di repo; kunci situs yang publik ada di `src/site.config.ts`.

## Pemeriksaan kerahasiaan

`npm run check:confidential` memindai folder yang dipublikasikan. Istilah tambahan yang tidak boleh muncul ditaruh di `.confidential-terms` (satu per baris, tidak di-commit).
