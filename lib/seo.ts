import type { Metadata } from "next";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shoeraluze.com"
).replace(/\/$/, "");

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
};

export function pageMeta({
  title,
  description,
  path = "/",
}: PageMetaInput): Metadata {
  const fullTitle = `${title} | Shoeraluze`.slice(0, 60);
  const url = `${siteUrl}${path}`;
  const image = `${siteUrl}/opengraph-image`;

  return {
    title: fullTitle,
    description: description.slice(0, 160),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Shoeraluze",
      type: "website",
      images: [
        { url: image, width: 1200, height: 630, alt: "Shoeraluze — tisu pembersih sepatu" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
