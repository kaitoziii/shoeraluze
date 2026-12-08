import { NextResponse } from "next/server";
import { findAdminByEmail, verifyPassword, createToken, COOKIE_NAME } from "../../../../lib/auth";

export async function POST(request: Request) {
  let email = "";
  let password = "";
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    email = body.email ?? "";
    password = body.password ?? "";
  } catch {
    return NextResponse.json({ error: "Format tidak valid." }, { status: 400 });
  }

  try {
    const admin = await findAdminByEmail(email);
    if (!admin || !(await verifyPassword(password, String(admin.password_hash)))) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 },
      );
    }
    const token = await createToken(email);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login gagal.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
