import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSolution from "./components/ProblemSolution";
import Benefits from "./components/Benefits";
import Variants from "./components/Variants";
import HowTo from "./components/HowTo";
import BeforeAfter from "./components/BeforeAfter";
import Faq from "./components/Faq";
import About from "./components/About";
import CtaFooter from "./components/CtaFooter";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Tisu Pembersih Sepatu Praktis",
  description:
    "Shoeraluze: tisu pembersih sepatu tanpa air dan sikat. Usap, bersih, lanjut jalan. Lihat varian dan pesan sekarang.",
  path: "/",
});

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <ProblemSolution />
      <Benefits />
      <Variants />
      <HowTo />
      <BeforeAfter />
      <Faq />
      <About />
      <CtaFooter />
    </main>
  );
}
