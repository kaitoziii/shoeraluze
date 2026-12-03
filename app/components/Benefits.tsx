import { benefits } from "../data/products";

export default function Benefits() {
  return (
    <section id="kelebihan" className="px-5 py-18 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1080px]">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Kelebihan Shoeraluze
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <h3 className="text-lg font-semibold">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
