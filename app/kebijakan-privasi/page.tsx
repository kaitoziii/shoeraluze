import type { Metadata } from "next";
import { privacyText } from "../data/content";
import { pageMeta } from "../../lib/seo";
import { PageHeader } from "../components/PageHeader";

export const metadata: Metadata = pageMeta({
  title: "Kebijakan Privasi",
  description:
    "Bagaimana Shoeraluze menggunakan data pembeli untuk memproses dan mengirim pesanan.",
  path: "/kebijakan-privasi",
});

export default function PrivasiPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Privasi"
        title="Kebijakan Privasi"
        description="Data pembeli hanya dipakai untuk kebutuhan pesanan."
      />
      <div className="mx-auto max-w-[720px] px-5 pb-24 sm:px-8">
        {privacyText.map((paragraph) => (
          <p key={paragraph} className="mt-4 text-base leading-[28px] text-muted">
            {paragraph}
          </p>
        ))}
      </div>
    </main>
  );
}
