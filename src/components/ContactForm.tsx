"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const PROJECT_TYPES = [
  "Luxury Residential Interior",
  "Structural & Civil Engineering",
  "Commercial / Executive Office",
  "Full Turnkey Design + Build",
  "Renovation & Retrofit",
];

const BUDGET_RANGES = [
  "₹25L – ₹60L",
  "₹60L – ₹1.5Cr",
  "₹1.5Cr – ₹3Cr",
  "₹3Cr+",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[3]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-bronze/40 bg-surface-elevated p-10 sm:p-12 space-y-6">
        <div className="flex h-12 w-12 items-center justify-center border border-bronze bg-bronze/10 text-bronze">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
            Inquiry Received
          </p>
          <h3 className="font-serif text-3xl font-light text-ink sm:text-4xl">
            Thank you, {name || "Valued Client"}.
          </h3>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Your brief for{" "}
            <span className="font-medium text-ink">{projectType}</span> has been
            routed to our Principal Engineer &amp; Design Director desk. Expect
            a personal response within 24 business hours to schedule your studio
            or site consultation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setLocation("");
            setBrief("");
          }}
          className="inline-flex items-center gap-2 border border-ink/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-obsidian hover:text-canvas"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hairline bg-surface-elevated p-8 sm:p-12 space-y-8"
    >
      <div className="space-y-2 border-b border-hairline pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
          Commission Brief
        </p>
        <h2 className="font-serif text-3xl font-light text-ink">
          Tell us about your project
        </h2>
      </div>

      {/* Contact Details */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Mehra"
            className="w-full border border-hairline bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-bronze focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rohan@company.com"
            className="w-full border border-hairline bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-bronze focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-phone"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full border border-hairline bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-bronze focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-location"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
          >
            Site City / Location
          </label>
          <input
            id="contact-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Gurugram, South Delhi, Mumbai"
            className="w-full border border-hairline bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-bronze focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Discipline Pills */}
      <div className="space-y-3">
        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Primary Discipline
        </span>
        <div className="flex flex-wrap gap-2.5">
          {PROJECT_TYPES.map((type) => {
            const active = projectType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setProjectType(type)}
                className={`border px-4 py-2 text-xs transition-all duration-200 ${
                  active
                    ? "border-obsidian bg-obsidian text-canvas"
                    : "border-hairline bg-canvas text-muted hover:border-ink/35 hover:text-ink"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Budget Range */}
      <div className="space-y-3">
        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Estimated Investment Range
        </span>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {BUDGET_RANGES.map((range) => {
            const active = budget === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => setBudget(range)}
                className={`border px-3 py-2.5 font-mono text-xs transition-all duration-200 ${
                  active
                    ? "border-bronze bg-bronze/12 text-ink font-medium"
                    : "border-hairline bg-canvas text-muted hover:border-ink/35"
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Brief */}
      <div className="space-y-2">
        <label
          htmlFor="contact-brief"
          className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
        >
          Project Vision &amp; Approximate Area (Sq. Ft.)
        </label>
        <textarea
          id="contact-brief"
          rows={4}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Share your property type, built-up area, desired timeline, or structural/interior goals..."
          className="w-full border border-hairline bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-bronze focus:outline-none transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="group flex w-full items-center justify-center gap-3 bg-obsidian px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-canvas transition-all duration-300 hover:bg-bronze"
      >
        <span>Request Private Consultation</span>
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </form>
  );
}
