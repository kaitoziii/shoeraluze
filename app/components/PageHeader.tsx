export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="px-5 pt-16 pb-8 text-center sm:px-8">
      <div className="mx-auto max-w-[800px]">
        <p className="text-sm font-semibold text-accent">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 text-base leading-[26px] text-muted">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
