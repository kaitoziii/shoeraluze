import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shoeraluze — Sepatu Bersih, Tanpa Ribet",
  description:
    "Tisu pembersih sepatu praktis: usap, bersih, lanjut jalan. Cek varian Shoeraluze dan pesan lewat WhatsApp.",
  openGraph: {
    title: "Shoeraluze — Sepatu Bersih, Tanpa Ribet",
    description:
      "Tisu pembersih sepatu praktis: usap, bersih, lanjut jalan.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
