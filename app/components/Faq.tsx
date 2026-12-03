import { faqs } from "../data/products";

export default function Faq() {
  return (
    <section id="faq" className="px-5 py-18 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1080px]">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">FAQ</h2>
        <div className="mt-6 grid gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="rounded-xl border border-border bg-surface px-5 py-4"
            >
              <summary className="faq-plus flex cursor-pointer items-center justify-between gap-4 font-semibold">
                {faq.question}
              </summary>
              <p className="mt-2 whitespace-pre-line text-sm leading-[22px] text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
