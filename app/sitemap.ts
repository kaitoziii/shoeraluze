import type { MetadataRoute } from "next";
import { getProducts } from "../lib/products-repo";
import { siteUrl } from "../lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const paths = [
    "/",
    "/produk",
    "/tentang",
    "/cara-pakai",
    "/faq",
    "/tips",
    "/kebijakan-privasi",
    ...products.map((variant) => `/produk/${variant.slug}`),
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
