import type { Metadata } from "next";
import { Reveal, SectionEyebrow } from "@/components/MotionPrimitives";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ConsultationBanner } from "@/components/ConsultationBanner";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore selected residential villas, commercial headquarters, structural facades, and turnkey interiors crafted by AMS Engineer & Interior Work.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-canvas text-ink pt-28 lg:pt-36">
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8 space-y-6">
            <SectionEyebrow index="01" label="Selected Works" />
            <h1 className="font-serif text-5xl font-light leading-[1.06] text-ink sm:text-6xl lg:text-7xl">
              Architecture &amp; interiors{" "}
              <span className="italic text-bronze">built to endure.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-base leading-relaxed text-muted">
              A curated archive of flagship private residences, executive
              headquarters, and structural engineering commissions delivered
              across India.
            </p>
          </Reveal>
        </div>

        <PortfolioGrid />
      </section>

      <ConsultationBanner />
    </div>
  );
}
