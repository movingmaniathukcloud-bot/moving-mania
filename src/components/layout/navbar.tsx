"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Destinations", href: "#destinations" },
  { label: "Trips", href: "#journeys" },
  { label: "Experiences", href: "#travel-styles" },
  { label: "About", href: "#manifesto" },
  { label: "Journal", href: "#stories" },
] as const;

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
        isScrolled
          ? "border-border/80 bg-background/90 backdrop-blur-md shadow-xs"
          : "border-border/70 bg-background"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Wordmark */}
        <div className="flex items-center">
          <Link
            href="/"
            className="group inline-flex items-baseline gap-1.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="font-sans text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              MOVING
            </span>
            <span className="font-heading text-xl font-normal italic tracking-wide text-brand-accent sm:text-2xl">
              MANIA
            </span>
            <span
              aria-hidden="true"
              className="inline-block size-1.5 translate-y-[-2px] rounded-full bg-brand-accent/80 transition-transform duration-200 group-hover:scale-125"
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative py-1 text-[13px] font-medium tracking-wide text-foreground/80 transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-brand-accent after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Actions (Search, CTA, Mobile Menu Toggle) */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Search Trigger */}
          <button
            type="button"
            aria-label="Search journeys and destinations"
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground/75 transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Search className="size-4" />
          </button>

          {/* Desktop/Tablet CTA */}
          <Link
            href="#plan"
            className="hidden items-center gap-1.5 rounded-full bg-foreground px-5 py-2 text-xs font-medium tracking-wide text-background transition-all hover:bg-foreground/90 active:scale-[0.98] sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Plan a Trip</span>
            <ArrowUpRight className="size-3.5 opacity-70" />
          </Link>

          {/* Compact CTA for small mobile screens */}
          <Link
            href="#plan"
            className="inline-flex items-center rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background sm:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Plan
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border/80 text-foreground transition-colors hover:bg-black/5 dark:hover:bg-white/10 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isMobileMenuOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-border/60 bg-background px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Navigation
            </span>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-heading text-2xl font-normal tracking-tight text-foreground transition-colors hover:text-brand-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Curated Expeditions
            </span>
            <Link
              href="#plan"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-95"
            >
              <span>Plan a Trip</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
