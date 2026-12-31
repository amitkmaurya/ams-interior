"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SectionEyebrow({
  index,
  label,
  dark = false,
}: {
  index?: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-3">
      <span
        className={`h-px w-8 ${dark ? "bg-bronze-light" : "bg-bronze"}`}
        aria-hidden="true"
      />
      {index && (
        <span
          className={`font-mono text-[11px] tracking-[0.22em] ${
            dark ? "text-bronze-light" : "text-bronze"
          }`}
        >
          {index}
        </span>
      )}
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.24em] ${
          dark ? "text-canvas/75" : "text-muted"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
