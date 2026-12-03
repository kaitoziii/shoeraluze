# Design: Build Website Shoeraluze (Full System)

- Tanggal: 2026-12-03
- Status: Approved (2026-12-03; keputusan user: Next.js + UI minimalism ala Apple; scope: full system)

## Intent

Mulai dari nol: jadikan PRD v0.1 menjadi **situs single-page lengkap (full system)** yang dibangun dengan **Next.js** dan **UI minimalism ala Apple**.

## Goals

- Seluruh section pada PRD §6 tampil dalam satu halaman single-page, dalam urutan yang benar (Navbar, Hero, Masalah/Solusi, Kelebihan, Varian, Cara Pakai, Before-After, FAQ, Tentang, CTA + Footer).
- Data produk terpisah dari tampilan (PRD F8).
- Copy Bahasa Indonesia, tanpa klaim produk belum terverifikasi (Aturan Konten di AGENTS.md).
- Placeholder jelas untuk data yang masih `[ISI]` di PRD (tagline final, harga, link pesan).

## Non-goals

- Integrasi WhatsApp / marketplace sungguhan — **ditunda**; user akan berikan setelah revisi selesai.
- Backend, keranjang, pembayaran online, akun, dashboard (PRD §3).

## Constraints

- Mobile-first, tap target cukup, gambar lazy + alt (Standar UI di AGENTS.md).
- Framework: **Next.js** (App Router, keputusan user, menggantikan opsi static).
- UI: **minimalism ala Apple** (clean, whitespace-heavy, tipografi jelas, subtle/interaksi halus).
- Scope saat ini: **full system** (bukan scaffold-only).

## Approaches

1. **Next.js** (App Router) + styling sesuai kebutuhan — keputusan user menggantikan opsi static HTML/CSS/JS.
2. Static HTML/CSS/JS — ditolak karena keputusan user.

## Decisions

- Framework: Next.js (App Router) — sesuai arahan user.
- UI: minimalism ala Apple — clean typography, whitespace, subtle borders/frosted effects, tipis dan lega.
- Sumber data produk: file terpisah (mis. `data/products.ts`) dengan placeholder `TODO: ...`.
- Scope: full system website (semua section PRD §6) — bukan scaffold-only.
- Bahasa: **TypeScript** (keputusan user: "pake typescript aja"); styling: plain CSS, tanpa Tailwind.
- Desain: bento box untuk tiap text+photo (Hero, Varian, Before-After); foto produk & before-after disertakan ke halaman.

## What's left

- Integrasi WhatsApp (F2) dan marketplace (F3) — **user akan berikan setelah revisi selesai**.
- Isi konten final tiap section (Fase 2 PRD).
- Gambar produk & before-after.
- SEO / Open Graph meta.

## Approval

Approved (2026-12-03) — keputusan user: Next.js + UI minimalism ala Apple; scope: full system.
