import type { Metadata } from "next";
import { Clock, Compass, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";
import { Reveal, SectionEyebrow } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Consultation",
  description:
    "Schedule a private studio consultation or structural site audit with AMS Engineer & Interior Work.",
};

export default function ContactPage() {
  return (
    <div className="bg-canvas text-ink pt-28 lg:pt-36">
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        {/* Header */}
        <div className="grid grid-cols-1 gap-10 pb-16 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8 space-y-6">
            <SectionEyebrow index="01" label="Private Consultation" />
            <h1 className="font-serif text-5xl font-light leading-[1.06] text-ink sm:text-6xl lg:text-7xl">
              Let&apos;s engineer your{" "}
              <span className="italic text-bronze">next landmark space.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-base leading-relaxed text-muted">
              Begin with a confidential conversation with our Principal
              Structural Engineer and Design Director—either at our Gurugram
              studio or directly on your site.
            </p>
          </Reveal>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Interactive Form */}
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          {/* Studio Info Sidebar */}
          <Reveal delay={0.12} className="lg:col-span-5 space-y-6">
            <div className="border border-hairline bg-obsidian text-canvas p-8 sm:p-10 space-y-8">
              <div className="space-y-2 border-b border-hairline-dark pb-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                  Direct Studio Desk
                </p>
                <h2 className="font-serif text-3xl font-light">
                  {COMPANY_INFO.name}
                </h2>
              </div>

              <ul className="space-y-6 text-sm text-canvas/80">
                <li className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-bronze-light" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-canvas/50">
                      Architectural Studio
                    </p>
                    <p className="mt-1 leading-relaxed">{COMPANY_INFO.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-bronze-light" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-canvas/50">
                      Direct Line
                    </p>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                      className="mt-1 block text-base font-medium text-canvas hover:text-bronze-light transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-bronze-light" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-canvas/50">
                      New Commissions
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-1 block text-base font-medium text-canvas hover:text-bronze-light transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-bronze-light" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-canvas/50">
                      Studio Hours
                    </p>
                    <p className="mt-1">{COMPANY_INFO.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Site Audit Callout */}
            <div className="border border-hairline bg-surface p-8 space-y-4">
              <div className="flex items-center gap-3 text-bronze">
                <Compass className="h-5 w-5" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  On-Site Engineering Assessment
                </span>
              </div>
              <p className="font-serif text-2xl font-normal text-ink">
                Evaluating a bare-shell property or structural remodel?
              </p>
              <p className="text-sm leading-relaxed text-muted">
                We conduct pre-purchase and pre-design structural feasibility
                walkthroughs across Delhi NCR, Mumbai, and Bengaluru—assessing
                column grids, ceiling plenums, and renovation potential before
                you commit.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
