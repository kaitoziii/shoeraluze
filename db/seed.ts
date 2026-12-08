import { productVariants } from "../app/data/products";
import { db } from "../lib/db";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL belum diset.");
  process.exit(1);
}

for (const variant of productVariants) {
  await db()`
    INSERT INTO products (id, slug, name, "function", description, packaging, price, image, marketplace, stock)
    VALUES (
      ${variant.id}, ${variant.slug}, ${variant.name}, ${variant.function},
      ${variant.description}, ${variant.packaging}, ${variant.price},
      ${variant.image}, ${variant.marketplace}, ${variant.stock ?? null}
    )
    ON CONFLICT (id) DO UPDATE SET
      slug = EXCLUDED.slug,
      name = EXCLUDED.name,
      "function" = EXCLUDED."function",
      description = EXCLUDED.description,
      packaging = EXCLUDED.packaging,
      price = EXCLUDED.price,
      image = EXCLUDED.image,
      marketplace = EXCLUDED.marketplace,
      stock = EXCLUDED.stock
  `;
}

console.log(`Seed selesai: ${productVariants.length} produk.`);
await db().end();
