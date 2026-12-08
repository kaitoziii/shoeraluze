import { whatsappUrl } from "../app/data/links";
import { formatRupiah, subtotalOf, type CartItem } from "./cart";

export type CheckoutInput = {
  code: string;
  name: string;
  wa: string;
  address: string;
  city: string;
  note: string;
  shipping: "kirim" | "ambil";
  shippingCost?: number;
};

export function buildWaMessage(items: CartItem[], input: CheckoutInput) {
  const lines = [
    "Halo Shoeraluze, saya mau pesan:",
    `Kode: ${input.code}`,
    "",
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.name} x${item.qty} — ${formatRupiah(item.price * item.qty)}`,
    ),
    `Subtotal: ${formatRupiah(subtotalOf(items))}`,
    ...(input.shippingCost
      ? [
          `Ongkir: ${formatRupiah(input.shippingCost)}`,
          `Total: ${formatRupiah(subtotalOf(items) + input.shippingCost)}`,
        ]
      : []),
    "",
    `Nama: ${input.name}`,
    `WA: ${input.wa}`,
    `Alamat: ${input.shipping === "kirim" ? `${input.address}, ${input.city}` : "Ambil langsung"}`,
    `Pengiriman: ${input.shipping === "kirim" ? "Kirim" : "Ambil langsung"}`,
    `Catatan: ${input.note || "-"}`,
  ];

  return lines.join("\n");
}

export function waOrderUrl(message: string) {
  return `${whatsappUrl}?text=${encodeURIComponent(message)}`;
}
