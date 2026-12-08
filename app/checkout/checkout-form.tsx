"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "../../lib/analytics";
import { useCart } from "../components/cart-provider";
import { primaryButton, secondaryButton } from "../components/button-classes";
import { formatRupiah } from "../../lib/cart";
import { createOrderCode } from "../../lib/order-code";
import { waOrderUrl, buildWaMessage } from "../../lib/wa-message";
import type { ShippingOption } from "../../lib/shipping";

type Shipping = "kirim" | "ambil";
type Errors = Record<string, string>;

export function CheckoutForm() {
  const { items, subtotal } = useCart();
  const router = useRouter();
  useEffect(() => {
    track("begin_checkout", { value: subtotal });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- checkout dimulai sekali saat halaman dibuka
  }, []);
  const [form, setForm] = useState({
    name: "",
    wa: "",
    address: "",
    city: "",
    note: "",
    shipping: "kirim" as Shipping,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [payError, setPayError] = useState("");
  const [paying, setPaying] = useState(false);
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [shippingCost, setShippingCost] = useState(0);
  const [shippingMessage, setShippingMessage] = useState("");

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

  const validate = () => {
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
    return Object.keys(next).length === 0;
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const code = createOrderCode();
    const message = buildWaMessage(items, { ...form, code, shippingCost });
    window.open(waOrderUrl(message), "_blank", "noopener,noreferrer");
  };

  const payOnline = async () => {
    if (!validate()) return;
    const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;
    if (!clientKey) {
      setPayError("Pembayaran online belum dikonfigurasi. Gunakan WhatsApp.");
      return;
    }
    setPaying(true);
    setPayError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ slug, name, price, qty }) => ({
            slug,
            name,
            price,
            qty,
          })),
          customerName: form.name,
          customerWa: form.wa,
          address: form.address,
          district: "",
          city: form.city,
          shippingMethod: form.shipping,
          shippingCost,
        }),
      });
      const data = (await response.json()) as {
        token?: string;
        code?: string;
        error?: string;
      };
      if (!response.ok || !data.token) {
        throw new Error(data.error ?? "Gagal membuat pembayaran.");
      }
      const script = document.createElement("script");
      script.src = "https://app.snap.midtrans.com/snap/snap.js";
      script.setAttribute("data-client-key", clientKey);
      script.onload = () => {
        const snap = (
          window as Window & {
            snap?: { pay: (token: string, options: object) => void };
          }
        ).snap;
        snap?.pay(data.token as string, {
          onSuccess: () => {
            track("purchase", {
              transaction_id: data.code,
              value: subtotal + shippingCost,
            });
            router.push(`/pesanan/${data.code}`);
          },
        });
      };
      document.head.appendChild(script);
    } catch (error) {
      setPayError(
        error instanceof Error ? error.message : "Gagal membuat pembayaran.",
      );
    } finally {
      setPaying(false);
    }
  };

  const checkShipping = async () => {
    setShippingMessage("");
    if (!form.city.trim()) {
      setShippingMessage("Isi kecamatan/kota dulu.");
      return;
    }
    const response = await fetch("/api/shipping/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ destination: form.city }),
    });
    const data = (await response.json()) as {
      options?: ShippingOption[];
      message?: string;
    };
    setShippingOptions(data.options ?? []);
    setShippingCost(0);
    if (!data.options?.length) {
      setShippingMessage(
        data.message ?? "Tidak ada layanan pengiriman untuk lokasi ini.",
      );
    }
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
              <button
                type="button"
                onClick={checkShipping}
                className="mt-2 text-sm font-semibold text-accent"
              >
                Cek Ongkir
              </button>
              {shippingMessage ? (
                <p className="mt-1 text-sm text-muted">{shippingMessage}</p>
              ) : null}
              {shippingOptions.length > 0 ? (
                <fieldset className="mt-3 grid gap-2">
                  <legend className="font-semibold">Pilih pengiriman</legend>
                  {shippingOptions.map((option) => (
                    <label
                      key={`${option.courier}-${option.service}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2 text-sm"
                    >
                      <span className="inline-flex items-center gap-2">
                        <input
                          type="radio"
                          name="courier"
                          checked={shippingCost === option.cost}
                          onChange={() => setShippingCost(option.cost)}
                        />
                        {option.courier} — {option.service}
                      </span>
                      <span className="font-semibold">
                        {formatRupiah(option.cost)}
                      </span>
                    </label>
                  ))}
                </fieldset>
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
        <div className="mt-4 grid gap-2 border-t border-border pt-4">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatRupiah(subtotal)}</span>
          </div>
          {shippingCost > 0 ? (
            <div className="flex justify-between">
              <span>Ongkir</span>
              <span>{formatRupiah(shippingCost)}</span>
            </div>
          ) : null}
          <div className="flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-bold">{formatRupiah(subtotal + shippingCost)}</span>
          </div>
        </div>
        <button type="submit" className={`${primaryButton} mt-6 w-full`}>
          Pesan via WhatsApp
        </button>
        <button
          type="button"
          onClick={payOnline}
          disabled={paying}
          className={`${secondaryButton} mt-3 w-full`}
        >
          {paying ? "Menyiapkan pembayaran..." : "Bayar Online"}
        </button>
        {payError ? <p className="mt-2 text-sm text-accent">{payError}</p> : null}
        <p className="mt-3 text-xs text-muted">
          Pesanan akan dikirim sebagai pesan WhatsApp berisi ringkasan dan kode
          pesanan.
        </p>
      </aside>
    </form>
  );
}
