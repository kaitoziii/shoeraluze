import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tips } from "../../data/tips";
import { productVariants } from "../../data/products";
import { pageMeta, siteUrl } from "../../../lib/seo";
import { PageHeader } from "../../components/PageHeader";
import { JsonLd } from "../../components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tips.map((tip) => ({ slug: tip.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tip = tips.find((item) => item.slug === slug);
  if (!tip) return {};
  return pageMeta({
    title: tip.title,
    description: tip.description,
    path: `/tips/${tip.slug}`,
  });
}

export default async function TipDetailPage({ params }: Props) {
  const { slug } = await params;
  const tip = tips.find((item) => item.slug === slug);
  if (!tip) notFound();
  const product = productVariants.find((item) => item.slug === tip.productSlug);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tip.title,
    description: tip.description,
    keywords: tip.keyword,
    inLanguage: "id",
  };

  return (
    <main className="flex-1">
      <PageHeader eyebrow="Tips" title={tip.title} description={tip.description} />
      <article className="mx-auto max-w-[720px] px-5 pb-16 sm:px-8">
        {tip.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-5 text-base leading-[28px] text-muted">
            {paragraph}
          </p>
        ))}
        {product ? (
          <div className="mt-10 rounded-2xl border border-border bg-surface p-5">
            <h2 className="text-lg font-semibold">Produk terkait</h2>
            <p className="mt-2 text-sm text-muted">{product.name}</p>
            <Link
              href={`/produk/${product.slug}`}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white"
            >
              Lihat Produk
            </Link>
          </div>
        ) : null}
        <nav className="mt-10 text-sm">
          <Link href="/tips" className="font-semibold text-accent">
            ← Kembali ke semua tips
          </Link>
        </nav>
      </article>
      <JsonLd data={article} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Tips", item: `${siteUrl}/tips` },
            { "@type": "ListItem", position: 3, name: tip.title, item: `${siteUrl}/tips/${tip.slug}` },
          ],
        }}
      />
    </main>
  );
}
