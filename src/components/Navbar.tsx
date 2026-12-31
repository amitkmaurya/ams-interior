"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeroRoute = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useLightText = isDarkHeroRoute && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? "bg-canvas/92 backdrop-blur-md border-b border-hairline py-3.5 shadow-[0_4px_30px_rgba(20,19,17,0.04)]"
            : isDarkHeroRoute
              ? "bg-gradient-to-b from-obsidian/70 via-obsidian/25 to-transparent py-6"
              : "bg-canvas/85 backdrop-blur-md border-b border-hairline py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Monogram */}
          <Link href="/" className="group flex items-center gap-3.5">
            <div
              className={`flex h-10 w-10 items-center justify-center border transition-colors duration-300 ${
                useLightText
                  ? "border-canvas/35 bg-obsidian/30 text-canvas group-hover:border-bronze-light"
                  : "border-ink/20 bg-obsidian text-canvas group-hover:border-bronze"
              }`}
            >
              <span className="font-serif text-lg font-medium tracking-[0.12em]">
                AMS
              </span>
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-lg font-medium leading-none tracking-[0.04em] transition-colors ${
                  useLightText ? "text-canvas" : "text-ink"
                }`}
              >
                AMS Engineer
              </span>
              <span
                className={`mt-1 text-[10px] uppercase tracking-[0.26em] transition-colors ${
                  useLightText ? "text-canvas/70" : "text-muted"
                }`}
              >
                &amp; Interior Work
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[12px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    useLightText
                      ? active
                        ? "text-bronze-light"
                        : "text-canvas/85 hover:text-canvas"
                      : active
                        ? "text-bronze"
                        : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={`absolute -bottom-1.5 left-0 right-0 h-px ${
                        useLightText ? "bg-bronze-light" : "bg-bronze"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              className={`group inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                useLightText
                  ? "border-canvas/35 bg-canvas/10 text-canvas hover:bg-canvas hover:text-obsidian backdrop-blur-sm"
                  : "border-obsidian bg-obsidian text-canvas hover:bg-bronze hover:border-bronze"
              }`}
            >
              <span>Consult Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`flex h-10 w-10 items-center justify-center border md:hidden transition-colors ${
              useLightText
                ? "border-canvas/30 text-canvas"
                : "border-ink/20 text-ink"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas px-6 pt-28 pb-10 md:hidden"
          >
            <nav className="flex flex-col divide-y divide-ink/10 border-t border-b border-ink/10">
              {NAV_LINKS.map((link, idx) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-5"
                  >
                    <span
                      className={`font-serif text-3xl font-light ${
                        active ? "text-bronze italic" : "text-ink"
                      }`}
                    >
                      {link.label}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-5">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between bg-obsidian px-6 py-4 text-xs font-medium uppercase tracking-[0.22em] text-canvas"
              >
                <span>Schedule a Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-xs leading-relaxed text-muted">
                Architectural Engineering • Luxury Residential &amp; Commercial Turnkey Interiors
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
