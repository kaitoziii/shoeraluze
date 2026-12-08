import type { Metadata } from "next";
import { Suspense } from "react";
import { pageMeta } from "../../../lib/seo";
import { PageHeader } from "../../components/PageHeader";
import { OrderStatus } from "./order-status";

export const metadata: Metadata = pageMeta({
  title: "Status Pesanan",
  description: "Cek status pesanan Shoeraluze dengan kode pesanan dan nomor WhatsApp.",
  path: "/pesanan",
});

export default function StatusPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Pesanan"
        title="Status Pesanan"
        description="Masukkan nomor WhatsApp yang dipakai saat checkout."
      />
      <div className="mx-auto max-w-[720px] px-5 pb-24 sm:px-8">
        <Suspense fallback={<p className="text-muted">Memuat status pesanan...</p>}>
          <OrderStatus />
        </Suspense>
      </div>
    </main>
  );
}
