import { NextResponse } from "next/server";
import { expireUnpaidOrders } from "../../../../lib/orders-repo";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "CRON_SECRET belum diset." }, { status: 503 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const count = await expireUnpaidOrders();
  return NextResponse.json({ cancelled: count });
}
