const apiKey = process.env.BITESHIP_API_KEY;
const originId = process.env.BITESHIP_ORIGIN_ID;

export const shippingConfigured = Boolean(apiKey && originId);

export type ShippingOption = {
  courier: string;
  service: string;
  cost: number;
  eta: string | null;
};

export async function getShippingQuotes(destination: string): Promise<ShippingOption[]> {
  if (!shippingConfigured || !apiKey || !originId) return [];

  const response = await fetch("https://api.biteship.com/v1/rates/couriers", {
    method: "POST",
    headers: {
      Authorization: apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      origin: originId,
      destination,
      weight: 1000,
      couriers: "jne,jnt,tiki,pos,anteraja,sicepat",
    }),
  });

  if (!response.ok) return [];
  const data = (await response.json()) as {
    prices?: {
      courier?: { name?: string };
      service?: string;
      price?: number;
      estimation?: { date?: string } | null;
    }[];
  };

  return (data.prices ?? []).map((item) => ({
    courier: item.courier?.name ?? "Kurir",
    service: item.service ?? "Reguler",
    cost: Number(item.price ?? 0),
    eta: item.estimation?.date ?? null,
  }));
}
