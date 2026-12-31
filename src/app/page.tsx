import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  Ruler,
  ShieldCheck,
  Quote,
} from "lucide-react";
import {
  PROJECTS,
  SERVICES,
  PROCESS_STEPS,
  STUDIO_METRICS,
  TESTIMONIALS,
} from "@/lib/data";
import { Reveal, SectionEyebrow } from "@/components/MotionPrimitives";
import { ConsultationBanner } from "@/components/ConsultationBanner";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="bg-canvas text-ink">
      {/* 1. EDITORIAL FULL-BLEED HERO */}
      <section className="relative min-h-[96vh] flex flex-col justify-end overflow-hidden bg-obsidian text-canvas">
        <Image
          src="/images/hero-living.jpg"
          alt="The Travertine Pavilion — Luxury architectural living room by AMS Engineer & Interior Work"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        {/* Layered architectural scrim for effortless legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/30 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-36 pb-16 lg:px-10 lg:pb-24">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-7">
              <Reveal y={16}>
                <div className="inline-flex items-center gap-3 border border-canvas/20 bg-obsidian/40 px-4 py-2 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-bronze-light" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-canvas/90">
                    Structural Engineering &amp; Luxury Interior Architecture
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.08} y={24}>
                <h1 className="font-serif text-5xl font-light leading-[1.03] tracking-[-0.015em] text-canvas sm:text-6xl lg:text-[76px]">
                  Engineered for{" "}
                  <span className="italic text-bronze-light">Permanence.</span>
                  <br />
                  Crafted for Quiet Luxury.
                </h1>
              </Reveal>

              <Reveal delay={0.16} y={20}>
                <p className="max-w-xl text-base leading-relaxed text-canvas/80 sm:text-lg">
                  AMS Engineer &amp; Interior Work unites licensed structural
                  engineering with bespoke interior architecture—delivering
                  turnkey residences and flagship commercial spaces from
                  foundation to final lighting.
                </p>
              </Reveal>

              <Reveal delay={0.24} y={18}>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-3 bg-canvas px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-obsidian transition-all duration-300 hover:bg-bronze-light"
                  >
                    <span>Explore Portfolio</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 border border-canvas/35 bg-obsidian/35 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-canvas backdrop-blur-md transition-all duration-300 hover:border-canvas hover:bg-canvas/10"
                  >
                    <span>Book Consultation</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Architectural Spec Card */}
            <Reveal
              delay={0.28}
              className="hidden lg:col-span-4 lg:flex lg:justify-end"
            >
              <div className="w-full max-w-xs border border-canvas/20 bg-obsidian/55 p-6 backdrop-blur-md space-y-5">
                <div className="flex items-center justify-between border-b border-canvas/15 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                    Featured Commission
                  </span>
                  <span className="font-mono text-[10px] text-canvas/60">
                    01 / 06
                  </span>
                </div>
                <div>
                  <p className="font-serif text-2xl font-normal text-canvas">
                    The Travertine Pavilion
                  </p>
                  <p className="mt-1 text-xs text-canvas/65">
                    6,400 Sq. Ft. • Structural Remodel &amp; Turnkey Interior
                  </p>
                </div>
                <Link
                  href="/projects/the-travertine-pavilion"
                  className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-light hover:text-canvas transition-colors"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. STUDIO CREDENTIALS METRICS STRIP */}
      <section className="border-b border-hairline bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-ink/10 lg:grid-cols-4">
            {STUDIO_METRICS.map((metric, idx) => (
              <Reveal
                key={metric.label}
                delay={idx * 0.06}
                className="py-9 sm:px-8 first:sm:pl-0 last:sm:pr-0"
              >
                <p className="font-serif text-4xl font-light text-ink sm:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                  {metric.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DUAL-DISCIPLINE PHILOSOPHY */}
      <section className="py-24 lg:py-32 bg-blueprint-grid">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-7">
              <SectionEyebrow index="01" label="The AMS Philosophy" />
              <h2 className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
                Where structural rigor meets{" "}
                <span className="italic text-bronze">spatial poetry.</span>
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Most projects falter in the gap between engineering feasibility
                and interior vision. At AMS Engineer &amp; Interior Work,
                licensed structural engineers and interior architects sit at the
                same drafting table from day one.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Whether carving out a column-free double-height pavilion,
                engineering a cantilevered concrete facade, or detailing a
                monolithic travertine kitchen, every aesthetic gesture is backed
                by millimeter-accurate structural and MEP precision.
              </p>

              <div className="grid grid-cols-1 gap-5 pt-4 sm:grid-cols-2 border-t border-hairline">
                <div className="flex items-start gap-3.5">
                  <Compass className="mt-1 h-5 w-5 shrink-0 text-bronze" />
                  <div>
                    <h3 className="text-sm font-semibold text-ink">
                      In-House Civil &amp; Structural
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Seismic-safe RCC, steel cantilevers, and load-bearing
                      spatial transformations.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Layers className="mt-1 h-5 w-5 shrink-0 text-bronze" />
                  <div>
                    <h3 className="text-sm font-semibold text-ink">
                      Bespoke Material Craft
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Honed natural stone, fluted architectural timber, and
                      custom bronze joinery.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 border-b border-ink pb-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:border-bronze hover:text-bronze"
                >
                  <span>Discover Our Studio</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* Layered Editorial Visual */}
            <Reveal delay={0.14} className="lg:col-span-6">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-surface">
                  <Image
                    src="/images/studio-craftsmanship.jpg"
                    alt="AMS architectural blueprints, travertine stone, walnut timber, and brushed bronze material samples"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {/* Floating Architectural Badge */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-8 max-w-xs border border-hairline bg-surface-elevated p-6 shadow-[0_20px_50px_rgba(20,19,17,0.08)]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze">
                    Single-Point Delivery
                  </p>
                  <p className="mt-2 font-serif text-xl font-medium text-ink">
                    One Contract. One Vision. Zero Friction.
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    Architecture, structural safety, MEP, and luxury finishes
                    orchestrated seamlessly in-house.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORKS SHOWCASE */}
      <section className="py-24 lg:py-32 bg-surface/65 border-y border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
            <Reveal className="space-y-4">
              <SectionEyebrow index="02" label="Selected Commissions" />
              <h2 className="font-serif text-4xl font-light leading-[1.08] text-ink sm:text-5xl">
                Spaces engineered to{" "}
                <span className="italic text-bronze">endure &amp; inspire.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 border border-ink/25 bg-surface-elevated px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:border-obsidian hover:bg-obsidian hover:text-canvas"
              >
                <span>All 6 Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block space-y-5"
                >
                  <div className="relative aspect-[16/11] overflow-hidden border border-hairline bg-obsidian">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-obsidian/10 transition-opacity duration-500 group-hover:opacity-0" />
                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-obsidian/75 px-3 py-1.5 backdrop-blur-md">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-bronze-light">
                        {project.index}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-canvas">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-ink transition-colors group-hover:text-bronze sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                        {project.area}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {project.location}
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE DISCIPLINES / SERVICES PREVIEW */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4 space-y-5 lg:sticky lg:top-28 lg:self-start">
              <SectionEyebrow index="03" label="Capabilities" />
              <h2 className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
                Integrated{" "}
                <span className="italic text-bronze">Design &amp; Engineering</span>
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Every commission benefits from four specialized in-house
                practices working in lockstep—eliminating contractor finger-pointing
                and preserving architectural integrity down to the finest detail.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3 bg-obsidian px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-bronze"
                >
                  <span>Explore All Services</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-8 divide-y divide-ink/10 border-t border-b border-ink/10">
              {SERVICES.map((service, idx) => (
                <Reveal key={service.id} delay={idx * 0.06}>
                  <Link
                    href={`/services#${service.id}`}
                    className="group grid grid-cols-1 gap-6 py-9 transition-colors sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-1">
                      <span className="font-mono text-xs tracking-[0.2em] text-bronze">
                        {service.index}
                      </span>
                    </div>
                    <div className="sm:col-span-7 space-y-2">
                      <h3 className="font-serif text-2xl font-normal text-ink transition-colors group-hover:text-bronze sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="sm:col-span-4 flex items-center justify-between sm:justify-end gap-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted group-hover:text-ink transition-colors">
                        View Scope
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center border border-ink/15 transition-all duration-300 group-hover:border-obsidian group-hover:bg-obsidian group-hover:text-canvas">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SIGNATURE OBSIDIAN PROCESS SECTION */}
      <section className="bg-obsidian text-canvas py-24 lg:py-32 border-y border-hairline-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 pb-16 md:flex-row md:items-end">
            <Reveal className="space-y-4">
              <SectionEyebrow index="04" label="Our Methodology" dark />
              <h2 className="font-serif text-4xl font-light leading-[1.08] sm:text-5xl">
                Precision-engineered{" "}
                <span className="italic text-bronze-light">from concept to key.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 text-xs text-canvas/65">
                <Ruler className="h-4 w-4 text-bronze-light" />
                <span>BIM-Coordinated • Transparent BOQ • Weekly Site Audits</span>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.08}
                className="flex flex-col justify-between border border-hairline-dark bg-obsidian-soft/70 p-7 transition-colors duration-300 hover:border-bronze-light/50"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-4xl font-light text-bronze-light">
                      {item.step}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-canvas/55 border border-canvas/15 px-2.5 py-1">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-canvas">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-canvas/68">
                    {item.description}
                  </p>
                </div>
                <div className="mt-8 h-px w-full bg-gradient-to-r from-bronze-light/40 to-transparent" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT ENDORSEMENTS */}
      <section className="py-24 lg:py-32 bg-canvas">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-2xl space-y-4 pb-14">
            <SectionEyebrow index="05" label="Client Perspectives" />
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
              Trusted by discerning{" "}
              <span className="italic text-bronze">homeowners &amp; leaders.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal
                key={t.author}
                delay={idx * 0.08}
                className="flex flex-col justify-between border border-hairline bg-surface-elevated p-8"
              >
                <div className="space-y-6">
                  <Quote className="h-6 w-6 text-bronze/70" />
                  <p className="font-serif text-xl font-normal leading-relaxed text-ink">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-8 border-t border-hairline pt-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.author}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
                    {t.location}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Quality Assurance Strip */}
          <Reveal delay={0.15} className="mt-14">
            <div className="flex flex-col items-start justify-between gap-4 border border-hairline bg-surface p-6 sm:flex-row sm:items-center lg:px-8">
              <div className="flex items-center gap-3.5">
                <ShieldCheck className="h-6 w-6 shrink-0 text-bronze" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    5-Year Structural &amp; Workmanship Assurance
                  </p>
                  <p className="text-xs text-muted">
                    Every AMS turnkey commission includes certified as-built
                    structural &amp; MEP documentation.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze hover:text-ink transition-colors"
              >
                Request Credentials →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FINAL CONSULTATION CTA */}
      <ConsultationBanner />
    </div>
  );
}
