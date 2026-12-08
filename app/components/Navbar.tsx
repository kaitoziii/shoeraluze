import Link from "next/link";
import { whatsappUrl } from "../data/links";
import { CartBadge } from "./CartBadge";

const links = [
  { href: "/produk", label: "Katalog" },
  { href: "/cara-pakai", label: "Cara Pakai" },
  { href: "/tips", label: "Tips" },
  { href: "/faq", label: "FAQ" },
  { href: "/tentang", label: "Tentang" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b border-border bg-background/85 px-5 backdrop-blur-xl">
      <Link href="/" className="text-lg font-bold">
        Shoeraluze
      </Link>
      <nav className="ml-auto hidden gap-2 lg:flex" aria-label="Menu utama">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 items-center px-2 text-sm text-muted"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <CartBadge />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-sm font-semibold text-white"
      >
        <span className="sm:hidden">Pesan</span>
        <span className="hidden sm:inline">Pesan di WhatsApp</span>
      </a>
    </header>
  );
}
