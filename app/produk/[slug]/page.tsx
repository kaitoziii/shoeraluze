import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productVariants } from "../../data/products";
import { getProductBySlug } from "../../../lib/products-repo";
import { shopeeUrl, whatsappVariantUrl } from "../../data/links";
import { pageMeta, siteUrl } from "../../../lib/seo";
import { JsonLd } from "../../components/JsonLd";
import { AddToCartButton } from "../../components/AddToCartButton";
import { TrackEvent } from "../../components/TrackEvent";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return productVariants.map((variant) => ({ slug: variant.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const variant = (await getProductBySlug(slug)) ?? undefined;
  if (!variant) return {};

  return pageMeta({
    title: variant.name,
    description: `${variant.function}. ${variant.description.slice(0, 120)}`,
    path: `/produk/${variant.slug}`,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const variant = await getProductBySlug(slug);
  if (!variant) notFound();

  const price = Number(variant.price.replace(/[^0-9]/g, ""));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: variant.name,
    description: variant.description,
    image: [`${siteUrl}${variant.image}`],
    brand: { "@type": "Brand", name: "Shoeraluze" },
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: "IDR",
      availability: variant.stock
        ? "https://schema.org/InStock"
        : "https://schema.org/InStock",
      url: `${siteUrl}/produk/${variant.slug}`,
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Produk", item: `${siteUrl}/produk` },
      {
        "@type": "ListItem",
        position: 3,
        name: variant.name,
        item: `${siteUrl}/produk/${variant.slug}`,
      },
    ],
  };

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-[1080px] px-5 py-16 sm:px-8">
        <nav className="text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link> / <Link href="/produk">Produk</Link> /{" "}
          <span className="text-foreground">{variant.name}</span>
        </nav>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
            <Image
              src={variant.image}
              alt={`Foto kemasan ${variant.name}`}
              fill
              priority
              className="object-contain"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{variant.name}</h1>
            <p className="mt-3 text-base leading-7 text-muted">{variant.function}</p>
            <p className="mt-6 text-2xl font-bold">{variant.price}</p>
            {variant.stock ? (
              <p className="mt-2 text-sm font-semibold text-accent">{variant.stock}</p>
            ) : null}
            <p className="mt-6 text-base leading-7 text-muted">
              {variant.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <AddToCartButton variant={variant} />
              <a
                href={whatsappVariantUrl(variant.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white"
              >
                Pesan di WhatsApp
              </a>
              <a
                href={shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-5 text-sm font-semibold"
              >
                Order via Shopee
              </a>
            </div>
          </div>
        </div>
      </div>
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumb} />
      <TrackEvent
        event="view_item"
        params={{ item_id: variant.slug, value: price }}
      />
    </main>
  );
}
