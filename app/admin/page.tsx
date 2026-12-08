import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";
import { getAdmin } from "../../lib/auth";
import { listOrders, listAdminProducts, salesSummary } from "../../lib/admin-repo";
import { AdminPanel } from "./admin-panel";

export const instant = false;

export const metadata: Metadata = pageMeta({
  title: "Dashboard Admin",
  description: "Kelola pesanan dan produk Shoeraluze.",
  path: "/admin",
});

export default async function AdminPage() {
  const email = await getAdmin();
  const [orders, products, summary] = await Promise.all([
    listOrders(),
    listAdminProducts(),
    salesSummary(),
  ]);

  return (
    <main className="flex-1 px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-[1080px]">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Admin</h1>
        <p className="mt-2 text-muted">Halo, {email ?? "admin"}.</p>
        <AdminPanel
          orders={orders}
          products={products}
          summary={summary}
        />
      </div>
    </main>
  );
}
