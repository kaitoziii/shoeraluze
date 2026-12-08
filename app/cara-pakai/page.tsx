import type { Metadata } from "next";
import { howToSteps } from "../data/content";
import { pageMeta, siteUrl } from "../../lib/seo";
import { PageHeader } from "../components/PageHeader";
import { JsonLd } from "../components/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Cara Pakai Tisu Pembersih Sepatu",
  description:
    "Panduan membersihkan sepatu dengan Shoeraluze: buka kemasan, ambil tisu, usap sepatu, dan diamkan sebentar tanpa dibilas.",
  path: "/cara-pakai",
});

export default function CaraPakaiPage() {
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Cara membersihkan sepatu dengan Shoeraluze",
    step: howToSteps.map((step) => ({
      "@type": "HowToStep",
      name: step.title,
      text: step.description,
    })),
  };

  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Panduan"
        title="Cara Pakai Shoeraluze"
        description="Tiga langkah sederhana, tanpa air dan tanpa sikat."
      />
      <ol className="mx-auto grid max-w-[1080px] gap-4 px-5 pb-24 sm:grid-cols-3 sm:px-8">
        {howToSteps.map((step) => (
          <li
            key={step.id}
            className="flex gap-4 rounded-2xl border border-border bg-surface p-5"
          >
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-bold text-background">
              {step.id}
            </span>
            <div>
              <h2 className="text-lg font-semibold">{step.title}</h2>
              <p className="mt-1 text-sm leading-6 text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <JsonLd data={howTo} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Cara Pakai", item: `${siteUrl}/cara-pakai` },
          ],
        }}
      />
    </main>
  );
}
