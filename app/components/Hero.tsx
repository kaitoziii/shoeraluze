import Image from "next/image";
import { whatsappUrl } from "../data/links";
import { primaryButton, secondaryButton } from "./button-classes";

export default function Hero() {
  return (
    <section id="top" className="px-5 py-24 text-center sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-[1080px] items-center gap-4 sm:grid-cols-[1.15fr_1fr]">
        <div className="flex animate-rise flex-col justify-center motion-reduce:animate-none">
          <p className="text-sm font-semibold text-accent">
            Sepatu bersih, tanpa ribet
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-[56px] sm:leading-[64px]">
            Usap, <span className="sweep">bersih</span>, lanjut jalan.
          </h1>
          <p className="mx-auto mt-4 max-w-[480px] text-lg leading-7 text-muted">
            Tisu pembersih sepatu praktis: tanpa air dan tanpa sikat, cukup tisu.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <a href="#varian" className={primaryButton}>
              Lihat Varian
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              Pesan Sekarang
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] animate-float overflow-hidden rounded-2xl bg-surface motion-reduce:animate-none">
          <Image
            src="/images/shoera-luze-varian-baru.jpeg"
            alt="Sepatu Shoeraluze"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
