import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Compass, Layers } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { Reveal, SectionEyebrow } from "@/components/MotionPrimitives";
import { ConsultationBanner } from "@/components/ConsultationBanner";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="bg-canvas text-ink pt-24 lg:pt-28">
      {/* Breadcrumb + Title Header */}
      <section className="mx-auto max-w-7xl px-6 pt-8 pb-12 lg:px-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted hover:text-bronze transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8 space-y-4">
            <SectionEyebrow index={project.index} label={project.category} />
            <h1 className="font-serif text-5xl font-light leading-[1.06] text-ink sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="font-serif text-2xl italic text-bronze">
              {project.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {project.summary}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Hero Visual */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="relative aspect-[16/9] max-h-[640px] w-full overflow-hidden border border-hairline bg-obsidian">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Technical Metadata Bar */}
        <div className="grid grid-cols-2 gap-6 border-b border-hairline py-8 md:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
              Location
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">
              {project.location}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
              Built-Up Area
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">{project.area}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
              Completion
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">{project.year}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
              Structural System
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">
              {project.structuralSystem}
            </p>
          </div>
        </div>
      </section>

      {/* Narrative + Highlights */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 space-y-6">
            <SectionEyebrow label="Architectural Narrative" />
            <h2 className="font-serif text-3xl font-light text-ink sm:text-4xl">
              Concept &amp; Spatial Expression
            </h2>
            <p className="text-base leading-relaxed text-muted">
              {project.narrative}
            </p>
            <div className="border-l-2 border-bronze pl-5 pt-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
                Commission Scope
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {project.scope}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="border border-hairline bg-surface-elevated p-8 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                Key Achievements
              </p>
              <ul className="space-y-3.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Engineering Challenge vs Solution */}
      <section className="bg-obsidian text-canvas py-20 lg:py-24 border-y border-hairline-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="border border-hairline-dark bg-obsidian-soft/75 p-8 sm:p-10 space-y-4">
              <div className="flex items-center gap-3 text-bronze-light">
                <Compass className="h-5 w-5" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
                  Engineering Challenge
                </span>
              </div>
              <p className="font-serif text-2xl font-light leading-relaxed text-canvas">
                {project.engineeringChallenge}
              </p>
            </Reveal>

            <Reveal
              delay={0.1}
              className="border border-bronze-light/35 bg-obsidian-soft/75 p-8 sm:p-10 space-y-4"
            >
              <div className="flex items-center gap-3 text-bronze-light">
                <Layers className="h-5 w-5" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
                  AMS Technical Solution
                </span>
              </div>
              <p className="font-serif text-2xl font-light leading-relaxed text-canvas/90">
                {project.engineeringSolution}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Material Palette Swatches */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <Reveal className="space-y-4 pb-10">
          <SectionEyebrow label="Curated Materiality" />
          <h2 className="font-serif text-3xl font-light text-ink sm:text-4xl">
            Tactile Material Palette
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {project.materials.map((mat, idx) => (
            <Reveal
              key={mat.name}
              delay={idx * 0.06}
              className="border border-hairline bg-surface-elevated p-5 space-y-4"
            >
              <div
                className="h-20 w-full border border-ink/10"
                style={{ backgroundColor: mat.swatch }}
              />
              <div>
                <p className="font-serif text-xl font-medium text-ink">
                  {mat.name}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {mat.finish}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Supporting Gallery */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.gallery.slice(1).map((imgUrl, idx) => (
            <Reveal key={`${imgUrl}-${idx}`} delay={idx * 0.08}>
              <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-obsidian">
                <Image
                  src={imgUrl}
                  alt={`${project.title} interior detail ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Next Project Bar */}
        <div className="mt-20 border-t border-hairline pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
              Next Case Study
            </p>
            <h3 className="mt-1 font-serif text-3xl font-light text-ink sm:text-4xl">
              {nextProject.title}
            </h3>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-3 border border-obsidian bg-obsidian px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-canvas transition-colors hover:bg-bronze hover:border-bronze"
          >
            <span>Explore Next Project</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
