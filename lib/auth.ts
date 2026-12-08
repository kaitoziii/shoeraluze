import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db, hasDatabase } from "./db";

export const COOKIE_NAME = "shoeraluze_admin";

function secret() {
  const value = process.env.JWT_SECRET;
  if (!value) throw new Error("JWT_SECRET belum dikonfigurasi");
  return new TextEncoder().encode(value);
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createToken(email: string) {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret());
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret());
    return typeof payload.email === "string" ? payload.email : null;
  } catch {
    return null;
  }
}

export async function getAdmin() {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  return token ? verifyToken(token) : null;
}

export async function findAdminByEmail(email: string) {
  if (!hasDatabase) return null;
  const rows = await db()`
    SELECT id, email, password_hash FROM admins WHERE email = ${email} LIMIT 1
  `;
  return rows.length > 0 ? rows[0] : null;
}
