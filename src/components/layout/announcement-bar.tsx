import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AnnouncementBar() {
  return (
    <aside
      aria-label="Announcement"
      className="relative z-50 overflow-hidden bg-[#014D5B] text-white"
    >
      {/* Subtle shine effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -skew-x-12 opacity-20"
      >
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-white to-transparent animate-subtle-shine" />
      </div>

      <div className="mx-auto flex h-10 sm:h-11 max-w-7xl items-center justify-center px-4 text-center sm:px-6">
        <Link
          href="#journeys"
          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-normal text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>New Adventures Await — Explore More with Moving Mania ✈️</span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </aside>
  );
}

