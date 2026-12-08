import { createHmac } from "node:crypto";

const serverKey = process.env.MIDTRANS_SERVER_KEY;
export const midtransConfigured = Boolean(serverKey);

type SnapPayload = {
  transaction_details: { order_id: string; gross_amount: number };
  customer_details: { first_name: string; phone: string; email?: string };
};

export async function createSnapToken(input: {
  code: string;
  grossAmount: number;
  name: string;
  phone: string;
}) {
  if (!serverKey) throw new Error("MIDTRANS_SERVER_KEY belum dikonfigurasi");

  const payload: SnapPayload = {
    transaction_details: {
      order_id: input.code,
      gross_amount: input.grossAmount,
    },
    customer_details: { first_name: input.name, phone: input.phone },
  };

  const response = await fetch("https://api.snap.midtrans.com/v2/charge", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Basic ${Buffer.from(`${serverKey}:`).toString("base64")}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Gagal membuat token pembayaran (${response.status})`);
  }

  const data = (await response.json()) as { token?: string };
  if (!data.token) throw new Error("Token pembayaran tidak diterima");
  return data.token;
}

export function verifyMidtransSignature(input: {
  order_id: string;
  status_code: string;
  gross_amount: string;
  signature_key?: string;
}) {
  if (!serverKey || !input.signature_key) return false;
  const expected = createHmac("sha512", serverKey)
    .update(`${input.order_id}${input.status_code}${input.gross_amount}`)
    .digest("hex");
  return expected === input.signature_key;
}
