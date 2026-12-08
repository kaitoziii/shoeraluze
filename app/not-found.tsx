import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Halaman tidak ditemukan</h1>
      <p className="mt-3 max-w-[480px] text-muted">
        Alamat yang kamu buka tidak tersedia. Lihat produk Shoeraluze untuk mulai
        berbelanja.
      </p>
      <Link
        href="/produk"
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white"
      >
        Lihat Katalog
      </Link>
    </main>
  );
}
