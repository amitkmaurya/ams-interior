import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionEyebrow } from "./MotionPrimitives";

export function ConsultationBanner() {
  return (
    <section className="relative overflow-hidden bg-obsidian text-canvas py-24 lg:py-32 bg-blueprint-grid-dark">
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-bronze/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8 space-y-6">
            <SectionEyebrow label="Private Consultation" dark />
            <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.01em] sm:text-5xl lg:text-6xl">
              Have a space ready for{" "}
              <span className="italic text-bronze-light">
                architectural transformation?
              </span>
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-canvas/70">
              Whether you are commissioning a ground-up residence, re-engineering
              an existing structure, or crafting a flagship commercial interior,
              our principal engineers and design directors are ready to advise.
            </p>
          </Reveal>

          <Reveal
            delay={0.12}
            className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-bronze-light px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-obsidian transition-all duration-300 hover:bg-canvas"
            >
              <span>Book a Studio Session</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-canvas/25 px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-canvas/85 transition-colors duration-300 hover:border-canvas hover:text-canvas"
            >
              <span>View Selected Works</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
