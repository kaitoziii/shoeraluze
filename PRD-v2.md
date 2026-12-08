# PRD — Shoeraluze Web v2: SEO & Order Langsung

| | |
|---|---|
| **Produk** | Shoeraluze — tisu pembersih sepatu |
| **Versi dokumen** | 1.0 |
| **Tanggal** | 8 Desember 2026 |
| **Status** | Draft |

---

## 1. Latar Belakang

Web Shoeraluze awalnya adalah web organisasi Geniora SC dan sedang difokuskan ulang menjadi web produk. Saat ini web belum optimal ditemukan lewat Google dan belum bisa menerima pesanan langsung, sehingga calon pembeli harus menghubungi penjual secara manual.

## 2. Tujuan

1. Web mudah ditemukan di Google untuk kata kunci terkait pembersih sepatu.
2. Pengunjung bisa memesan langsung dari web tanpa harus chat manual dari nol.
3. Admin bisa memantau pesanan masuk dengan rapi.

### Metrik Keberhasilan

| Metrik | Target (3 bulan setelah rilis) |
|---|---|
| Halaman terindeks Google | 100% halaman publik |
| Skor Lighthouse SEO | ≥ 95 |
| Skor Lighthouse Performance (mobile) | ≥ 85 |
| Core Web Vitals (LCP) | < 2,5 detik |
| Konversi pengunjung → checkout | ≥ 2% |
| Pesanan via web | ≥ 30% dari total pesanan |

## 3. Ruang Lingkup

Pengembangan dibagi dua fase supaya bisa rilis cepat lalu ditingkatkan.

| Fase | Isi | Backend |
|---|---|---|
| **Fase 1 — MVP** | SEO lengkap + keranjang + checkout ke WhatsApp | Tidak perlu (data produk statis/JSON) |
| **Fase 2 — Full Checkout** | Payment gateway + ongkir otomatis + dashboard admin | Perlu (API + database) |

### Di Luar Lingkup
- Aplikasi mobile native
- Sistem membership / poin loyalitas
- Multi-penjual (marketplace)
- Integrasi otomatis ke Shopee/Tokopedia

## 4. Target Pengguna

| Persona | Kebutuhan |
|---|---|
| **Pelajar/mahasiswa pecinta sneakers** | Cara cepat bersihin sepatu sebelum sekolah/kampus, harga terjangkau |
| **Pekerja kantoran** | Praktis dibawa di tas, sepatu tetap rapi seharian |
| **Reseller** | Info harga grosir dan cara order jumlah besar |
| **Admin Shoeraluze** | Lihat dan proses pesanan dengan mudah |

## 5. Struktur Halaman

| Halaman | URL | Isi Utama |
|---|---|---|
| Beranda | `/` | Hero, keunggulan produk, varian unggulan, testimoni, CTA order |
| Katalog | `/produk` | Daftar semua varian |
| Detail Produk | `/produk/[slug]` | Foto, deskripsi, harga, pilihan jumlah, tombol "Tambah ke Keranjang" |
| Tentang | `/tentang` | Cerita Shoeraluze |
| Cara Pakai | `/cara-pakai` | Panduan penggunaan per jenis bahan sepatu (konten SEO) |
| Blog/Tips | `/tips` dan `/tips/[slug]` | Artikel perawatan sepatu (konten SEO) |
| FAQ | `/faq` | Pertanyaan umum + schema FAQ |
| Keranjang | `/keranjang` | Daftar item, ubah jumlah, total |
| Checkout | `/checkout` | Form data pembeli |
| Status Pesanan (Fase 2) | `/pesanan/[kode]` | Status pembayaran & pengiriman |
| Admin (Fase 2) | `/admin` | Dashboard pesanan |

---

## 6. Kebutuhan Fungsional — SEO

