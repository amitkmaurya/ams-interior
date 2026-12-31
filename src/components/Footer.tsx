import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-obsidian text-canvas border-t border-hairline-dark">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 lg:px-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-14 pb-16 border-b border-hairline-dark lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center border border-canvas/25 bg-obsidian-soft">
                <span className="font-serif text-lg tracking-[0.12em] text-canvas">
                  AMS
                </span>
              </div>
              <div>
                <p className="font-serif text-xl font-medium tracking-[0.04em] text-canvas">
                  AMS Engineer &amp; Interior Work
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-bronze-light">
                  Est. {COMPANY_INFO.established} • Architecture &amp; Interiors
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-canvas/68">
              Uniting structural engineering rigor with quietly opulent interior
              architecture. We conceive, engineer, and execute timeless
              residences, flagship workspaces, and turnkey architectural spaces.
            </p>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 border border-bronze-light/50 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-bronze-light transition-all duration-300 hover:bg-bronze-light hover:text-obsidian"
            >
              <span>Start a Project Inquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze-light">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-canvas/75">
              {[
                { label: "Home", href: "/" },
                { label: "About Studio", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Portfolio", href: "/projects" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-bronze-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze-light">
              Disciplines
            </h3>
            <ul className="space-y-3 text-sm text-canvas/75">
              <li>
                <Link
                  href="/services#structural-engineering"
                  className="transition-colors hover:text-bronze-light"
                >
                  Structural Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/services#luxury-residential"
                  className="transition-colors hover:text-bronze-light"
                >
                  Residential Interiors
                </Link>
              </li>
              <li>
                <Link
                  href="/services#commercial-workspaces"
                  className="transition-colors hover:text-bronze-light"
                >
                  Commercial Spaces
                </Link>
              </li>
              <li>
                <Link
                  href="/services#turnkey-execution"
                  className="transition-colors hover:text-bronze-light"
                >
                  Turnkey Build &amp; MEP
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze-light">
              Studio Desk
            </h3>
            <ul className="space-y-3.5 text-sm text-canvas/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" />
                <span className="leading-relaxed">{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-bronze-light" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-bronze-light"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-bronze-light" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="transition-colors hover:text-bronze-light"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-canvas/45 sm:flex-row sm:items-center">
          <p>
            © 2026 {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase">
            Precision Engineering • Bespoke Spatial Craft
          </p>
        </div>
      </div>
    </footer>
  );
}
