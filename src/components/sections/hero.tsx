"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Reduced motion: no animations
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
        });

        tl.from(".hero-content", {
          opacity: 0,
          y: 24,
          duration: 0.8,
          stagger: 0.12,
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Hero"
      className="relative w-full overflow-hidden bg-white py-4 sm:py-6 lg:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Large Travel Hero Banner */}
        <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl min-h-[440px] sm:min-h-[480px] lg:min-h-[540px] flex flex-col justify-end sm:justify-center shadow-sm">
          {/* Main Travel Imagery */}
          <Image
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2400&q=85"
            alt="Travellers on a scenic road trip with mountain background"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1280px"
            className="object-cover object-center"
          />

          {/* Gradient Overlay for Readability & Travel Feel */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#014D5B]/90 via-[#014D5B]/45 to-black/20 sm:bg-gradient-to-r sm:from-[#014D5B]/90 sm:via-[#014D5B]/50 sm:to-transparent"
            aria-hidden="true"
          />

          {/* Hero Content Overlay */}
          <div className="relative z-10 flex w-full flex-col justify-end p-5 min-[380px]:p-6 sm:p-10 lg:p-16 sm:justify-center">
            {/* Tag Badge */}
            <div className="hero-content mb-3 sm:mb-4">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 sm:px-4 sm:py-1.5 text-[10px] min-[380px]:text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white border border-white/35 shadow-sm whitespace-nowrap">
                <Sparkles className="size-3 sm:size-3.5 text-[#FFC247] shrink-0" />
                <span>EXPLORE WITH MOVING MANIA ✈</span>
              </span>
            </div>

            {/* Headline H1: Bold commercial Poppins */}
            <h1 className="hero-content font-sans text-[28px] min-[380px]:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] sm:leading-[1.06] max-w-2xl">
              MORE THAN TRAVEL.<br />
              <span className="text-[#FFC247] drop-shadow-md">IT&apos;S A FEELING.</span>
            </h1>

            {/* Supporting Text */}
            <p className="hero-content mt-3 sm:mt-4 max-w-xl text-sm sm:text-base md:text-lg font-medium text-white/95 leading-relaxed drop-shadow-sm">
              Explore unforgettable journeys, meet new people, and make memories
              that stay with you forever.
            </p>

            {/* CTAs */}
            <div className="hero-content mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="#journeys"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white px-6 py-3 sm:px-8 sm:py-4 text-xs sm:text-sm font-extrabold shadow-lg tracking-wide transition-all hover:scale-105 active:scale-95"
              >
                <span>EXPLORE TRIPS</span>
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="/custom-trip"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/40 px-6 py-3 sm:px-8 sm:py-4 text-xs sm:text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95 shadow-sm"
              >
                <span>PLAN YOUR TRIP</span>
              </Link>
            </div>
          </div>

          {/* Decorative Flight Route Graphic */}
          <svg
            className="pointer-events-none absolute top-4 right-6 size-48 opacity-25 text-white hidden md:block"
            viewBox="0 0 200 120"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 10 110 Q 90 20 180 30"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <circle cx="180" cy="30" r="4" fill="#FFC247" />
          </svg>

        </div>
      </div>
    </section>
  );
}

