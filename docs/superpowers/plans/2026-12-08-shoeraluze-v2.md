# Shoeraluze Web v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bangun multi-halaman SEO + keranjang/checkout WhatsApp + backend Neon (order, Midtrans, ongkir, admin) di atas Next.js 16 yang sudah ada.

**Architecture:** Halaman publik SSG/SSR dari `data/products.ts` + fallback DB; keranjang `localStorage` di client; order dibuat lewat route handler dan disimpan di Neon Postgres; webhook Midtrans memverifikasi SHA512 lalu mengubah status; admin memakai JWT cookie + middleware. Kunci eksternal lewat env var dengan mode "belum dikonfigurasi" yang jelas.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind v4, postgres.js, bcryptjs, jose, Biteship via fetch, Midtrans via fetch.

**Spec:** `PRD-v2.md`; design: `docs/superpowers/specs/2026-12-08-shoeraluze-v2-design.md`

## Global Constraints

- `turbopackPluginRuntimeStrategy: "workerThreads"` di `next.config.ts` wajib dipertahankan (Hostinger).
- Copy Bahasa Indonesia; placeholder jelas untuk data belum ada; tanpa klaim produk terverifikasi.
- Data produk tetap terpusat di `data/products.ts` sebagai seed/fallback; DB sumber kebenaran setelah seed.
- Mobile-first 360px; WCAG AA; link eksternal `target="_blank" rel="noopener noreferrer"`.
- Kunci (Neon, Midtrans, Biteship, JWT) hanya di env/server; tidak ada secret di repo.
- Build & lint harus hijau di setiap task.

## Review Focus

- Checkout tanpa kunci Midtrans/Biteship: tidak boleh crash; harus ada fallback jelas.
- Webhook dipanggil dua kali: update status harus idempotent dan signature terverifikasi.
- Keranjang `localStorage`: quantity 0/hapus item, refresh tidak hilang.
- Form WA: nomor Indonesia tervalidasi, pesan berisi kode + ringkasan + varian.
- Admin route tanpa JWT harus ditolak; authority tidak boleh lolos lewat client.

---

## Task 1: Fondasi multi-halaman + SEO

**Files:** `app/layout.tsx`, `app/(public)/...`, `app/sitemap.ts`, `app/robots.ts`, `app/not-found.tsx`, `app/kebijakan-privasi/**`, `lib/seo.ts`, `app/produk/**`, `app/tentang/**`, `app/cara-pakai/**`, `app/faq/**`

**Interfaces:**
- Produces: `pageMeta(page)` → title/description/OG/canonical; `StructuredData` components.

- [ ] **Step 1: Layout & SEO helper** — metadata default, canonical, OG/Twitter, `lang="id"`, viewport.
- [ ] **Step 2: Halaman publik** — `/produk`, `/produk/[slug]`, `/tentang`, `/cara-pakai`, `/faq` dengan satu H1 & heading berurutan.
- [ ] **Step 3: SEO turunan** — `sitemap.ts`, `robots.ts`, JSON-LD (`Organization`, `WebSite`, `Product`+`Offer`, `BreadcrumbList`, `FAQPage`), 404 kustom, halaman `Kebijakan Privasi`.
- [ ] **Step 4: Verify** — `npm run build` ✓, `npm run lint` ✓, skeleton halaman render.

## Task 2: Keranjang + checkout WhatsApp

**Files:** `app/keranjang/**`, `app/checkout/**`, `components/cart-provider.tsx`, `lib/cart.ts`, `lib/order-code.ts`, `lib/wa-message.ts`, `components/Navbar.tsx`

**Interfaces:**
- Produces: `useCart()` (items, add, setQty, remove, subtotal), `buildWaMessage(order)`.

- [ ] **Step 1: Cart provider localStorage** — persist, badge navbar, tombol tambah di katalog/detail.
- [ ] **Step 2: Halaman keranjang** — ubah jumlah, hapus, subtotal.
- [ ] **Step 3: Checkout form + validasi WA** — nama, WA, alamat, kecamatan/kota, catatan, kirim/ambil; pesan ringkasan + kode pesanan.
- [ ] **Step 4: Verify** — build ✓, lint ✓, alur add→cart→WA pesan terisi.

