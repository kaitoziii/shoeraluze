import { NextResponse } from "next/server";
import { listOrders, updateOrderAdmin } from "../../../../lib/admin-repo";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const orders = await listOrders(
    url.searchParams.get("status") ?? undefined,
    url.searchParams.get("date") ?? undefined,
  );
  return NextResponse.json({ orders });
}

export async function PATCH(request: Request) {
  const body = (await request.json()) as {
    code?: string;
    status?: string;
    tracking?: string;
  };
  if (!body.code || !body.status) {
    return NextResponse.json({ error: "Data tidak lengkap." }, { status: 400 });
  }
  await updateOrderAdmin(body.code, body.status, body.tracking ?? "");
  return NextResponse.json({ ok: true });
}
