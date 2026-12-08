import type { Metadata } from "next";
import Link from "next/link";
import { tips } from "../data/tips";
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
      <div className="mx-auto grid max-w-[1080px] gap-4 px-5 pb-24 sm:grid-cols-2 sm:px-8">
        {tips.map((tip) => (
          <article key={tip.slug} className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="text-lg font-semibold">
              <Link href={`/tips/${tip.slug}`}>{tip.title}</Link>
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{tip.description}</p>
            <Link
              href={`/tips/${tip.slug}`}
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent"
            >
              Baca artikel
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
