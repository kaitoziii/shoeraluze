import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getProducts } from "../../lib/products-repo";
import { pageMeta, siteUrl } from "../../lib/seo";
import { PageHeader } from "../components/PageHeader";
import { JsonLd } from "../components/JsonLd";
import { AddToCartButton } from "../components/AddToCartButton";

export const metadata: Metadata = pageMeta({
  title: "Katalog Tisu Pembersih Sepatu",
  description:
    "Lihat semua varian Shoeraluze: ekstrak sereh, aroma rosemary, dan ekstrak kulit jeruk. Tisu sepatu praktis tanpa air dan sikat.",
  path: "/produk",
});

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Produk", item: `${siteUrl}/produk` },
  ],
};

export default async function ProdukPage() {
  const products = await getProducts();
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Katalog"
        title="Semua Varian Shoeraluze"
        description="Pilih varian yang paling cocok untuk sepatu kamu."
      />
      <div className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-[1080px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((variant) => (
            <article
              key={variant.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5"
            >
              <Link
                href={`/produk/${variant.slug}`}
                className="relative block aspect-square overflow-hidden rounded-xl bg-background"
              >
                <Image
                  src={variant.image}
                  alt={`Foto kemasan ${variant.name}`}
                  fill
                  className="object-contain"
                />
              </Link>
              <h2 className="text-lg font-semibold">
                <Link href={`/produk/${variant.slug}`}>{variant.name}</Link>
              </h2>
              <p className="text-sm leading-6 text-muted">{variant.function}</p>
              <p className="text-base font-semibold">{variant.price}</p>
              <AddToCartButton variant={variant} />
              <Link
                href={`/produk/${variant.slug}`}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-background px-5 text-sm font-semibold"
              >
                Lihat Detail
              </Link>
            </article>
          ))}
        </div>
      </div>
      <JsonLd data={breadcrumb} />
    </main>
  );
}
