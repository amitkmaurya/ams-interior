"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, type ProjectCategory } from "@/lib/data";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Residential",
  "Commercial",
  "Structural & Facade",
  "Turnkey",
];

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-hairline py-5">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 border ${
                  isActive
                    ? "border-obsidian bg-obsidian text-canvas"
                    : "border-transparent text-muted hover:border-ink/20 hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          Showing {String(filtered.length).padStart(2, "0")} of{" "}
          {String(PROJECTS.length).padStart(2, "0")} Commissions
        </span>
      </div>

      {/* Editorial Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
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
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />

                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-obsidian/80 px-3 py-1.5 backdrop-blur-md">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-bronze-light">
                      {project.index}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-canvas">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-canvas text-obsidian opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <div className="space-y-3 border-b border-hairline pb-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-3xl font-normal text-ink transition-colors group-hover:text-bronze">
                      {project.title}
                    </h2>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted shrink-0">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink/75">
                    <span>{project.location}</span>
                    <span className="text-bronze">•</span>
                    <span>{project.area}</span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
