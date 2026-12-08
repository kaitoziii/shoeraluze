"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../components/cart-provider";
import { formatRupiah } from "../../lib/cart";

export function CartView() {
  const { items, setQty, remove, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <p className="font-semibold">Keranjang masih kosong.</p>
        <p className="mt-2 text-sm text-muted">
          Tambahkan varian Shoeraluze dulu untuk mulai pesan.
        </p>
        <Link
          href="/produk"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white"
        >
          Lihat Katalog
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <ul className="grid gap-3">
        {items.map((item) => (
          <li
            key={item.slug}
            className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4"
          >
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-background">
              <Image
                src={item.image}
                alt={`Foto ${item.name}`}
                fill
                className="object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{item.name}</p>
              <p className="mt-1 text-sm text-muted">
                {formatRupiah(item.price)}
              </p>
              <div className="mt-3 inline-flex items-center rounded-full border border-border bg-background">
                <button
                  type="button"
                  aria-label={`Kurangi ${item.name}`}
                  className="size-9 rounded-l-full"
                  onClick={() => setQty(item.slug, item.qty - 1)}
                >
                  −
                </button>
                <span className="w-8 text-center text-sm">{item.qty}</span>
                <button
                  type="button"
                  aria-label={`Tambah ${item.name}`}
                  className="size-9 rounded-r-full"
                  onClick={() => setQty(item.slug, item.qty + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => remove(item.slug)}
              className="self-start text-sm font-semibold text-accent"
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Ringkasan</h2>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-muted">Subtotal</span>
          <span className="text-lg font-bold">{formatRupiah(subtotal)}</span>
        </div>
        <Link
          href="/checkout"
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-white"
        >
          Lanjut Checkout
        </Link>
      </aside>
    </div>
  );
}
