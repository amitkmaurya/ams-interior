import type { Metadata } from "next";
import Image from "next/image";
import { Award, Compass, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { COMPANY_INFO, STUDIO_METRICS, TEAM_MEMBERS } from "@/lib/data";
import { Reveal, SectionEyebrow } from "@/components/MotionPrimitives";
import { ConsultationBanner } from "@/components/ConsultationBanner";

export const metadata: Metadata = {
  title: "About Studio",
  description:
    "Discover the story, multidisciplinary team, and architectural philosophy behind AMS Engineer & Interior Work.",
};

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Structural Honesty",
    description:
      "We never disguise weak construction behind surface ornament. Every space is engineered for seismic resilience, acoustic calm, and multi-decade longevity.",
  },
  {
    icon: Layers,
    title: "Tactile Materiality",
    description:
      "We favor honest, natural materials—honed travertine, smoked oak, lime plaster, and brushed bronze—that develop richer character with every passing year.",
  },
  {
    icon: Compass,
    title: "Proportional Clarity",
    description:
      "Luxury is measured in light, sightlines, and silence. We obsess over ceiling plenums, shadow gaps, and aligned architectural axes.",
  },
  {
    icon: Sparkles,
    title: "Transparent Execution",
    description:
      "Detailed BOQs, verified material samples, and weekly site-engineer reporting ensure total peace of mind from groundbreaking to handover.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-canvas text-ink pt-28 lg:pt-36">
      {/* Studio Header */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8 space-y-6">
            <SectionEyebrow index="01" label="About AMS Studio" />
            <h1 className="font-serif text-5xl font-light leading-[1.06] text-ink sm:text-6xl lg:text-7xl">
              Architects of structure.{" "}
              <span className="italic text-bronze">Curators of sanctuary.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-base leading-relaxed text-muted">
              Founded in {COMPANY_INFO.established}, AMS Engineer &amp; Interior
              Work was created to bridge a critical divide in modern
              construction: uniting heavy structural engineering capability with
              museum-grade interior craftsmanship.
            </p>
          </Reveal>
        </div>

        {/* Wide Studio Feature Image */}
        <Reveal delay={0.16} className="mt-14">
          <div className="relative aspect-[16/9] max-h-[580px] w-full overflow-hidden border border-hairline bg-obsidian">
            <Image
              src="/images/studio-craftsmanship.jpg"
              alt="AMS architectural blueprints, stone, walnut, and bronze samples on an oak drafting table"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Origin Story & Dual-Discipline Approach */}
      <section className="border-y border-hairline bg-surface/60 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 space-y-5">
              <SectionEyebrow index="02" label="Our Heritage" />
              <h2 className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
                Built on engineering discipline,{" "}
                <span className="italic text-bronze">refined by design.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-6 text-base leading-relaxed text-muted">
              <p>
                Too often, ambitious architectural visions are compromised during
                construction—structural beams interrupt clean sightlines, HVAC
                ducts steal ceiling height, or third-party contractors dilute
                bespoke joinery details.
              </p>
              <p>
                AMS Engineer &amp; Interior Work solves this at the root. By
                housing structural engineers, interior architects, MEP
                planners, and site execution leads under a single roof, we treat
                every building as one unified organism. Structural slabs,
                acoustic assemblies, lighting coves, and hand-finished stone
                work are coordinated in 3D before a single wall is raised.
              </p>
              <p>
                Over 15 years and more than 180 completed commissions across
                India, our signature remains unmistakable: calm, enduring
                architecture backed by uncompromising technical rigor.
              </p>
            </Reveal>
          </div>

          {/* Metrics Row */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-hairline pt-12 lg:grid-cols-4">
            {STUDIO_METRICS.map((m, idx) => (
              <Reveal key={m.label} delay={idx * 0.06}>
                <p className="font-serif text-4xl font-light text-ink sm:text-5xl">
                  {m.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                  {m.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-24 lg:py-32 bg-blueprint-grid">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-2xl space-y-4 pb-14">
            <SectionEyebrow index="03" label="Design Ethos" />
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
              Four pillars guiding every{" "}
              <span className="italic text-bronze">AMS commission.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Reveal
                  key={value.title}
                  delay={idx * 0.08}
                  className="border border-hairline bg-surface-elevated p-8 space-y-5"
                >
                  <div className="flex h-11 w-11 items-center justify-center border border-bronze/30 bg-surface text-bronze">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-ink">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Multidisciplinary Leadership */}
      <section className="border-t border-hairline bg-surface-elevated py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
            <Reveal className="space-y-4">
              <SectionEyebrow index="04" label="Leadership" />
              <h2 className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
                The minds behind{" "}
                <span className="italic text-bronze">every detail.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="flex items-center gap-2.5 text-xs text-muted">
              <Award className="h-4 w-4 text-bronze" />
              <span>Licensed Structural Engineers • Registered Architects • PMP Leads</span>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal
                key={member.name}
                delay={idx * 0.08}
                className="border border-hairline bg-canvas p-8 sm:p-10 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
                      {member.credentials}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl font-normal text-ink">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {member.role}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted border-t border-hairline pt-5">
                  {member.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
