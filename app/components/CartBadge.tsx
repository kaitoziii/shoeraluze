"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";

export function CartBadge() {
  const { count } = useCart();

  return (
    <Link
      href="/keranjang"
      className="inline-flex min-h-11 items-center px-2 text-sm font-semibold"
      aria-label={`Keranjang, ${count} item`}
    >
      Keranjang{count > 0 ? ` (${count})` : ""}
    </Link>
  );
}
