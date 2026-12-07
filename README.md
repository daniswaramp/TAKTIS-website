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
- **Halaman:** situs terdiri dari tujuh halaman utama (Beranda, Layanan, Solusi, Paket, Studi Kasus, Tentang, Kontak) ditambah satu halaman per bidang di `/solusi/<id>`, tiap halaman jadi file HTML sendiri saat build. Daftarnya ada di `src/lib/pages.ts` (urutan sama dengan `ui.nav`) dan susunan isinya di `src/pages/Pages.tsx`. Menambah halaman: tambah di `pages.ts`, `src/routes.tsx`, `Pages.tsx`, label di `ui.nav` dan `seo.pages` kedua file konten; sitemap dan pemeriksaan build mengikuti otomatis.
- **Analitik (opsional):** set `VITE_GA_ID` (ID GA4) saat build. Analitik hanya jalan setelah pengunjung menekan Setuju.

## Deploy otomatis (GitHub Actions)

Setiap perubahan yang masuk ke `main` otomatis di-build dan di-deploy ke proyek Pages `taktis` lewat `.github/workflows/deploy.yml` (menjalankan tes, typecheck, build, dan pemeriksaan kerahasiaan dulu). Syaratnya satu secret di repo GitHub: Settings, Secrets and variables, Actions, tambah `CLOUDFLARE_API_TOKEN` (token Cloudflare dengan izin "Cloudflare Pages: Edit"). Bisa juga dijalankan manual dari tab Actions dengan "Run workflow". File `.confidential-terms` tidak ada di GitHub, jadi pemeriksaan di sana hanya memakai daftar bawaan.

## Deploy ke Cloudflare Pages

```powershell
npx wrangler login
npx wrangler pages project create taktis --production-branch main
npm run build
npx wrangler pages deploy dist --project-name taktis --branch feat-react-site
```

## Menambah bidang (sektor)

Halaman `/solusi/<id>` dibuat dari daftar `sectors` di `src/content.ts` dan `src/content.en.ts`. Untuk menambah satu bidang: tambahkan id di `src/lib/sectorIds.ts`, satu baris di `sectorPages` pada `src/lib/pages.ts`, dan satu entri `sectors` di kedua file isi. Judul SEO 30-65 karakter, deskripsi 120-165 karakter. Contoh skenario harus diberi label contoh dan tidak boleh memakai nama klien nyata. Jalankan `npm test` dan `npm run build`.

## Formulir pertanyaan

Formulir "Punya pertanyaan?" (nama, email, telepon, pertanyaan wajib; bidang usaha boleh dikosongkan) mengirim ke `functions/api/contact.ts`, yang menyimpan pesan di database Cloudflare D1 `taktis-contacts` (tabel `messages`, skema di `migrations/0001_messages.sql`; kolom `sector` ditambah oleh `migrations/0002_messages_sector.sql`, jalankan migrasi ini di D1 sebelum deploy). Spam dijaga oleh kolom jebakan tersembunyi dan Cloudflare Turnstile.

Membaca pesan masuk:

- Dasbor Cloudflare: Storage & databases, D1, `taktis-contacts`, tab Tables.
- Atau di terminal:

```powershell
npx wrangler d1 execute taktis-contacts --remote --command "SELECT id, created_at, name, email, phone, sector, message FROM messages ORDER BY id DESC LIMIT 20"
```

Tidak ada pemberitahuan otomatis saat pesan masuk, jadi periksa secara berkala. Kunci rahasia Turnstile (`TURNSTILE_SECRET`) disimpan di pengaturan proyek Pages, bukan di repo; kunci situs yang publik ada di `src/site.config.ts`.

## Pemeriksaan kerahasiaan

`npm run check:confidential` memindai folder yang dipublikasikan. Istilah tambahan yang tidak boleh muncul ditaruh di `.confidential-terms` (satu per baris, tidak di-commit).
