import { productVariants, type ProductVariant } from "../app/data/products";
import { db, hasDatabase } from "./db";

type ProductRow = {
  id: string;
  slug: string;
  name: string;
  function: string;
  description: string;
  packaging: string;
  price: string;
  image: string;
  marketplace: string;
  stock: string | null;
};

function toVariant(row: ProductRow): ProductVariant {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    function: row.function,
    description: row.description,
    packaging: row.packaging,
    price: row.price,
    image: row.image,
    marketplace: row.marketplace,
    ...(row.stock ? { stock: row.stock } : {}),
  };
}

export async function getProducts(): Promise<ProductVariant[]> {
  if (!hasDatabase) return productVariants;
  try {
    const rows = await db()<ProductRow[]>`
      SELECT id, slug, name, "function", description, packaging, price,
             image, marketplace, stock
      FROM products
      WHERE is_active = true
      ORDER BY name ASC
    `;
    return rows.length > 0 ? rows.map(toVariant) : productVariants;
  } catch {
    return productVariants;
  }
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductVariant | null> {
  if (!hasDatabase) {
    return productVariants.find((variant) => variant.slug === slug) ?? null;
  }
  try {
    const rows = await db()<ProductRow[]>`
      SELECT id, slug, name, "function", description, packaging, price,
             image, marketplace, stock
      FROM products
      WHERE slug = ${slug} AND is_active = true
      LIMIT 1
    `;
    return rows.length > 0 ? toVariant(rows[0]) : null;
  } catch {
    return productVariants.find((variant) => variant.slug === slug) ?? null;
  }
}
