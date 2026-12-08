import type { MetadataRoute } from "next";
import { productVariants } from "./data/products";
import { siteUrl } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/produk",
    "/tentang",
    "/cara-pakai",
    "/faq",
    "/tips",
    "/kebijakan-privasi",
    ...productVariants.map((variant) => `/produk/${variant.slug}`),
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
