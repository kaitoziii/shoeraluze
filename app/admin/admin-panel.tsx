"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatRupiah } from "../../lib/cart";
import type { AdminOrder, AdminProduct } from "../../lib/admin-repo";

type Props = {
  orders: AdminOrder[];
  products: AdminProduct[];
  summary: { today: number; month: number; orders: number };
};

const statuses = [
  "menunggu_bayar",
  "dibayar",
  "diproses",
  "dikirim",
  "selesai",
  "batal",
];

export function AdminPanel({ orders, products, summary }: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<"orders" | "products" | "summary">("orders");
  const [rows, setRows] = useState(orders);
  const [filter, setFilter] = useState({ status: "", date: "" });
  const [drafts, setDrafts] = useState<Record<string, { status: string; tracking: string }>>({});
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ id: "", slug: "", name: "", price: "", stock: "", description: "" });

  const loadOrders = async () => {
    const query = new URLSearchParams();
    if (filter.status) query.set("status", filter.status);
    if (filter.date) query.set("date", filter.date);
    const response = await fetch(`/api/admin/orders?${query.toString()}`);
    const data = (await response.json()) as { orders: AdminOrder[] };
    setRows(data.orders);
  };

  const saveOrder = async (order: AdminOrder) => {
    const draft = drafts[order.code] ?? {
      status: order.status,
      tracking: order.tracking_number ?? "",
    };
    const response = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: order.code, ...draft }),
    });
    setMessage(response.ok ? `${order.code} diperbarui.` : "Gagal memperbarui.");
    router.refresh();
  };

  const saveProduct = async () => {
    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = (await response.json()) as { error?: string };
    setMessage(data.error ?? "Produk disimpan.");
    if (response.ok) {
      setForm({ id: "", slug: "", name: "", price: "", stock: "", description: "" });
      router.refresh();
    }
  };

  const removeProduct = async (id: string) => {
    const response = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setMessage(response.ok ? "Produk dihapus." : "Gagal menghapus produk.");
    router.refresh();
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-2">
        {(["orders", "products", "summary"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
              tab === item ? "bg-accent text-white" : "border border-border bg-background"
            }`}
          >
            {item === "orders" ? "Pesanan" : item === "products" ? "Produk" : "Ringkasan"}
          </button>
        ))}
        <a
          href="/api/admin/export"
          className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-4 text-sm font-semibold"
        >
          Ekspor CSV
        </a>
        <button
          type="button"
          onClick={logout}
          className="ml-auto min-h-11 rounded-full px-4 text-sm font-semibold text-accent"
        >
          Keluar
        </button>
      </div>
      {message ? <p className="mt-4 text-sm text-muted">{message}</p> : null}

      {tab === "orders" ? (
        <section className="mt-8 grid gap-4">
          <div className="flex flex-wrap gap-2">
            <select
              className="min-h-11 rounded-xl border border-border bg-background px-3"
              value={filter.status}
              onChange={(event) => setFilter({ ...filter, status: event.target.value })}
            >
              <option value="">Semua status</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <input
              type="date"
              className="min-h-11 rounded-xl border border-border bg-background px-3"
              value={filter.date}
              onChange={(event) => setFilter({ ...filter, date: event.target.value })}
            />
            <button
              type="button"
              onClick={loadOrders}
              className="min-h-11 rounded-xl bg-foreground px-4 text-sm font-semibold text-background"
            >
              Filter
            </button>
          </div>
          {rows.length === 0 ? <p className="text-muted">Belum ada pesanan.</p> : null}
          {rows.map((order) => {
            const draft = drafts[order.code] ?? {
              status: order.status,
              tracking: order.tracking_number ?? "",
            };
            return (
              <div key={order.code} className="rounded-2xl border border-border bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold">{order.code}</p>
                  <p className="text-sm text-muted">
                    {order.customer_name} — {formatRupiah(Number(order.total))}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <select
                    className="min-h-11 rounded-xl border border-border bg-background px-3"
                    value={draft.status}
                    onChange={(event) =>
                      setDrafts({ ...drafts, [order.code]: { ...draft, status: event.target.value } })
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  <input
                    className="min-h-11 flex-1 rounded-xl border border-border bg-background px-3"
                    placeholder="Nomor resi"
                    value={draft.tracking}
                    onChange={(event) =>
                      setDrafts({ ...drafts, [order.code]: { ...draft, tracking: event.target.value } })
                    }
                  />
                  <button
                    type="button"
                    onClick={() => saveOrder(order)}
                    className="min-h-11 rounded-xl bg-accent px-4 text-sm font-semibold text-white"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      ) : null}

      {tab === "products" ? (
        <section className="mt-8 grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-3">
            {products.map((product) => (
              <div key={product.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{product.name}</p>
                  <p className="text-sm text-muted">
                    {product.price} · {product.stock ?? "-"} · {product.is_active ? "aktif" : "nonaktif"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      id: product.id,
                      slug: product.slug,
                      name: product.name,
                      price: product.price,
                      stock: product.stock ?? "",
                      description: "",
                    })
                  }
                  className="min-h-11 rounded-xl border border-border bg-background px-3 text-sm"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => removeProduct(product.id)}
                  className="min-h-11 rounded-xl px-3 text-sm font-semibold text-accent"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <div className="h-fit rounded-2xl border border-border bg-surface p-5">
            <h2 className="text-lg font-semibold">
              {form.id ? "Edit produk" : "Tambah produk"}
            </h2>
            <div className="mt-4 grid gap-3">
              {([
                ["slug", "Slug"],
                ["name", "Nama"],
                ["price", "Harga"],
                ["stock", "Stok"],
              ] as const).map(([field, label]) => (
                <div key={field}>
                  <label htmlFor={`product-${field}`} className="text-sm font-semibold">{label}</label>
                  <input
                    id={`product-${field}`}
                    className="mt-1 min-h-11 w-full rounded-xl border border-border bg-background px-3"
                    value={form[field]}
                    onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={saveProduct}
                className="min-h-11 rounded-full bg-accent px-4 text-sm font-semibold text-white"
              >
                Simpan Produk
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {tab === "summary" ? (
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm text-muted">Penjualan hari ini</p>
            <p className="mt-2 text-2xl font-bold">{formatRupiah(summary.today)}</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm text-muted">Penjualan bulan ini</p>
            <p className="mt-2 text-2xl font-bold">{formatRupiah(summary.month)}</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm text-muted">Total pesanan</p>
            <p className="mt-2 text-2xl font-bold">{summary.orders}</p>
          </div>
        </section>
      ) : null}
    </div>
  );
}
