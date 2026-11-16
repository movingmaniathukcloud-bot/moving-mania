"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ANNOUNCEMENTS = [
  "New Adventures Await — Explore More with Moving Mania",
  "Plan your next getaway — Explore India's best destinations",
  "Group trips are filling fast — Reserve your seat today",
  "Birthday Special Offer — Exclusive prices on upcoming group trips 🎂",
  "Travel more, worry less — Explore our latest trips",
  "Weekend escapes are here — Find your perfect getaway",
  "Couple, Friends or Group — We have a trip for every vibe",
];

export function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      if (prefersReducedMotion) {
        setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
        return;
      }

      setIsVisible(false);

      timeoutId = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
        setIsVisible(true);
      }, 300);
    }, 3500);

    return () => {
      clearInterval(interval);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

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

      <div className="mx-auto flex min-h-10 py-1.5 sm:py-0 sm:h-11 max-w-7xl items-center justify-center px-3 text-center sm:px-6">
        <Link
          href="/#journeys"
          className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-medium leading-tight tracking-normal text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
        >
          <span
            className={`inline-block transition-all duration-300 ease-in-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-1"
            }`}
          >
            {ANNOUNCEMENTS[currentIndex]}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </aside>
  );
}

