import { NextResponse } from "next/server";
import { getOrderByCode } from "../../../../lib/orders-repo";

type Props = { params: Promise<{ kode: string }> };

export async function GET(request: Request, { params }: Props) {
  const { kode } = await params;
  const wa = new URL(request.url).searchParams.get("wa") ?? "";
  if (!wa) {
    return NextResponse.json({ error: "Nomor WA wajib diisi." }, { status: 400 });
  }

  const order = await getOrderByCode(kode, wa);
  if (!order) {
    return NextResponse.json(
      { error: "Pesanan tidak ditemukan. Cek kode dan nomor WA." },
      { status: 404 },
    );
  }

  return NextResponse.json({
    code: order.code,
    status: order.status,
    total: order.total,
    items: order.items,
  });
}