| ID | Kebutuhan | Prioritas |
|---|---|---|
| SEO-01 | Setiap halaman punya `<title>` unik (≤ 60 karakter) dan meta description unik (≤ 160 karakter) | Wajib |
| SEO-02 | Tag Open Graph & Twitter Card (judul, deskripsi, gambar 1200×630) untuk preview di WA/IG/X | Wajib |
| SEO-03 | Satu `<h1>` per halaman, hierarki heading berurutan | Wajib |
| SEO-04 | URL bersih berbasis slug (`/produk/tisu-sneakers-putih`), bukan ID | Wajib |
| SEO-05 | Structured data JSON-LD: `Organization`, `WebSite`, `Product` + `Offer` (harga, stok), `BreadcrumbList`, `FAQPage` | Wajib |
| SEO-06 | `sitemap.xml` otomatis dan `robots.txt` | Wajib |
| SEO-07 | Tag `canonical` di setiap halaman | Wajib |
| SEO-08 | Konten ter-render di server (SSR/SSG), bukan hanya client-side JS | Wajib |
| SEO-09 | Gambar format WebP/AVIF, lazy load, dimensi eksplisit, alt text deskriptif | Wajib |
| SEO-10 | Atribut `lang="id"` dan meta viewport | Wajib |
| SEO-11 | Halaman 404 kustom dengan link kembali ke katalog | Sedang |
| SEO-12 | Registrasi Google Search Console + Google Business Profile | Sedang |
| SEO-13 | Minimal 5 artikel tips di awal, target kata kunci long-tail | Sedang |
| SEO-14 | Internal linking: artikel → produk terkait | Sedang |

### Kata Kunci Target Awal

| Jenis | Contoh |
|---|---|
| Utama | tisu pembersih sepatu, pembersih sepatu praktis, wet wipes sepatu |
| Long-tail | cara membersihkan sepatu putih tanpa dicuci, pembersih sneakers instan, tisu sepatu untuk suede |
| Lokal | pembersih sepatu Surabaya, jual tisu sepatu Sidoarjo |

---

## 7. Kebutuhan Fungsional — Order

### Fase 1: Keranjang + Checkout WhatsApp

| ID | Kebutuhan | Prioritas |
|---|---|---|
| ORD-01 | Tambah produk ke keranjang dari halaman katalog dan detail | Wajib |
| ORD-02 | Keranjang tersimpan di `localStorage` (tidak hilang saat refresh) | Wajib |
| ORD-03 | Ubah jumlah, hapus item, lihat subtotal | Wajib |
| ORD-04 | Form checkout: nama, nomor WA, alamat lengkap, kecamatan/kota, catatan | Wajib |
| ORD-05 | Validasi form (nomor WA format Indonesia, field wajib terisi) | Wajib |
| ORD-06 | Tombol "Pesan via WhatsApp" membuka `wa.me/<nomor>?text=<pesan>` berisi ringkasan pesanan terformat | Wajib |
| ORD-07 | Kode pesanan unik dibuat di sisi klien (mis. `SHR-20261208-XXXX`) untuk referensi | Sedang |
| ORD-08 | Opsi pengambilan: kirim / ambil langsung | Sedang |
| ORD-09 | Badge jumlah item di ikon keranjang (navbar) | Sedang |

**Contoh pesan WhatsApp otomatis:**
```
Halo Shoeraluze, saya mau pesan:
Kode: SHR-20261208-A7K2

1. Tisu Sneakers Putih x2 — Rp30.000
2. Tisu Suede x1 — Rp18.000
Subtotal: Rp48.000

Nama: Budi
WA: 081234567890
Alamat: Jl. Contoh No. 1, Gubeng, Surabaya
Pengiriman: Kirim
Catatan: -
```

### Fase 2: Checkout Penuh

| ID | Kebutuhan | Prioritas |
|---|---|---|
| ORD-10 | Integrasi payment gateway (Midtrans Snap atau Xendit): QRIS, VA bank, e-wallet | Wajib |
| ORD-11 | Webhook/notifikasi pembayaran memperbarui status pesanan otomatis | Wajib |
| ORD-12 | Hitung ongkir otomatis via API (RajaOngkir/Biteship) berdasarkan kecamatan tujuan | Wajib |
| ORD-13 | Pesanan tersimpan di database dengan status: `menunggu_bayar`, `dibayar`, `diproses`, `dikirim`, `selesai`, `batal` | Wajib |
| ORD-14 | Halaman status pesanan publik via kode pesanan + nomor WA | Wajib |
| ORD-15 | Pembatalan otomatis jika tidak dibayar dalam 24 jam | Sedang |
| ORD-16 | Notifikasi ke admin saat ada pesanan baru (email/Telegram bot) | Sedang |
| ORD-17 | Kode voucher diskon sederhana | Rendah |

### Dashboard Admin (Fase 2)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| ADM-01 | Login admin (email + password, hash bcrypt) | Wajib |
| ADM-02 | Daftar pesanan dengan filter status dan tanggal | Wajib |
| ADM-03 | Ubah status pesanan + input nomor resi | Wajib |
| ADM-04 | CRUD produk (nama, slug, harga, stok, foto, deskripsi) | Wajib |
| ADM-05 | Ekspor pesanan ke CSV | Sedang |
| ADM-06 | Ringkasan penjualan harian/bulanan | Rendah |

