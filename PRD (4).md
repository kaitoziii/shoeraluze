# PRD: Website Shoeraluze

> Status: Draft v0.1
> Catatan: bagian bertanda **[ISI]** perlu diisi dengan data asli produk sebelum rilis.

## 1. Ringkasan

Shoeraluze adalah tisu pembersih sepatu yang praktis: usap, bersih, lanjut jalan. Website ini berfungsi sebagai etalase digital untuk memperkenalkan brand, menampilkan varian produk, menjelaskan kelebihannya, dan mengarahkan pengunjung untuk memesan.

## 2. Latar Belakang dan Perubahan Fokus

Project web ini awalnya dibuat sebagai web organisasi **Geniora SC**. Sekarang fokusnya diubah menjadi **website produk Shoeraluze**.

Konsekuensinya:
- Konten, halaman, dan komponen yang khusus tentang organisasi Geniora SC **bukan lagi bagian utama**.
- Struktur, copy, dan navigasi harus berpusat pada produk.
- Geniora SC boleh muncul sebagai konteks kecil (misalnya di bagian "Tentang Kami"), bukan identitas utama situs.

## 3. Tujuan

1. Memperkenalkan Shoeraluze sebagai solusi pembersih sepatu yang praktis.
2. Menampilkan varian produk dengan jelas beserta harga dan cara pesan.
3. Meyakinkan pengunjung lewat kelebihan produk, cara pakai, dan bukti hasil (before-after).
4. Memudahkan pengunjung melakukan pemesanan (WhatsApp / marketplace).

### Non-tujuan (belum dikerjakan di versi ini)
- Sistem keranjang dan pembayaran online di dalam web.
- Akun pengguna / login.
- Dashboard admin yang kompleks.

## 4. Target Pengguna

- Pelajar dan mahasiswa yang sepatunya cepat kotor.
- Pekerja dan pengguna harian yang butuh sepatu rapi cepat.
- Pecinta sneakers (terutama sepatu putih).

Kebutuhan utama mereka: cepat, tanpa ribet (tanpa air dan sikat), bisa dibawa ke mana saja, harga terjangkau.

## 5. Ruang Lingkup Konten

### 5.1 Tentang Shoeraluze
- Cerita singkat kenapa produk dibuat dan masalah yang diselesaikan.
- Tagline (usulan): "Sepatu bersih, tanpa ribet" / "Usap, bersih, lanjut jalan". **[ISI: final]**
- Makna nama Shoeraluze dan karakter brand (praktis, fresh, anak muda). **[ISI]**
- Cerita tim (opsional), termasuk asal-usul dari Geniora SC.

### 5.2 Varian Produk
Usulan awal (mulai dari 2-3 varian, sisanya bisa menyusul):

| Varian | Fungsi | Status |
|---|---|---|
| Daily Clean | Debu dan kotoran ringan harian | **[ISI]** |
| Whitening | Sepatu putih, midsole yang menguning | **[ISI]** |
| Fresh | Menyegarkan dan menghilangkan bau | **[ISI]** |
| Deep Clean | Noda membandel | Opsional |
| Suede/Nubuck Care | Bahan sensitif | Opsional |

Opsi kemasan: Travel Pack (5 lembar), Regular Pack (10-20 lembar), Refill/Family Pack, Bundle. **[ISI: isi dan harga]**
Opsi aroma: Citrus, Mint, Lavender, Unscented. **[ISI]**

Setiap varian menampilkan: foto, nama, deskripsi singkat, isi kemasan, harga, tombol pesan.

### 5.3 Kelebihan Produk
- Praktis: tanpa air dan tanpa sikat.
- Cepat: bersih dalam hitungan detik sampai menit.
- Portable: kecil dan ringan.
- Hemat waktu: tidak perlu menunggu sepatu kering.
- Wangi segar.
- Ramah kantong dibanding jasa cuci sepatu.

**Aturan klaim**: klaim seperti "aman untuk semua bahan", "anti bakteri", atau "tidak meninggalkan residu" hanya boleh dipasang jika sudah ada hasil uji. Daftar bahan sepatu yang cocok harus berdasarkan pengujian nyata. **[ISI: hasil uji]**

