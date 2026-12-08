# Design: Shoeraluze Web v2 — SEO + Order Langsung (Neon + auth sendiri)

- Tanggal: 2026-12-08
- Status: Menunggu approval
- Spec: `PRD-v2.md`

## Intent & why

Website Shoeraluze saat ini single-page dan belum bisa ditemukan lewat Google maupun menerima pesanan terstruktur. Tujuan v2: halaman publik yang SEO-friendly, keranjang + checkout, pembayaran online, ongkir otomatis, dan dashboard admin — dengan backend Neon Postgres dan autentikasi admin buatan sendiri.

## Goals

- SEO-01…SEO-10: metadata unik per halaman, canonical, OG/Twitter, JSON-LD, sitemap/robots, SSR/SSG, gambar optimal, `lang="id"`.
- ORD-01…ORD-09: keranjang `localStorage`, form checkout tervalidasi, tombol WhatsApp dengan pesan ringkasan.
- ORD-10…ORD-17: Midtrans Snap + webhook, ongkir Biteship, status pesanan, pembatalan 24 jam, notifikasi admin, voucher.
- ADM-01…ADM-06: login admin, filter pesanan, ubah status + resi, CRUD produk, ekspor CSV, ringkasan penjualan.
- Multi-halaman sesuai PRD §5.

## Non-goals

- App native, membership/poin, multi-penjual, integrasi otomatis Shopee/Tokopedia.
- Fase 2 tidak menggantikan tombol WhatsApp — keduanya hidup berdampingan.

## Constraints

- Stack saat ini: Next.js 16.5 App Router + TypeScript + Tailwind v4, sudah di Hostinger (Node 22.x). Config `turbopackPluginRuntimeStrategy: "workerThreads"` wajib dipertahankan agar build Hostinger sukses.
- Hostinger bukan Vercel: tidak bergantung pada edge runtime atau fungsi vendor-spesifik; pakai Node runtime.
- AGENTS.md: perubahan terarah, tidak menambah dependency besar tanpa alasan; data produk dipisah dari tampilan; copy Bahasa Indonesia; placeholder jelas untuk data yang belum ada.
- Kunci eksternal (Neon, Midtrans, Biteship, JWT secret) belum tersedia → lewat env var, dengan state "belum dikonfigurasi" yang jelas dan build tetap hijau.
- NIB/verifikasi Midtrans, area pengiriman, harga reseller masih terbuka (PRD §14).

## Approaches

1. **Supabase + Midtrans + Biteship** — auth paling sedikit kode; ditolak user.
2. **Neon Postgres + auth sendiri** (dipilih user) — netral vendor, kontrol penuh atas hash & sesi; biaya: lebih banyak kode keamanan yang harus diuji.
3. Postgres lokal di Hostinger — risiko dukungan hosting tertinggi; ditolak.

## Decisions

- **DB**: Neon Postgres, akses via `postgres` (postgres.js) + raw SQL migration di `db/migrations/` (tanpa ORM).
- **Auth admin**: tabel `admins` (bcrypt hash via `bcryptjs`), login menghasilkan JWT signed via `jose`, disimpan cookie `httpOnly; secure; sameSite=lax`. `middleware.ts` melindungi `/admin` dan endpoint admin. Seed admin via script env `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- **Payment**: Midtrans Snap lewat fetch langsung ke API (tanpa SDK), server key hanya di server; webhook verifikasi SHA512 + idempotent update status.
- **Ongkir**: Biteship via fetch; kalau `BITESHIP_API_KEY` kosong, checkout menampilkan opsi "ambil langsung" dan pesan jelas, tidak gagal build.
- **Kode pesanan**: `SHR-YYYYMMDD-XXXX` dibuat server-side saat order dibuat (client tetap menampilkan kode di alur WA).
- **Status**: `menunggu_bayar`, `dibayar`, `diproses`, `dikirim`, `selesai`, `batal`; halaman `/pesanan/[kode]` diverifikasi dengan kode + nomor WA.
- **Halaman**: `/`, `/produk`, `/produk/[slug]`, `/tentang`, `/cara-pakai`, `/tips`, `/tips/[slug]`, `/faq`, `/keranjang`, `/checkout`, `/pesanan/[kode]`, `/admin`, plus `sitemap.ts`, `robots.ts`, `not-found.tsx`.
- **Data produk**: DB adalah sumber kebenaran setelah seed; `data/products.ts` dipakai sebagai seed awal dan fallback saat `DATABASE_URL` belum diset, supaya halaman publik tetap render di build.hosting tanpa DB.

## What's left to the builder

- Implementasi per task di plan (SEO → keranjang → order API → payment/ongkir → admin → konten tips).
- Validasi: `npm run build`, `npm run lint`, screenshot mobile/desktop via playwright-core, uji webhook dengan payload sandbox.
- Penyediaan kunci & akun oleh user sebelum fitur bisa diuji live.

## Approval

Menunggu approval desain.
