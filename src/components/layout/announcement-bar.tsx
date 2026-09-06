import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AnnouncementBar() {
  return (
    <aside
      aria-label="Announcement"
      className="relative z-50 bg-brand-accent text-white"
    >
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-center px-4 text-center sm:px-6">
        <Link
          href="#journeys"
          className="group inline-flex items-center gap-2 text-xs font-medium tracking-wide transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-95">
            Early Bird
          </span>
          <span className="opacity-40" aria-hidden="true">
            /
          </span>
          <span className="text-[12px] font-normal tracking-tight sm:tracking-normal">
            New 2026/27 expedition journeys are open for booking
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 opacity-90"
          />
        </Link>
      </div>
    </aside>
  );
}
