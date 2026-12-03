# AGENTS.md

Panduan untuk AI coding agent yang bekerja di repo ini. Baca file ini dan `PRD.md` sebelum mengubah apa pun.

## Tentang Project

Website produk **Shoeraluze**, tisu pembersih sepatu. Project ini awalnya web organisasi **Geniora SC**, lalu difokuskan ulang menjadi web produk. Detail tujuan, konten, dan struktur halaman ada di `PRD.md`, yang menjadi sumber kebenaran untuk apa yang harus dibangun.

## Prinsip Utama

1. **Fokus produk.** Semua halaman, copy, dan komponen baru harus mendukung penjualan dan penjelasan Shoeraluze.
2. **Jangan ubah stack.** Cek `package.json` (atau file konfigurasi yang ada) dulu dan ikuti framework, library, dan gaya yang sudah dipakai. Jangan menambah dependency besar tanpa alasan jelas dan konfirmasi.
3. **Perubahan kecil dan terarah.** Kerjakan sesuai permintaan, jangan merombak file yang tidak terkait.
4. **Jangan mengarang fakta produk.** Lihat bagian "Aturan Konten".

## Aturan Konten (penting)

- Data yang belum pasti di `PRD.md` bertanda **[ISI]**. Untuk itu, pakai placeholder yang jelas (misalnya `TODO: harga`) dan jangan menebak angka, formula, atau hasil uji.
- Jangan menulis klaim seperti "aman untuk semua bahan", "anti bakteri", "tanpa residu", "100% bersih" kecuali pemilik project sudah mengonfirmasi ada bukti ujinya.
- Bahasa utama: **Bahasa Indonesia**, nada santai, segar, dan ringkas.
- Tagline yang dipakai sementara: "Sepatu bersih, tanpa ribet". Ubah hanya jika diminta.

## Menangani Konten Geniora SC

- Jangan menghapus konten, halaman, atau aset Geniora SC secara massal tanpa konfirmasi.
- Jika menemukan konten organisasi yang tidak relevan, daftar dulu file-nya dan tanyakan apakah dihapus, diarsipkan, atau dipindah ke bagian "Tentang Kami".
- Geniora SC boleh muncul sebagai konteks kecil, bukan identitas utama situs.

## Struktur dan Konvensi Kode

- Ikuti struktur folder yang sudah ada. Jika perlu folder baru, ikuti pola penamaan yang sudah dipakai.
- **Data produk dipisah dari tampilan.** Simpan daftar varian (nama, deskripsi, isi kemasan, harga, link pesan, gambar) di satu file data (misalnya `data/products.*`) supaya mengubah produk tidak perlu mengedit komponen.
- Komponen kecil dan bisa dipakai ulang (kartu varian, kartu kelebihan, item FAQ, tombol CTA).
- Nama variabel dan fungsi dalam bahasa Inggris, teks yang tampil ke pengguna dalam Bahasa Indonesia.
- Hindari hardcode teks panjang di dalam komponen jika bisa dipisah ke data.
- Jangan commit secret, token, atau nomor pribadi. Nomor WhatsApp dan link toko disimpan sebagai konfigurasi/env atau konstanta terpusat.

## Standar UI

- **Mobile-first.** Uji tampilan di lebar sekitar 360px dulu, baru desktop.
- Gambar: format WebP bila memungkinkan, `loading="lazy"` untuk gambar di bawah fold, wajib ada `alt`.
- Kontras warna cukup dan tap target nyaman untuk jari.
- Tombol pesan WhatsApp membuka `wa.me` dengan pesan otomatis yang menyebut varian yang dipilih.
- SEO dasar: `title`, `meta description`, Open Graph.

## Perintah

Sesuaikan dengan package manager yang dipakai repo (cek lockfile).

```bash
# Install dependency
npm install

# Jalankan dev server
npm run dev

# Build produksi
npm run build

# Lint / format (jika tersedia)
npm run lint
```

Jika skrip di atas tidak ada, cek `package.json` dan pakai yang tersedia. Jangan mengarang perintah.

## Alur Kerja Git

- Satu perubahan, satu commit yang jelas. Pesan commit singkat dan deskriptif (misalnya `feat: add variant cards section`).
- Gunakan branch terpisah untuk fitur besar.
- Jangan force push atau menulis ulang history tanpa diminta.

## Definition of Done

Sebuah tugas dianggap selesai jika:
- [ ] Sesuai dengan `PRD.md`.
- [ ] Build berjalan tanpa error dan tidak ada error di console.
- [ ] Tampilan rapi di mobile dan desktop.
- [ ] Tidak ada klaim produk yang belum terverifikasi.
- [ ] Teks yang tampil ke pengguna dalam Bahasa Indonesia dan bebas typo.
- [ ] Placeholder yang tersisa ditandai jelas dan disebutkan di ringkasan pekerjaan.

## Saat Ragu

Jika instruksi ambigu atau ada data produk yang hilang, tanyakan satu pertanyaan spesifik atau pakai placeholder yang jelas. Jangan menebak lalu menyajikannya sebagai fakta.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
