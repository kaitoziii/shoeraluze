import { db, hasDatabase } from "./db";
import { createOrderCode } from "./order-code";

export type OrderItemInput = {
  slug: string;
  name: string;
  price: number;
  qty: number;
};

export type OrderInput = {
  items: OrderItemInput[];
  customerName: string;
  customerWa: string;
  address: string;
  district: string;
  city: string;
  shippingMethod: "kirim" | "ambil";
  shippingCost: number;
};

export type OrderRecord = {
  id: string;
  code: string;
  status: string;
  subtotal: number;
  total: number;
  shipping_cost: number;
  customer_name: string;
  customer_wa: string;
  items: { product_name: string; price: number; qty: number }[];
};

export function normalizeWa(value: string) {
  const digits = value.replace(/[^0-9]/g, "");
  return digits.startsWith("62") ? digits : `62${digits.replace(/^0/, "")}`;
}

export type CreatedOrder = {
  id: string;
  code: string;
  status: string;
  subtotal: number;
  total: number;
  grossAmount: number;
};

export async function createOrder(input: OrderInput): Promise<CreatedOrder> {
  if (!hasDatabase) throw new Error("DATABASE_URL belum dikonfigurasi");
  const code = createOrderCode();
  const subtotal = input.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const total = subtotal + input.shippingCost;

  const rows = await db()`
    INSERT INTO orders (
      code, customer_name, customer_wa, address, district, city,
      shipping_method, shipping_cost, subtotal, total, status
    ) VALUES (
      ${code}, ${input.customerName}, ${normalizeWa(input.customerWa)},
      ${input.address}, ${input.district}, ${input.city},
      ${input.shippingMethod}, ${input.shippingCost}, ${subtotal}, ${total},
      'menunggu_bayar'
    )
    RETURNING id, code, status, subtotal, total
  `;

  const orderId = rows[0].id as string;
  for (const item of input.items) {
    await db()`
      INSERT INTO order_items (order_id, product_id, product_name, price, qty)
      VALUES (${orderId}, ${item.slug}, ${item.name}, ${item.price}, ${item.qty})
    `;
  }

  return {
    id: String(rows[0].id),
    code: String(rows[0].code),
    status: String(rows[0].status),
    subtotal,
    total,
    grossAmount: total,
  };
}

export async function getOrderByCode(
  code: string,
  wa: string,
): Promise<OrderRecord | null> {
  if (!hasDatabase) return null;
  const rows = await db()`
    SELECT id, code, status, subtotal, total, shipping_cost,
           customer_name, customer_wa
    FROM orders
    WHERE code = ${code} AND customer_wa = ${normalizeWa(wa)}
    LIMIT 1
  `;
  if (rows.length === 0) return null;

  const items = await db()`
    SELECT product_name, price, qty FROM order_items WHERE order_id = ${rows[0].id}
  `;
  const row = rows[0];
  return {
    id: String(row.id),
    code: String(row.code),
    status: String(row.status),
    subtotal: Number(row.subtotal),
    total: Number(row.total),
    shipping_cost: Number(row.shipping_cost),
    customer_name: String(row.customer_name),
    customer_wa: String(row.customer_wa),
    items: items.map((item) => ({
      product_name: String(item.product_name),
      price: Number(item.price),
      qty: Number(item.qty),
    })),
  };
}

export async function updateOrderStatus(
  code: string,
  status: string,
  paymentRef?: string,
) {
  if (!hasDatabase) return;
  await db()`
    UPDATE orders
    SET status = ${status},
        payment_ref = ${paymentRef ?? null},
        paid_at = ${status === "dibayar" ? new Date() : null}
    WHERE code = ${code}
  `;
}

export async function expireUnpaidOrders() {
  if (!hasDatabase) return 0;
  const rows = await db()`
    UPDATE orders
    SET status = 'batal'
    WHERE status = 'menunggu_bayar'
      AND created_at < now() - interval '24 hours'
    RETURNING code
  `;
  return rows.length;
}