### 5.4 Konten Pendukung
- Cara pakai (3 langkah: ambil tisu, usap, selesai).
- Galeri before-after.
- Testimoni / review pembeli.
- FAQ (bahan yang cocok, aman untuk kulit asli, berapa kali pakai, dll).
- Kontak dan cara pesan (WhatsApp, Shopee, Tokopedia). **[ISI: link]**

## 6. Struktur Halaman

Single page dengan section berurutan (bisa dipecah jadi multi-page nanti):

1. **Navbar**: logo, menu (Kelebihan, Varian, Cara Pakai, FAQ, Pesan).
2. **Hero**: tagline, foto produk, CTA "Lihat Varian" dan "Pesan Sekarang".
3. **Masalah dan Solusi**: ilustrasi masalah sepatu kotor dan solusi Shoeraluze.
4. **Kelebihan**: 4-6 kartu dengan ikon.
5. **Varian Produk**: kartu produk dengan harga dan tombol pesan.
6. **Cara Pakai**: 3 langkah bergambar.
7. **Before-After / Testimoni**.
8. **FAQ**: accordion.
9. **Tentang Kami**.
10. **CTA Akhir dan Footer**: kontak, sosial media, link pesan.

## 7. Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F1 | Semua section tampil sesuai urutan di atas | Wajib |
| F2 | Tombol pesan membuka WhatsApp dengan pesan otomatis yang menyebut varian yang dipilih | Wajib |
| F3 | Link ke marketplace (Shopee/Tokopedia) per varian jika tersedia | Wajib |
| F4 | Navigasi smooth-scroll ke tiap section | Wajib |
| F5 | FAQ berbentuk accordion | Wajib |
| F6 | Galeri before-after (slider atau berdampingan) | Sebaiknya |
| F7 | Filter atau tab varian berdasarkan fungsi | Opsional |
| F8 | Data produk dipisah dari komponen (mudah diubah tanpa edit layout) | Sebaiknya |

## 8. Kebutuhan Non-Fungsional

- **Responsif**: mobile-first, mayoritas pengunjung lewat HP.
- **Performa**: gambar dioptimasi (WebP, lazy loading); target skor Lighthouse Performance 90+.
- **SEO dasar**: title, meta description, Open Graph, alt text pada gambar.
- **Aksesibilitas**: kontras warna cukup, ukuran tap target memadai, teks alt.
- **Bahasa**: Bahasa Indonesia sebagai bahasa utama.

## 9. Arahan Desain

- Kesan: bersih, segar, modern, anak muda.
- Palet warna: dasar terang (putih/off-white) dengan satu warna aksen segar. **[ISI: warna brand]**
- Tipografi: satu font untuk judul, satu untuk isi.
- Fotografi produk: latar bersih, close-up tisu dan sepatu; before-after dengan pencahayaan sama.
- Tiap varian punya penanda warna/aksen sendiri supaya mudah dibedakan.

## 10. Metrik Keberhasilan

- Jumlah klik tombol pesan (WhatsApp dan marketplace).
- Rasio pengunjung yang scroll sampai section Varian.
- Skor Lighthouse (Performance, SEO, Accessibility).
- Waktu muat halaman di jaringan mobile.

## 11. Pertanyaan Terbuka

1. Produk sudah ada formula/varian final, atau masih konsep? **[ISI]**
2. Harga per varian dan kemasan? **[ISI]**
3. Pesanan lewat WhatsApp saja atau juga marketplace? **[ISI]**
4. Apakah sudah ada foto produk dan foto before-after? **[ISI]**
5. Apa yang dilakukan dengan konten Geniora SC yang sudah ada: dihapus, diarsipkan, atau dipindah ke "Tentang Kami"? **[ISI]**
6. Domain dan hosting? **[ISI]**

## 12. Tahapan Pengerjaan

1. **Fase 1 - Fokus ulang**: bersihkan struktur dan konten dari nuansa organisasi, siapkan kerangka section produk.
2. **Fase 2 - Konten**: isi Tentang, Varian, Kelebihan, Cara Pakai, FAQ dengan data asli.
3. **Fase 3 - Bukti dan konversi**: before-after, testimoni, tombol pesan terhubung.
4. **Fase 4 - Poles**: responsif, performa, SEO, uji di beberapa perangkat.
5. **Fase 5 - Rilis**: deploy dan pantau metrik.
