import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";
import { PageHeader } from "../components/PageHeader";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = pageMeta({
  title: "Checkout Pesanan",
  description: "Isi data pembeli dan kirim ringkasan pesanan lewat WhatsApp.",
  path: "/checkout",
});

export default function CheckoutPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Checkout"
        title="Data Pembeli"
        description="Periksa kembali pesanan sebelum dikirim."
      />
      <div className="mx-auto max-w-[1080px] px-5 pb-24 sm:px-8">
        <CheckoutForm />
      </div>
    </main>
  );
}
