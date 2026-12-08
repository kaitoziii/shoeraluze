import type { Metadata } from "next";
import { pageMeta } from "../../../lib/seo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = pageMeta({
  title: "Login Admin",
  description: "Masuk ke dashboard pesanan Shoeraluze.",
  path: "/admin/login",
});

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-[420px]">
        <h1 className="text-3xl font-bold tracking-tight">Login Admin</h1>
        <p className="mt-2 text-muted">Kelola pesanan dan produk Shoeraluze.</p>
        <LoginForm />
      </div>
    </main>
  );
}
