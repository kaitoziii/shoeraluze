import type { Metadata } from "next";
import { aboutText } from "../data/content";
import { pageMeta } from "../../lib/seo";
import { PageHeader } from "../components/PageHeader";

export const metadata: Metadata = pageMeta({
  title: "Tentang Shoeraluze",
  description:
    "Kenapa Shoeraluze dibuat dan bagaimana tisu pembersih sepatu ini membantu merawat sepatu tanpa ribet.",
  path: "/tentang",
});

export default function TentangPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Tentang Kami"
        title="Sepatu rapi, tanpa ribet"
        description="Cerita singkat di balik Shoeraluze."
      />
      <div className="mx-auto max-w-[720px] px-5 pb-24 sm:px-8">
        {aboutText.map((paragraph) => (
          <p key={paragraph} className="mt-4 text-base leading-[28px] text-muted">
            {paragraph}
          </p>
        ))}
      </div>
    </main>
  );
}
