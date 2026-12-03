import Image from "next/image";
import { testimonials } from "../data/products";

export default function BeforeAfter() {
  const testimonial = testimonials[0];

  return (
    <section id="before-after" className="px-5 py-18 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1080px]">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Before - After
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface">
            <Image
              src="/images/before-use.jpeg"
              alt="Sepatu sebelum dibersihkan"
              fill
              className="object-contain"
            />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-[13px] text-white">
              Before
            </figcaption>
          </figure>
          <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface">
            <Image
              src="/images/after-use.jpeg"
              alt="Sepatu setelah dibersihkan"
              fill
              className="object-contain"
            />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-[13px] text-white">
              After
            </figcaption>
          </figure>
        </div>
        <figure className="relative mx-auto mt-6 aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-2xl bg-surface">
          <Image
            src="/images/testimoni.jpeg"
            alt="Testimoni customer Shoeraluze"
            fill
            className="object-contain"
          />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-[13px] text-white">
            {testimonial.quote} — {testimonial.author}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
