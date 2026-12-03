# Shoeraluze Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membuat situs single-page **lengkap (full system)** Shoeraluze dengan Next.js App Router dan UI minimalism ala Apple, sesuai desain `docs/superpowers/specs/2026-12-03-shoeraluze-scaffold-design.md`.

**Architecture:** Satu halaman Next.js App Router (`app/page.tsx`) dengan section shells mengikuti urutan PRD §6; data produk di `data/products.ts`; styling global via `app/globals.css`; UI minimalism ala Apple (clean typography, whitespace, subtle borders). Placeholder copy Bahasa Indonesia + `TODO: ...`; tanpa integrasi WhatsApp sungguhan.

**Tech Stack:** Next.js (App Router, keputusan user), TypeScript, ESLint, plain CSS (tanpa Tailwind — keputusan minimal), npm.

**Spec:** `docs/superpowers/specs/2026-12-03-shoeraluze-scaffold-design.md`

## Global Constraints

- Scope saat ini: **full system** website (semua section PRD §6); bukan scaffold-only.
- Framework: Next.js App Router (user decision, approved).
- Bahasa: TypeScript (user decision, "pake typescript aja"); styling: plain CSS (tanpa Tailwind).
- UI: minimalism ala Apple (clean typography, whitespace-heavy, tipis dan lega).
- Mobile-first, tap target cukup, gambar lazy + alt (AGENTS.md).
- Copy Bahasa Indonesia; tanpa klaim produk belum terverifikasi; placeholder jelas `TODO: ...`.
- Data produk terpisah dari tampilan (PRD F8).
- Jangan tambah dependency besar tanpa alasan jelas (AGENTS.md).

## Review Focus

- Responsif mobile-first (viewport ~360px) — tidak diekspos test.
- Tanpa klaim produk belum terverifikasi — task konten/placeholder.
- Placeholder `TODO:` tetap jelas dan tidak menebak angka/fakta — task data.
- Tombol pesan WhatsApp placeholder (F2) — task komposisi halaman.

---

## Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `app/`, `public/`, `.gitignore` (via create-next-app).

**Interfaces:**
- Produces: project Next.js App Router + TypeScript + ESLint yang berjalan via `npm run dev`.

- [x] **Step 1: Scaffold Next.js App Router + TypeScript + ESLint** via `npx create-next-app@latest` (npm, App Router, TypeScript, ESLint, tanpa Tailwind).
- [x] **Step 2: Verify dev server starts** — `npm run dev` → render halaman default tanpa error.
- [x] **Step 3: Verify build passes** — `npm run build` → sukses tanpa error.

## Task 2: Base layout + global styles + SEO

**Files:**
- Create: `app/layout.tsx`, `app/globals.css`.

**Interfaces:**
- Produces: `app/layout.tsx` dengan metadata export (title, meta description, Open Graph) + import `app/globals.css`.

- [x] **Step 1: Tulis `app/layout.tsx`** — html/body, metadata SEO, font stack (system sans / Apple-like), import globals.
- [x] **Step 2: Tulis `app/globals.css`** — base reset-ish, CSS variables, tipografi dasar, spacing section.
- [x] **Step 3: Verify halaman render tanpa error** via dev server.

## Task 3: Data produk + komposisi single page

**Files:**
- Create: `data/products.ts`.
- Create: section components / `app/page.tsx`.

**Interfaces:**
- Consumes: `data/products.ts`.
- Produces: `app/page.tsx` dengan section shells sesuai urutan PRD §6.

- [x] **Step 1: Buat `data/products.ts`** — struktur varian (nama, deskripsi, isi kemasan, harga placeholder, link pesan, gambar), kelebihan, FAQ, placeholder `TODO: ...`.
- [x] **Step 2: Buat komponen section / tulis `app/page.tsx`** — Navbar, Hero, Masalah/Solusi, Kelebihan, Varian, Cara Pakai, Before-After, FAQ, Tentang, CTA + Footer (placeholder copy, WhatsApp CTA placeholder).
- [x] **Step 3: Verify semua section render** via dev server.

---

Commit steps: tidak berlaku (repo bukan git repo).