---

## 8. Kebutuhan Non-Fungsional

| Aspek | Kebutuhan |
|---|---|
| Performa | LCP < 2,5 dtk, CLS < 0,1, INP < 200 ms di 4G |
| Responsif | Mobile-first, nyaman di layar 360px |
| Aksesibilitas | Kontras warna WCAG AA, semua tombol bisa diakses keyboard, label form |
| Keamanan | HTTPS wajib; server key payment gateway hanya di server; verifikasi signature webhook; rate limit endpoint checkout; validasi input di server |
| Privasi | Data pembeli hanya dipakai untuk pengiriman; tampilkan halaman Kebijakan Privasi |
| Analitik | Google Analytics 4 / Plausible dengan event: `view_item`, `add_to_cart`, `begin_checkout`, `purchase` |

## 9. Rekomendasi Stack

| Komponen | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js (App Router)** atau **Astro** | SSG/SSR bawaan, bagus untuk SEO |
| Styling | Tailwind CSS | Cepat dan konsisten |
| Data produk (Fase 1) | File JSON / Markdown | Tanpa backend |
| Database (Fase 2) | PostgreSQL (Supabase/Neon) | Gratis untuk skala awal |
| Payment | Midtrans Snap | Dokumentasi lengkap, populer di Indonesia |
| Ongkir | Biteship / RajaOngkir | API kurir lokal |
| Hosting | Vercel / Netlify | Gratis, HTTPS otomatis |

> Jika stack saat ini berbeda (misal Laravel atau HTML statis), kebutuhan fungsional tetap berlaku; sesuaikan bagian ini.

## 10. Model Data (Fase 2)

```
products
  id, slug, name, description, price, stock, images[], is_active, created_at

orders
  id, code, customer_name, customer_wa, address, district, city,
  shipping_method, courier, shipping_cost, subtotal, total,
  status, payment_ref, tracking_number, created_at, paid_at

order_items
  id, order_id, product_id, product_name, price, qty

admins
  id, email, password_hash, created_at
```

## 11. Alur Pengguna

**Fase 1**
```
Landing / Google → Detail Produk → Tambah ke Keranjang → Keranjang
→ Checkout (isi data) → Klik "Pesan via WhatsApp" → Chat WA terbuka dengan pesan terisi
```

**Fase 2**
```
Detail Produk → Keranjang → Checkout (isi data + pilih kurir)
→ Bayar (Midtrans) → Webhook → Status "dibayar" → Admin proses & input resi
→ Pembeli cek status di /pesanan/[kode]
```

## 12. Rencana Rilis

| Milestone | Isi | Estimasi |
|---|---|---|
| M1 | Migrasi/penyesuaian struktur halaman + SEO-01 s.d. SEO-10 | 1 minggu |
| M2 | Keranjang + checkout WhatsApp (ORD-01 s.d. ORD-09) | 1 minggu |
| M3 | Konten: 5 artikel tips, FAQ, Cara Pakai; daftar Search Console | 1 minggu |
| **Rilis Fase 1** | | **± 3 minggu** |
| M4 | Backend + database + dashboard admin | 2 minggu |
| M5 | Payment gateway + webhook + ongkir | 1–2 minggu |
| M6 | Testing sandbox, verifikasi akun payment, rilis | 1 minggu |
| **Rilis Fase 2** | | **± 4–5 minggu setelah Fase 1** |

## 13. Risiko

| Risiko | Mitigasi |
|---|---|
| Verifikasi akun payment gateway butuh dokumen usaha (NIB) dan waktu | Urus NIB lewat OSS sejak Fase 1 berjalan |
| SEO butuh waktu (berminggu–berbulan) untuk naik peringkat | Dorong trafik awal lewat IG/TikTok dengan link ke web |
| Stok di web tidak sinkron dengan penjualan offline | Fase 1 tanpa stok real-time; Fase 2 admin update stok manual |
| Pesanan WA tidak tercatat rapi | Kode pesanan unik di setiap pesan WA |

## 14. Pertanyaan Terbuka

- [ ] Stack web saat ini apa?
- [ ] Daftar varian produk final, harga, dan foto
- [ ] Nomor WhatsApp admin untuk checkout
- [ ] Domain yang dipakai (mis. `shoeraluze.com` / `.id`)
- [ ] Area pengiriman: lokal Surabaya–Sidoarjo saja atau nasional?
- [ ] Ada harga khusus reseller?
- [ ] Sudah punya NIB untuk pendaftaran payment gateway?
