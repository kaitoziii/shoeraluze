"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../components/cart-provider";
import { primaryButton } from "../components/button-classes";
import { formatRupiah } from "../../lib/cart";
import { createOrderCode } from "../../lib/order-code";
import { buildWaMessage, waOrderUrl } from "../../lib/wa-message";

type Shipping = "kirim" | "ambil";
type Errors = Record<string, string>;

export function CheckoutForm() {
  const { items, subtotal } = useCart();
  const [form, setForm] = useState({
    name: "",
    wa: "",
    address: "",
    city: "",
    note: "",
    shipping: "kirim" as Shipping,
  });
  const [errors, setErrors] = useState<Errors>({});

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <p className="font-semibold">Belum ada item untuk di-checkout.</p>
        <Link
          href="/produk"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white"
        >
          Lihat Katalog
        </Link>
      </div>
    );
  }

  const update = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Nama wajib diisi.";
    const digits = form.wa.replace(/[^0-9]/g, "");
    if (!/^(08[0-9]{8,11}|628[0-9]{8,11})$/.test(digits)) {
      next.wa = "Gunakan nomor WhatsApp Indonesia, misalnya 081234567890.";
    }
    if (form.shipping === "kirim") {
      if (!form.address.trim()) next.address = "Alamat wajib diisi.";
      if (!form.city.trim()) next.city = "Kecamatan/kota wajib diisi.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const code = createOrderCode();
    const message = buildWaMessage(items, { ...form, code });
    window.open(waOrderUrl(message), "_blank", "noopener,noreferrer");
  };

  const fieldClass =
    "mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-4 text-base";

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="grid gap-5 rounded-2xl border border-border bg-surface p-5">
        <div>
          <label htmlFor="name" className="font-semibold">
            Nama
          </label>
          <input
            id="name"
            className={fieldClass}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1 text-sm text-accent">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="wa" className="font-semibold">
            Nomor WhatsApp
          </label>
          <input
            id="wa"
            inputMode="tel"
            className={fieldClass}
            value={form.wa}
            onChange={(e) => update("wa", e.target.value)}
            placeholder="081234567890"
            aria-invalid={Boolean(errors.wa)}
            aria-describedby={errors.wa ? "wa-error" : undefined}
          />
          {errors.wa ? (
            <p id="wa-error" className="mt-1 text-sm text-accent">
              {errors.wa}
            </p>
          ) : null}
        </div>
        <fieldset>
          <legend className="font-semibold">Pengambilan</legend>
          <div className="mt-2 flex gap-4">
            {(["kirim", "ambil"] as Shipping[]).map((option) => (
              <label key={option} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="shipping"
                  value={option}
                  checked={form.shipping === option}
                  onChange={() => update("shipping", option)}
                />
                {option === "kirim" ? "Kirim" : "Ambil langsung"}
              </label>
            ))}
          </div>
        </fieldset>
        {form.shipping === "kirim" ? (
          <>
            <div>
              <label htmlFor="address" className="font-semibold">
                Alamat lengkap
              </label>
              <input
                id="address"
                className={fieldClass}
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
                aria-invalid={Boolean(errors.address)}
              />
              {errors.address ? (
                <p className="mt-1 text-sm text-accent">{errors.address}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="city" className="font-semibold">
                Kecamatan / Kota
              </label>
              <input
                id="city"
                className={fieldClass}
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                aria-invalid={Boolean(errors.city)}
              />
              {errors.city ? (
                <p className="mt-1 text-sm text-accent">{errors.city}</p>
              ) : null}
            </div>
          </>
        ) : null}
        <div>
          <label htmlFor="note" className="font-semibold">
            Catatan (opsional)
          </label>
          <textarea
            id="note"
            className={`${fieldClass} min-h-24 py-3`}
            value={form.note}
            onChange={(e) => update("note", e.target.value)}
          />
        </div>
      </div>
      <aside className="h-fit rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Ringkasan</h2>
        <ul className="mt-4 grid gap-2 text-sm">
          {items.map((item) => (
            <li key={item.slug} className="flex justify-between gap-4">
              <span className="truncate">
                {item.name} x{item.qty}
              </span>
              <span>{formatRupiah(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-border pt-4">
          <span>Subtotal</span>
          <span className="font-bold">{formatRupiah(subtotal)}</span>
        </div>
        <button type="submit" className={`${primaryButton} mt-6 w-full`}>
          Pesan via WhatsApp
        </button>
        <p className="mt-3 text-xs text-muted">
          Pesanan akan dikirim sebagai pesan WhatsApp berisi ringkasan dan kode
          pesanan.
        </p>
      </aside>
    </form>
  );
}
