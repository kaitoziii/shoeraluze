import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "../../lib/seo";
import { PageHeader } from "../components/PageHeader";

export const metadata: Metadata = pageMeta({
  title: "Tips Perawatan Sepatu",
  description:
    "Tips merawat dan membersihkan sepatu agar tetap rapi, praktis, tanpa air dan sikat.",
  path: "/tips",
});

export default function TipsPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Tips"
        title="Tips Perawatan Sepatu"
        description="Panduan singkat merawat sepatu kesayangan kamu."
      />
      <div className="mx-auto max-w-[800px] px-5 pb-24 sm:px-8">
        <p className="text-base leading-7 text-muted">
          Artikel perawatan sepatu akan segera tersedia. Sementara itu, lihat{" "}
          <Link href="/cara-pakai" className="font-semibold text-accent">
            cara pakai Shoeraluze
          </Link>{" "}
          dan{" "}
          <Link href="/produk" className="font-semibold text-accent">
            varian produk
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
