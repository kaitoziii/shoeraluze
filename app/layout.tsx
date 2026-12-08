import type { Metadata } from "next";
import { JsonLd } from "./components/JsonLd";
import { CartProvider } from "./components/cart-provider";
import Script from "next/script";
import { siteUrl } from "../lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Shoeraluze",
            url: siteUrl,
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Shoeraluze",
            url: siteUrl,
            inLanguage: "id",
          }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
