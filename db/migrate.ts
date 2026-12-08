import { readFileSync } from "node:fs";
import { join } from "node:path";
import { db } from "../lib/db";

const sql = readFileSync(
  join(process.cwd(), "db", "migrations", "001_init.sql"),
  "utf8",
);

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL belum diset.");
  process.exit(1);
}

await db().unsafe(sql);
console.log("Migrasi selesai.");
await db().end();
