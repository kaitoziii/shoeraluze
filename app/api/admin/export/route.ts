import { NextResponse } from "next/server";
import { listOrders } from "../../../../lib/admin-repo";
import { formatRupiah } from "../../../../lib/cart";

export async function GET() {
  const orders = await listOrders();
  const rows = [
    ["Kode", "Nama", "WA", "Status", "Total", "Resi", "Tanggal"],
    ...orders.map((order) => [
      order.code,
      order.customer_name,
      order.customer_wa,
      order.status,
      formatRupiah(Number(order.total)),
      order.tracking_number ?? "",
      String(order.created_at),
    ]),
  ];
  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  return new NextResponse(`\uFEFF${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=pesanan-shoeraluze.csv",
    },
  });
}
