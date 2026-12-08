import { NextResponse } from "next/server";
import { createOrder, type OrderInput } from "../../../lib/orders-repo";
import { createSnapToken, midtransConfigured } from "../../../lib/midtrans";

const attempts = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.reset) {
    attempts.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 10;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Terlalu banyak percobaan." }, { status: 429 });
  }

  let body: OrderInput;
  try {
    body = (await request.json()) as OrderInput;
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }

  const wa = (body.customerWa ?? "").replace(/[^0-9]/g, "");
  if (
    !body.items?.length ||
    !body.customerName?.trim() ||
    !/^(08[0-9]{8,11}|628[0-9]{8,11})$/.test(wa) ||
    !["kirim", "ambil"].includes(body.shippingMethod)
  ) {
    return NextResponse.json(
      { error: "Lengkapi data pesanan dengan benar." },
      { status: 400 },
    );
  }

  try {
    const order = await createOrder(body);
    if (!midtransConfigured) {
      return NextResponse.json(
        {
          error:
            "Pembayaran online belum dikonfigurasi. Gunakan tombol Pesan via WhatsApp.",
          code: order.code,
        },
        { status: 503 },
      );
    }
    const token = await createSnapToken({
      code: order.code,
      grossAmount: order.grossAmount,
      name: body.customerName,
      phone: wa,
    });
    return NextResponse.json({ code: order.code, token });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gagal membuat pesanan.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
