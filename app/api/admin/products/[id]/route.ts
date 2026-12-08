import { NextResponse } from "next/server";
import { db, hasDatabase } from "../../../../../lib/db";
import { deleteProduct } from "../../../../../lib/admin-repo";

type Props = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Props) {
  const { id } = await params;
  if (!hasDatabase) {
    return NextResponse.json({ error: "DB belum dikonfigurasi." }, { status: 503 });
  }
  const body = (await request.json()) as { isActive?: boolean };
  await db()`UPDATE products SET is_active = ${body.isActive ?? true} WHERE id = ${id}`;
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Props) {
  const { id } = await params;
  try {
    await deleteProduct(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gagal menghapus.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
