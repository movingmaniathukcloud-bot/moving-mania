"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Reduced motion: elements remain in their natural visible CSS state without large movement
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // No animation for reduced motion preference
      });

      // Default motion: coordinated cinematic entrance
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        // 1. Hero image enters with subtle scale and settling
        tl.from(
          ".hero-image",
          {
            scale: 1.08,
            opacity: 0.85,
            duration: 1.5,
            ease: "power2.out",
          },
          0
        );

        // 2. Top travel metadata bar slides into position
        tl.from(
          ".hero-meta",
          {
            y: 12,
            opacity: 0,
            duration: 0.75,
          },
          0.1
        );

        // 3. Headline reveals line by line through overflow mask
        tl.from(
          ".hero-title-line",
          {
            y: "105%",
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.2
        );

        // 4. Accentuated "STORY" word reveal
        tl.from(
          ".hero-story-word",
          {
            scale: 1.1,
            duration: 0.7,
            ease: "power2.out",
          },
          0.35
        );

        // 5. Supporting statement fades/slides into place
        tl.from(
          ".hero-subtext",
          {
            y: 16,
            opacity: 0,
            duration: 0.7,
          },
          0.45
        );

        // 6. CTA button settles into place
        tl.from(
          ".hero-cta",
          {
            y: 16,
            opacity: 0,
            scale: 0.96,
            duration: 0.7,
            ease: "power2.out",
          },
          0.55
        );

        // 7. Inset travel-document details and bottom bar reveal
        tl.from(
          [
            ".hero-stamp-tr",
            ".hero-route-bl",
            ".hero-coords-br",
            ".hero-footer-bar",
          ],
          {
            opacity: 0,
            y: 8,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
          },
          0.65
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Hero"
      className="relative w-full overflow-hidden bg-background pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Metadata Bar */}
        <div className="hero-meta mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              MM / 001
            </span>
            <span className="text-border/80" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Expedition Journal
            </span>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
              HOW FAR WILL YOU GO?
            </span>
            <span
              className="hidden font-mono text-[11px] text-border/80 sm:inline"
              aria-hidden="true"
            >
              •
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/70 sm:inline">
              DEPARTURE / NOW
            </span>
          </div>
        </div>

        {/* Editorial Headline & Supporting Statement */}
        <div className="mb-10 flex flex-col justify-between gap-8 lg:mb-14 lg:flex-row lg:items-end">
          <h1 className="max-w-4xl font-heading text-5xl font-normal leading-[0.92] tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-[6.25rem] xl:text-[7.25rem]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line block">YOUR NEXT</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line block">
                <span className="hero-story-word inline-block italic text-brand-accent">
                  STORY
                </span>{" "}
                STARTS
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line block">SOMEWHERE.</span>
            </span>
          </h1>

          <div className="flex max-w-sm flex-col items-start gap-6 lg:items-start lg:pb-3">
            <p className="hero-subtext text-base font-normal leading-relaxed text-foreground/75 sm:text-lg">
              Trips, places and experiences worth moving for.
            </p>

            <div className="hero-cta">
              <Link
                href="#journeys"
                className="group inline-flex items-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-wide text-background transition-all hover:bg-brand-accent hover:text-white active:scale-[0.98] sm:px-7 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Explore Journeys</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Cinematic Imagery Container */}
        <div className="relative w-full overflow-hidden rounded-2xl border border-border/80 sm:rounded-3xl">
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/8] lg:aspect-[2.2/1]">
            <Image
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2400&q=85"
              alt="Cinematic mountain lake expedition with a wooden boat gliding through turquoise waters"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
              className="hero-image object-cover will-change-transform"
            />

            {/* Subtle Gradient for Bottom Contrast & Metadata Readability */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
              aria-hidden="true"
            />

            {/* Inset Stamp: Top Right */}
            <div className="hero-stamp-tr absolute top-4 right-4 rounded-full border border-white/20 bg-black/40 px-3.5 py-1.5 text-[10px] font-mono tracking-widest text-white backdrop-blur-[2px] sm:top-6 sm:right-6 sm:text-[11px]">
              MM / 001
            </div>

            {/* Inset Metadata: Bottom Left Route Identifier */}
            <div className="hero-route-bl absolute bottom-4 left-4 flex items-center gap-2 text-white sm:bottom-6 sm:left-6">
              <span
                className="size-2 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(217,91,48,0.8)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium tracking-wider uppercase sm:text-xs">
                ROUTE MM-01 • DOLOMITES TO THE SEA
              </span>
            </div>

            {/* Inset Metadata: Bottom Right Coordinates */}
            <div className="hero-coords-br absolute bottom-4 right-4 hidden font-mono text-[11px] tracking-widest text-white/85 sm:block sm:bottom-6 sm:right-6">
              22.5726° N, 88.3639° E
            </div>
          </div>
        </div>

        {/* Bottom Editorial Sub-bar */}
        <div className="hero-footer-bar mt-4 flex items-center justify-between px-1 text-muted-foreground sm:mt-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]">
            Bespoke Routes &amp; Small Group Expeditions
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] sm:text-[11px]">
            SCROLL TO EXPLORE ↓
          </span>
        </div>
      </div>
    </section>
  );
}
