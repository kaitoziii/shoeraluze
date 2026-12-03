export const shopeeUrl = "https://id.shp.ee/zh4agpg1";

export const whatsappUrl = "https://wa.me/6287784509124";

export function whatsappVariantUrl(variantName: string) {
  return `${whatsappUrl}?text=${encodeURIComponent(`Halo Shoeraluze, saya mau pesan ${variantName}`)}`;
}
