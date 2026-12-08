"use client";

import { useState } from "react";
import { useCart } from "./cart-provider";
import { primaryButton } from "./button-classes";
import { parsePrice } from "../../lib/cart";
import type { ProductVariant } from "../data/products";

export function AddToCartButton({ variant }: { variant: ProductVariant }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className={primaryButton}
      onClick={() => {
        add({
          slug: variant.slug,
          name: variant.name,
          price: parsePrice(variant.price),
          image: variant.image,
          qty: 1,
        });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1500);
      }}
    >
      {added ? "Ditambahkan ✓" : "Tambah ke Keranjang"}
    </button>
  );
}
