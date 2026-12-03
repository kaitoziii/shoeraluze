import { primaryButton } from "./button-classes";
import { whatsappUrl } from "../data/links";

const year = new Date().getFullYear();

export default function CtaFooter() {
  return (
    <footer
      id="pesan"
      className="mt-18 border-t border-border px-5 py-18 text-center"
    >
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Siap bersih sepatu?</h2>
        <p className="mt-2 text-muted">Usap, bersih, lanjut jalan.</p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${primaryButton} mt-6`}
        >
          Pesan di WhatsApp
        </a>
      </div>
      <div className="mt-12 border-t border-border px-5 pt-6 text-[13px] text-muted">
        <p>© {year} Shoeraluze</p>
        <p>Kontak, sosial media, marketplace.</p>
      </div>
    </footer>
  );
}
