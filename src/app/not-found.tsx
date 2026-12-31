import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-canvas px-6 pt-28 pb-20 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.26em] text-bronze">
        404 • Blueprint Not Found
      </p>
      <h1 className="mt-4 font-serif text-5xl font-light text-ink sm:text-6xl">
        This space does not exist.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you are looking for may have been moved or archived. Return to
        our main gallery to explore our architectural and interior commissions.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2.5 border border-obsidian bg-obsidian px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-canvas transition-colors hover:bg-bronze hover:border-bronze"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
