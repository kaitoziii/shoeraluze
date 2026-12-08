import { db, hasDatabase } from "./db";

export type AdminOrder = {
  id: string;
  code: string;
  customer_name: string;
  customer_wa: string;
  status: string;
  total: number;
  tracking_number: string | null;
  created_at: string;
};

export type AdminProduct = {
  id: string;
  slug: string;
  name: string;
  price: string;
  stock: string | null;
  is_active: boolean;
};

export async function listOrders(status?: string, date?: string) {
  if (!hasDatabase) return [] as AdminOrder[];
  const rows = await db()`
    SELECT id, code, customer_name, customer_wa, status, total,
           tracking_number, created_at
    FROM orders
    WHERE (${status ?? null}::text IS NULL OR status = ${status ?? null})
      AND (${date ?? null}::date IS NULL OR created_at::date = ${date ?? null}::date)
    ORDER BY created_at DESC
    LIMIT 200
  `;
  return rows.map((row) => ({
    id: String(row.id),
    code: String(row.code),
    customer_name: String(row.customer_name),
    customer_wa: String(row.customer_wa),
    status: String(row.status),
    total: Number(row.total),
    tracking_number: row.tracking_number ? String(row.tracking_number) : null,
    created_at: String(row.created_at),
  }));
}

export async function updateOrderAdmin(
  code: string,
  status: string,
  tracking: string,
) {
  if (!hasDatabase) return;
  await db()`
    UPDATE orders
    SET status = ${status}, tracking_number = ${tracking || null}
    WHERE code = ${code}
  `;
}

export async function listAdminProducts() {
  if (!hasDatabase) return [] as AdminProduct[];
  const rows = await db()`
    SELECT id, slug, name, price, stock, is_active
    FROM products ORDER BY name ASC
  `;
  return rows.map((row) => ({
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    price: String(row.price),
    stock: row.stock ? String(row.stock) : null,
    is_active: Boolean(row.is_active),
  }));
}

export async function saveProduct(input: {
  id?: string;
  slug: string;
  name: string;
  price: string;
  stock?: string;
  description?: string;
}) {
  if (!hasDatabase) throw new Error("DATABASE_URL belum dikonfigurasi");
  if (input.id) {
    await db()`
      UPDATE products
      SET slug = ${input.slug}, name = ${input.name}, price = ${input.price},
          stock = ${input.stock ?? null}, description = ${input.description ?? ""}
      WHERE id = ${input.id}
    `;
    return input.id;
  }
  const rows = await db()`
    INSERT INTO products (id, slug, name, "function", description, price, image, stock)
    VALUES (${input.slug}, ${input.slug}, ${input.name}, '', ${input.description ?? ""},
            ${input.price}, '', ${input.stock ?? null})
    RETURNING id
  `;
  return String(rows[0].id);
}

export async function deleteProduct(id: string) {
  if (!hasDatabase) throw new Error("DATABASE_URL belum dikonfigurasi");
  await db()`DELETE FROM products WHERE id = ${id}`;
}

export async function salesSummary() {
  if (!hasDatabase) return { today: 0, month: 0, orders: 0 };
  const rows = await db()`
    SELECT
      COALESCE(SUM(total) FILTER (WHERE created_at::date = CURRENT_DATE), 0) AS today,
      COALESCE(SUM(total) FILTER (WHERE created_at >= date_trunc('month', CURRENT_DATE)), 0) AS month,
      COUNT(*)::int AS orders
    FROM orders
    WHERE status <> 'batal'
  `;
  return {
    today: Number(rows[0].today),
    month: Number(rows[0].month),
    orders: Number(rows[0].orders),
  };
}
