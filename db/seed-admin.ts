import { db } from "../lib/db";
import { hashPassword } from "../lib/auth";

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!process.env.DATABASE_URL || !email || !password) {
  console.error("Butuh DATABASE_URL, ADMIN_EMAIL, dan ADMIN_PASSWORD.");
  process.exit(1);
}

const hash = await hashPassword(password);
await db()`
  INSERT INTO admins (email, password_hash)
  VALUES (${email}, ${hash})
  ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash
`;
console.log(`Admin ${email} siap.`);
await db().end();
