import { NextResponse } from "next/server";
import { saveProduct } from "../../../../lib/admin-repo";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    id?: string;
    slug?: string;
    name?: string;
    price?: string;
    stock?: string;
    description?: string;
  };
  if (!body.slug?.trim() || !body.name?.trim() || !body.price?.trim()) {
    return NextResponse.json({ error: "Slug, nama, dan harga wajib diisi." }, { status: 400 });
  }
  try {
    const id = await saveProduct({
      ...(body.id ? { id: body.id } : {}),
      slug: body.slug,
      name: body.name,
      price: body.price,
      stock: body.stock,
      description: body.description,
    });
    return NextResponse.json({ id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gagal menyimpan produk.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