## Task 3: Database Neon + seed fallback

**Files:** `db/migrations/*.sql`, `db/seed.ts`, `lib/db.ts`, `lib/products-repo.ts`, `package.json`

**Interfaces:**
- Produces: `getProducts()`, `getProductBySlug(slug)` — DB bila `DATABASE_URL` ada, else file.

- [ ] **Step 1: Skema SQL** — products, orders, order_items, admins, index.
- [ ] **Step 2: Koneksi + repo + seed** — `postgres` client, fallback file, seed dari `data/products.ts`.
- [ ] **Step 3: Verify** — build ✓, lint ✓, halaman tetap render tanpa `DATABASE_URL`.

## Task 4: Order API + Midtrans + webhook + status

**Files:** `app/api/orders/**`, `app/api/webhooks/midtrans/**`, `app/api/cron/cancel-expired/**`, `app/pesanan/[kode]/**`, `lib/orders-repo.ts`, `lib/midtrans.ts`

**Interfaces:**
- Produces: `createOrder(input)`, `verifyMidtransSignature(payload)`, `getOrderByCode(code, wa)`.

- [ ] **Step 1: POST /api/orders** — validasi server, kode unik, subtotal,Snap token bila key ada.
- [ ] **Step 2: Webhook** — verifikasi SHA512, idempotent status update.
- [ ] **Step 3: Status page** — cek kode + nomor WA; auto-cancel 24 jam via cron route.
- [ ] **Step 4: Verify** — build ✓, lint ✓, webhook payload sandbox → status berubah.

## Task 5: Ongkir Biteship + fallback

**Files:** `app/api/shipping/quote/**`, `components/checkout-form.tsx`, `lib/shipping.ts`

- [ ] **Step 1: Quote endpoint** — fetch Biteship bila key ada; else opsi "ambil langsung".
- [ ] **Step 2: UI checkout** — pilih kurir, hitung total, handling error.
- [ ] **Step 3: Verify** — build ✓, lint ✓, tanpa key tetap bisa checkout WA.

## Task 6: Admin auth + dashboard

**Files:** `app/admin/**`, `app/api/admin/**`, `middleware.ts`, `lib/auth.ts`, `db/seed-admin.ts`

- [ ] **Step 1: Login + JWT cookie + middleware** — bcrypt, jose, cookie httpOnly.
- [ ] **Step 2: Dashboard order** — filter status/tanggal, ubah status, input resi.
- [ ] **Step 3: CRUD produk + CSV + ringkasan** — validasi slug unik, ekspor, total harian/bulanan.
- [ ] **Step 4: Verify** — build ✓, lint ✓, /admin tanpa cookie ditolak.

## Task 7: Konten SEO & internal linking

**Files:** `data/tips.ts`, `app/tips/**`, `app/tips/[slug]/**`, komponen terkait

- [ ] **Step 1: 5 artikel tips long-tail** — file data, halaman list & detail.
- [ ] **Step 2: Internal link artikel → produk** + FAQ/cara pakai saling terhubung.
- [ ] **Step 3: Verify** — build ✓, lint ✓, semua link Resolve.

## Task 8: Analitik, verifikasi akhir & commit

**Files:** `lib/analytics.ts`, komponen cart/checkout

- [ ] **Step 1: Event analitik** — `view_item`, `add_to_cart`, `begin_checkout`, `purchase` via GA4/Plausible bila env tersedia.
- [ ] **Step 2: External manual** — Search Console & Google Business Profile (dicatat, bukan kode).
- [ ] **Step 3: `npm run build` + `npm run lint`** hijau; screenshot mobile/desktop via playwright-core; console error 0.
- [ ] **Step 4: Commit per task** dengan pesan deskriptif; push ke main setelah approval.

---

Commit steps: satu commit per task (git repo sudah aktif).
