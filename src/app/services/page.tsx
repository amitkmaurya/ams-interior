import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { Reveal, SectionEyebrow } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ConsultationBanner } from "@/components/ConsultationBanner";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Explore AMS Engineer & Interior Work's end-to-end services: structural & civil engineering, luxury residential interiors, commercial workspaces, and turnkey design-build.",
};

const ENGAGEMENT_MODELS = [
  {
    tier: "01 / Consultancy",
    name: "Design & Engineering Blueprint",
    idealFor: "Clients with an independent construction contractor",
    features: [
      "Complete architectural & interior spatial planning",
      "Photorealistic 3D renders & physical material boards",
      "Structural calculations & GFC working drawings",
      "MEP, lighting & bespoke joinery blueprints",
      "Periodic principal site-alignment visits",
    ],
    featured: false,
  },
  {
    tier: "02 / Most Requested",
    name: "Full Turnkey Design + Build",
    idealFor: "Seamless, single-point execution from bare shell to move-in",
    features: [
      "Everything in Design & Engineering Blueprint",
      "Locked-in, transparent line-by-line BOQ",
      "Full civil, structural, MEP & facade execution",
      "Bespoke millwork, stone & hardware procurement",
      "Dedicated AMS site engineer & 5-year warranty",
    ],
    featured: true,
  },
  {
    tier: "03 / Technical",
    name: "Structural & Retrofit Advisory",
    idealFor: "Villas, commercial retrofits & complex renovations",
    features: [
      "Non-destructive structural audits & core testing",
      "Seismic Zone IV/V framing & cantilever engineering",
      "Column-free remodeling & steel mezzanine design",
      "Waterproofing, facade & thermal envelope specs",
      "Certified structural stability sign-off",
    ],
    featured: false,
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-canvas text-ink pt-28 lg:pt-36">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8 space-y-6">
            <SectionEyebrow index="01" label="Services & Disciplines" />
            <h1 className="font-serif text-5xl font-light leading-[1.06] text-ink sm:text-6xl lg:text-7xl">
              End-to-end mastery of{" "}
              <span className="italic text-bronze">structure &amp; space.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-base leading-relaxed text-muted">
              From seismic structural engineering to hand-troweled limewash and
              custom walnut cabinetry, every discipline is seamlessly integrated
              under AMS leadership.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Deep-Dive Alternating Service Showcases */}
      <section className="border-t border-hairline">
        {SERVICES.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 border-b border-hairline py-20 lg:py-28 ${
                isReversed ? "bg-surface/65" : "bg-canvas"
              }`}
            >
              <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Image Column */}
                  <Reveal
                    className={`lg:col-span-6 ${isReversed ? "lg:order-2" : ""}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-obsidian">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-3">
                        {service.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="bg-obsidian/80 backdrop-blur-md border border-canvas/15 px-4 py-2.5"
                          >
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                              {m.label}
                            </p>
                            <p className="text-sm font-medium text-canvas">
                              {m.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>

                  {/* Copy Column */}
                  <Reveal
                    delay={0.1}
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <SectionEyebrow
                      index={service.index}
                      label="Core Discipline"
                    />
                    <h2 className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
                      {service.title}
                    </h2>
                    <p className="font-serif text-xl italic text-bronze">
                      {service.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-muted sm:text-base">
                      {service.description}
                    </p>

                    <div className="pt-2 space-y-3 border-t border-hairline">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink pt-3">
                        Key Deliverables
                      </p>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-muted"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2.5 border border-obsidian bg-obsidian px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-bronze hover:border-bronze"
                      >
                        <span>Inquire About This Service</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Engagement Models */}
      <section className="py-24 lg:py-32 bg-blueprint-grid">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-2xl space-y-4 pb-14">
            <SectionEyebrow index="05" label="Engagement Models" />
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
              Tailored partnerships for{" "}
              <span className="italic text-bronze">every project scale.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <Reveal
                key={model.name}
                delay={idx * 0.08}
                className={`flex flex-col justify-between p-8 sm:p-10 border ${
                  model.featured
                    ? "bg-obsidian text-canvas border-obsidian shadow-[0_24px_60px_rgba(20,19,17,0.16)]"
                    : "bg-surface-elevated text-ink border-hairline"
                }`}
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                        model.featured ? "text-bronze-light" : "text-bronze"
                      }`}
                    >
                      {model.tier}
                    </p>
                    <h3 className="font-serif text-3xl font-normal">
                      {model.name}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        model.featured ? "text-canvas/65" : "text-muted"
                      }`}
                    >
                      {model.idealFor}
                    </p>
                  </div>

                  <ul
                    className={`space-y-3 border-t pt-6 ${
                      model.featured ? "border-hairline-dark" : "border-hairline"
                    }`}
                  >
                    {model.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-3 text-sm ${
                          model.featured ? "text-canvas/85" : "text-muted"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            model.featured ? "text-bronze-light" : "text-bronze"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <Link
                    href="/contact"
                    className={`flex w-full items-center justify-center gap-2 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                      model.featured
                        ? "bg-bronze-light text-obsidian hover:bg-canvas"
                        : "border border-ink/25 text-ink hover:bg-obsidian hover:text-canvas hover:border-obsidian"
                    }`}
                  >
                    <span>Request Proposal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-hairline bg-surface-elevated py-24 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Reveal className="space-y-4 pb-12">
            <SectionEyebrow index="06" label="Frequently Asked" />
            <h2 className="font-serif text-4xl font-light text-ink sm:text-5xl">
              Clarity before{" "}
              <span className="italic text-bronze">we begin.</span>
            </h2>
          </Reveal>
          <FaqAccordion />
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
