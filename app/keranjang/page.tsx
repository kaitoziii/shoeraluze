import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";
import { PageHeader } from "../components/PageHeader";
import { CartView } from "./cart-view";

export const metadata: Metadata = pageMeta({
  title: "Keranjang Pesanan",
  description: "Periksa item Shoeraluze yang mau kamu pesan.",
  path: "/keranjang",
});

export default function KeranjangPage() {
  return (
    <main className="flex-1">
      <PageHeader eyebrow="Pesanan" title="Keranjang" />
      <div className="mx-auto max-w-[1080px] px-5 pb-24 sm:px-8">
        <CartView />
      </div>
    </main>
  );
}
