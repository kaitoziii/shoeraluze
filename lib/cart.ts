export type CartItem = {
  slug: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

export function parsePrice(label: string) {
  return Number(label.replace(/[^0-9]/g, ""));
}

export function formatRupiah(value: number) {
  return `Rp${new Intl.NumberFormat("id-ID").format(value)}`;
}

export function subtotalOf(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.qty, 0);
}
