const steps = [
  { id: 1, title: "Ambil tisu", description: "Ambil tisu dari kemasan." },
  { id: 2, title: "Usap", description: "Usap sepatu hingga bersih." },
  { id: 3, title: "Selesai", description: "Selesai, lanjut pakai." },
];

export default function HowTo() {
  return (
    <section id="cara-pakai" className="px-5 py-18 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1080px]">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Cara Pakai
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.id}
              className="flex gap-4 rounded-2xl border border-border bg-surface p-5"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-bold text-background">
                {step.id}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
