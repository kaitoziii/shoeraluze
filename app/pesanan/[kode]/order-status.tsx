"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { formatRupiah } from "../../../lib/cart";

type OrderData = {
  code: string;
  status: string;
  total: number;
  items: { product_name: string; price: number; qty: number }[];
};

const statusLabels: Record<string, string> = {
  menunggu_bayar: "Menunggu pembayaran",
  dibayar: "Dibayar",
  diproses: "Diproses",
  dikirim: "Dikirim",
  selesai: "Selesai",
  batal: "Dibatalkan",
};

export function OrderStatus() {
  const { kode } = useParams<{ kode: string }>();
  const [wa, setWa] = useState("");
  const [order, setOrder] = useState<OrderData | null>(null);
  const [error, setError] = useState("");

  const check = async () => {
    setError("");
    const response = await fetch(
      `/api/orders/${encodeURIComponent(kode)}?wa=${encodeURIComponent(wa)}`,
    );
    if (!response.ok) {
      setOrder(null);
      setError("Pesanan tidak ditemukan. Cek kode dan nomor WA.");
      return;
    }
    setOrder((await response.json()) as OrderData);
  };

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <p className="text-sm text-muted">Kode pesanan</p>
      <p className="mt-1 font-semibold">{kode}</p>
      <label htmlFor="status-wa" className="mt-6 block font-semibold">
        Nomor WhatsApp
      </label>
      <input
        id="status-wa"
        inputMode="tel"
        className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-4"
        value={wa}
        onChange={(event) => setWa(event.target.value)}
        placeholder="081234567890"
      />
      <button
        type="button"
        onClick={check}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-white"
      >
        Cek Status
      </button>
      {error ? <p className="mt-4 text-sm text-accent">{error}</p> : null}
      {order ? (
        <div className="mt-6 border-t border-border pt-6">
          <p className="font-semibold">
            Status: {statusLabels[order.status] ?? order.status}
          </p>
          <p className="mt-2 text-sm text-muted">
            Total: {formatRupiah(order.total)}
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {order.items.map((item, index) => (
              <li key={`${item.product_name}-${index}`} className="flex justify-between gap-4">
                <span className="truncate">
                  {item.product_name} x{item.qty}
                </span>
                <span>{formatRupiah(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
