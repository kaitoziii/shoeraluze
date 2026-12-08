import type { Metadata } from "next";
import { faqs } from "../data/products";
import { pageMeta, siteUrl } from "../../lib/seo";
import { PageHeader } from "../components/PageHeader";
import { JsonLd } from "../components/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "FAQ Tisu Pembersih Sepatu",
  description:
    "Pertanyaan umum seputar Shoeraluze: berapa kali pakai, bahan sepatu yang cocok, dan cara penggunaannya.",
  path: "/faq",
});

export default function FaqPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Bantuan"
        title="Pertanyaan Umum"
        description="Hal yang paling sering ditanya soal Shoeraluze."
      />
      <div className="mx-auto max-w-[800px] px-5 pb-24 sm:px-8">
        <div className="grid gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="rounded-xl border border-border bg-surface px-5 py-4"
            >
              <summary className="faq-plus flex cursor-pointer items-center justify-between gap-4 font-semibold">
                {faq.question}
              </summary>
              <p className="mt-2 whitespace-pre-line text-sm leading-[22px] text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          Masih punya pertanyaan?{" "}
          <a
            href="https://wa.me/6287784509124"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent"
          >
            Tanya lewat WhatsApp
          </a>
          .
        </p>
      </div>
      <JsonLd data={structuredData} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${siteUrl}/faq` },
          ],
        }}
      />
    </main>
  );
}
