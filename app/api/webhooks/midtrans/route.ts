import { NextResponse } from "next/server";
import { verifyMidtransSignature } from "../../../../lib/midtrans";
import { updateOrderStatus } from "../../../../lib/orders-repo";

type WebhookPayload = {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  transaction_status?: string;
  signature_key?: string;
  fraud_status?: string;
};

export async function POST(request: Request) {
  let payload: WebhookPayload;
  try {
    payload = (await request.json()) as WebhookPayload;
  } catch {
    return NextResponse.json({ error: "Format tidak valid." }, { status: 400 });
  }

  if (
    !payload.order_id ||
    !verifyMidtransSignature({
      order_id: payload.order_id,
      status_code: payload.status_code ?? "",
      gross_amount: payload.gross_amount ?? "",
      signature_key: payload.signature_key,
    })
  ) {
    return NextResponse.json({ error: "Signature tidak valid." }, { status: 401 });
  }

  const status = payload.transaction_status;
  let nextStatus: string | null = null;
  if (status === "capture" || status === "settlement") {
    nextStatus = payload.fraud_status === "challenge" ? null : "dibayar";
  } else if (status === "pending") {
    nextStatus = "menunggu_bayar";
  } else if (["expire", "cancel", "deny"].includes(status ?? "")) {
    nextStatus = "batal";
  }

  if (nextStatus) {
    await updateOrderStatus(payload.order_id, nextStatus, payload.order_id);
  }
  return NextResponse.json({ ok: true });
}
