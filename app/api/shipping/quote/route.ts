import { NextResponse } from "next/server";
import { getShippingQuotes, shippingConfigured } from "../../../../lib/shipping";

export async function POST(request: Request) {
  let destination = "";
  try {
    const body = (await request.json()) as { destination?: string };
    destination = (body.destination ?? "").trim();
  } catch {
    return NextResponse.json({ error: "Format tidak valid." }, { status: 400 });
  }

  if (!destination) {
    return NextResponse.json(
      { error: "Kecamatan/kota wajib diisi." },
      { status: 400 },
    );
  }

  if (!shippingConfigured) {
    return NextResponse.json({
      options: [],
      message: "Ongkir otomatis belum tersedia. Pilih ambil langsung atau kirim manual.",
    });
  }

  try {
    const options = await getShippingQuotes(destination);
    return NextResponse.json({ options });
  } catch {
    return NextResponse.json({
      options: [],
      message: "Gagal mengambil ongkir. Coba lagi atau pilih ambil langsung.",
    });
  }
}
