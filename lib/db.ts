import postgres from "postgres";

const url = process.env.DATABASE_URL;
export const hasDatabase = Boolean(url);

let client: ReturnType<typeof postgres> | null = null;

export function db() {
  if (!url) throw new Error("DATABASE_URL belum dikonfigurasi");
  if (!client) {
    client = postgres(url, { max: 1, ssl: "require" });
  }
  return client;
}
