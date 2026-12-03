import { whatsappUrl } from "../data/links";

const links = [
  { href: "#kelebihan", label: "Kelebihan" },
  { href: "#varian", label: "Varian" },
  { href: "#cara-pakai", label: "Cara Pakai" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b border-border bg-background/85 px-5 backdrop-blur-xl">
      <a href="#top" className="text-lg font-bold">
        Shoeraluze
      </a>
      <nav className="ml-auto hidden gap-2 sm:flex" aria-label="Menu utama">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 items-center px-2 text-sm text-muted"
          >
            {link.label}
          </a>
        ))}
      </nav>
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
