# Shoeraluze

Website produk **Shoeraluze** — tisu pembersih sepatu praktis: usap, bersih, lanjut jalan.

Repositori ini berisi etalase produk sekaligus sistem pemesanan: halaman publik yang dioptimalkan untuk SEO, keranjang + checkout WhatsApp, pembayaran online Midtrans, ongkir Biteship, dan dashboard admin.

## Stack

| Bagian | Pilihan |
| --- | --- |
| Framework | Next.js 16.5 (App Router), TypeScript |
| Styling | Tailwind CSS v4 (via `@tailwindcss/turbopack`) |
| Database | Neon Postgres dengan `postgres` (SQL mentah, tanpa ORM) |
| Auth admin | `bcryptjs` + JWT `jose` lewat cookie `httpOnly` |
| Payment | Midtrans Snap (fetch + verifikasi signature SHA512) |
| Ongkir | Biteship (fetch, dengan fallback "ambil langsung") |
| Deploy | Hostinger, Node.js 22.x |

> `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` di `next.config.ts` **wajib dipertahankan**. Tanpa itu, build di Hostinger gagal karena loader Tailwind mencoba koneksi loopback TCP yang diblokir.

## Fitur utama

- **SEO:** metadata unik per halaman, canonical, Open Graph/Twitter, JSON-LD (`Organization`, `WebSite`, `Product`+`Offer`, `BreadcrumbList`, `FAQPage`, `HowTo`, `Article`), `sitemap.xml`, `robots.txt`, 404 kustom.
- **Order Fase 1:** keranjang tersimpan di `localStorage`, ubah jumlah/hapus item, form checkout tervalidasi, tombol "Pesan via WhatsApp" dengan pesan ringkasan + kode pesanan.
- **Order Fase 2:** order tersimpan di database, Midtrans Snap, webhook idempotent, halaman cek status (`/pesanan/[kode]` + nomor WA), pembatalan otomatis 24 jam, ongkir Biteship.
- **Admin:** login email/password, dashboard pesanan (filter status/tanggal, ubah status, input resi), CRUD produk, ekspor CSV, ringkasan penjualan.
- **Konten:** katalog + detail produk, tentang, cara pakai, FAQ, 5 artikel tips dengan internal link ke produk, kebijakan privasi.
- **Analitik:** event `view_item`, `add_to_cart`, `begin_checkout`, `purchase` (GA4/Plausible bila dikonfigurasi).

## Struktur penting

| Path | Isi |
| --- | --- |
| `app/data/products.ts` | Data varian produk (nama, slug, harga, deskripsi, gambar) |
| `app/data/content.ts`, `app/data/tips.ts` | Copy halaman & artikel tips |
| `app/data/links.ts` | Link Shopee & WhatsApp terpusat |
| `lib/seo.ts` | Helper metadata, canonical, OG |
| `lib/cart.ts`, `lib/wa-message.ts` | Logika keranjang & pesan WhatsApp |
| `lib/orders-repo.ts`, `lib/midtrans.ts`, `lib/shipping.ts` | Backend order, pembayaran, ongkir |
| `lib/auth.ts`, `proxy.ts` | Auth admin & proteksi `/admin`, `/api/admin` |
| `db/migrations/001_init.sql` | Skema products, orders, order_items, admins |
| `docs/superpowers/specs/`, `docs/superpowers/plans/` | Design doc & rencana implementasi v2 |

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # isi nilai yang diperlukan
npm run dev                  # http://localhost:3000
```

Tanpa variabel lingkungan, web tetap tampil: produk dibaca dari file, checkout WhatsApp tetap jalan, pembayaran/ongkir/admin menampilkan pesan "belum dikonfigurasi".

## Variabel lingkungan

Lihat `.env.example`. Ringkasnya:

| Variabel | Fungsi |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domain untuk canonical, sitemap, Open Graph |
| `DATABASE_URL` | Koneksi Neon Postgres |
| `MIDTRANS_SERVER_KEY`, `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY` | Snap & webhook |
| `BITESHIP_API_KEY`, `BITESHIP_ORIGIN_ID` | Ongkir otomatis |
| `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Login admin |
| `CRON_SECRET` | Proteksi endpoint pembatalan order |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Analitik (opsional) |

Jangan commit file `.env` atau kunci apa pun.

## Database

```bash
npm run db:migrate      # buat tabel
npm run db:seed         # isi produk dari app/data/products.ts
npm run db:seed-admin   # buat admin dari ADMIN_EMAIL/ADMIN_PASSWORD
```

Endpoint cron pembatalan otomatis: `GET /api/cron/cancel-expired` dengan header `Authorization: Bearer <CRON_SECRET>`.

## Rute

`/`, `/produk`, `/produk/[slug]`, `/tentang`, `/cara-pakai`, `/tips`, `/tips/[slug]`, `/faq`, `/keranjang`, `/checkout`, `/pesanan/[kode]`, `/admin`, `/admin/login`, `/kebijakan-privasi`, `/api/*`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`.

## Verifikasi

```bash
npm run build
npm run lint
```

`playwright-core` terpasang sebagai dev dependency untuk QA visual memakai Chrome lokal (`/usr/bin/google-chrome`), tanpa mengunduh browser.

## Hal yang masih manual

- Verifikasi akun Midtrans (butuh NIB) dan pengisian kunci produksi.
- Registrasi Google Search Console + Google Business Profile.
- Memastikan nomor WhatsApp dan link Shopee di `app/data/links.ts` sudah benar sebelum rilis.
- Mengisi konten final yang masih placeholder (cerita tim, testimoni, kemasan).

Detail produk dan keputusan desain ada di `PRD-v2.md`, `docs/superpowers/specs/`, dan `docs/superpowers/plans/`.
