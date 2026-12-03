import Image from "next/image";
import { productVariants } from "../data/products";
import { whatsappVariantUrl } from "../data/links";
import { primaryButton, secondaryButton } from "./button-classes";

export default function Variants() {
  return (
    <section id="varian" className="px-5 py-18 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1080px]">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Varian Produk
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {productVariants.map((variant) => (
            <article
              key={variant.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl bg-background">
                <Image
                  src={variant.image}
                  alt={`Sepatu Shoeraluze - ${variant.name}`}
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-semibold">{variant.name}</h3>
              <p className="text-sm font-semibold text-muted">
                {variant.function}
              </p>
              <p className="text-sm leading-6 text-muted">{variant.description}</p>
              {variant.packaging ? (
                <p className="text-sm text-muted">{variant.packaging}</p>
              ) : null}
              <p className="text-base font-semibold text-foreground">
                {variant.price}
              </p>
              {variant.stock ? (
                <p className="inline-flex w-fit rounded-full bg-accent/10 px-2 py-1 text-xs font-semibold text-accent">
                  {variant.stock}
                </p>
              ) : null}
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                <a
                  href={variant.marketplace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryButton}
                >
                  Order via Shopee
                </a>
                <a
                  href={whatsappVariantUrl(variant.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={secondaryButton}
                >
                  Pesan di WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
