"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface PlaygroundDestination {
  id: string;
  name: string;
  country: string;
  coords: string;
  style: string;
  vibe: string;
}

const DESTINATIONS: PlaygroundDestination[] = [
  {
    id: "01",
    name: "BALI",
    country: "Indonesia",
    coords: "08.34° S, 115.09° E",
    style: "font-heading text-4xl sm:text-6xl lg:text-7xl",
    vibe: "Tropical Salt & Rice Terraces",
  },
  {
    id: "02",
    name: "TOKYO",
    country: "Japan",
    coords: "35.67° N, 139.65° E",
    style: "font-sans font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl",
    vibe: "Neon Alleyways & Midnight Ramen",
  },
  {
    id: "03",
    name: "NEPAL",
    country: "Himalayas",
    coords: "28.39° N, 84.12° E",
    style: "font-heading italic font-light text-4xl sm:text-6xl lg:text-7xl",
    vibe: "High Passes & Prayer Flags",
  },
  {
    id: "04",
    name: "VIETNAM",
    country: "Southeast Asia",
    coords: "16.19° N, 108.13° E",
    style: "font-sans font-extrabold uppercase tracking-wide text-3xl sm:text-5xl lg:text-6xl",
    vibe: "Coast Roads & Lantern Nights",
  },
  {
    id: "05",
    name: "ITALY",
    country: "Southern Europe",
    coords: "44.14° N, 09.64° E",
    style: "font-heading text-4xl sm:text-6xl lg:text-7xl",
    vibe: "Cliffside Lemon Groves & Aperitivo",
  },
  {
    id: "06",
    name: "RAJASTHAN",
    country: "India",
    coords: "26.91° N, 75.78° E",
    style: "font-heading italic font-light text-4xl sm:text-6xl lg:text-7xl",
    vibe: "Golden Fortresses & Thar Sand",
  },
  {
    id: "07",
    name: "LISBON",
    country: "Portugal",
    coords: "38.72° N, 09.13° W",
    style: "font-mono font-medium tracking-tight text-3xl sm:text-5xl lg:text-6xl",
    vibe: "Atlantic Winds & Yellow Trams",
  },
  {
    id: "08",
    name: "ICELAND",
    country: "Nordic Frontier",
    coords: "64.14° N, 21.94° W",
    style: "font-sans font-black tracking-tighter text-4xl sm:text-6xl lg:text-7xl",
    vibe: "Volcanic Plains & Glacial Lagoons",
  },
];

export function Playground() {
  const [activeDest, setActiveDest] = useState<PlaygroundDestination>(
    DESTINATIONS[0]
  );

  return (
    <section
      id="playground"
      aria-label="World Playground"
      className="relative w-full overflow-hidden border-t border-border/70 bg-background py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Masthead */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4 text-xs sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              MM / PLAYGROUND
            </span>
            <span className="text-border/80" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Visual Collage
            </span>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
              ROUTE / OPEN
            </span>
            <span
              className="hidden font-mono text-[11px] text-border/80 sm:inline"
              aria-hidden="true"
            >
              •
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/70 sm:inline">
              GO SOMEWHERE
            </span>
          </div>
        </div>

        {/* Section Heading & Focus Descriptor */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <h2 className="font-heading text-5xl font-normal leading-[0.92] tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-[7rem]">
            THE WORLD
            <br />
            IS YOUR
            <br />
            <span className="italic text-brand-accent">PLAYGROUND.</span>
          </h2>

          {/* Dynamic Active Destination Indicator */}
          <div className="flex max-w-sm flex-col items-start gap-2 border-l-2 border-brand-accent pl-4 font-mono text-xs">
            <span className="uppercase tracking-[0.2em] text-brand-accent font-semibold">
              FOCUS / {activeDest.name}
            </span>
            <p className="text-sm font-normal text-foreground/80">
              {activeDest.vibe}
            </p>
            <span className="text-[11px] text-muted-foreground">
              {activeDest.coords} &bull; {activeDest.country}
            </span>
          </div>
        </div>

        {/* Editorial Collage Composition */}
        <div className="relative group/collage">
          {/* Row 1: Bali, Floating Landscape Image, Tokyo */}
          <div className="flex flex-wrap items-center justify-between gap-6 sm:gap-8 pb-8 sm:pb-12 border-b border-border/60">
            {/* 01 BALI */}
            <Link
              href="#destination-bali"
              onMouseEnter={() => setActiveDest(DESTINATIONS[0])}
              onFocus={() => setActiveDest(DESTINATIONS[0])}
              className="group/item inline-flex items-baseline gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span className="font-mono text-xs text-muted-foreground group-hover/item:text-brand-accent">
                01
              </span>
              <span
                className={`${DESTINATIONS[0].style} transition-all duration-300 text-foreground group-hover/collage:text-foreground/40 group-hover/item:!text-brand-accent group-hover/item:translate-x-1`}
              >
                {DESTINATIONS[0].name}
              </span>
              <ArrowUpRight className="size-5 opacity-0 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 text-brand-accent" />
            </Link>

            {/* Floating Image 01: Landscape Coastal Vista */}
            <div className="relative aspect-[16/10] w-64 sm:w-80 lg:w-96 overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-sm transition-transform duration-500 -rotate-1 hover:rotate-0 hover:scale-105">
              <Image
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
                alt="Turquoise ocean and coastal cliffs"
                fill
                sizes="384px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 text-white font-mono text-[10px] tracking-widest uppercase">
                COASTAL HORIZONS &bull; 08° S
              </div>
            </div>

            {/* 02 TOKYO */}
            <Link
              href="#destination-tokyo"
              onMouseEnter={() => setActiveDest(DESTINATIONS[1])}
              onFocus={() => setActiveDest(DESTINATIONS[1])}
              className="group/item inline-flex items-baseline gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span className="font-mono text-xs text-muted-foreground group-hover/item:text-brand-accent">
                02
              </span>
              <span
                className={`${DESTINATIONS[1].style} transition-all duration-300 text-foreground group-hover/collage:text-foreground/40 group-hover/item:!text-brand-accent group-hover/item:translate-x-1`}
              >
                {DESTINATIONS[1].name}
              </span>
              <ArrowUpRight className="size-5 opacity-0 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 text-brand-accent" />
            </Link>
          </div>

          {/* Row 2: Nepal, Vietnam, Floating Portrait Image, Lisbon */}
          <div className="flex flex-wrap items-center justify-between gap-6 sm:gap-8 py-8 sm:py-12 border-b border-border/60">
            {/* 03 NEPAL */}
            <Link
              href="#destination-nepal"
              onMouseEnter={() => setActiveDest(DESTINATIONS[2])}
              onFocus={() => setActiveDest(DESTINATIONS[2])}
              className="group/item inline-flex items-baseline gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span className="font-mono text-xs text-muted-foreground group-hover/item:text-brand-accent">
                03
              </span>
              <span
                className={`${DESTINATIONS[2].style} transition-all duration-300 text-foreground group-hover/collage:text-foreground/40 group-hover/item:!text-brand-accent group-hover/item:translate-x-1`}
              >
                {DESTINATIONS[2].name}
              </span>
              <ArrowUpRight className="size-5 opacity-0 transition-all duration-200 group-hover/item:opacity-100 text-brand-accent" />
            </Link>

            {/* Floating Image 02: Portrait Atmospheric Street */}
            <div className="relative aspect-[3/4] w-44 sm:w-56 overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-sm transition-transform duration-500 rotate-2 hover:rotate-0 hover:scale-105">
              <Image
                src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80"
                alt="Atmospheric lantern street in Kyoto at dusk"
                fill
                sizes="224px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 text-white font-mono text-[10px] tracking-widest uppercase">
                KYOTO &bull; 35° N
              </div>
            </div>

            {/* 04 VIETNAM */}
            <Link
              href="#destination-vietnam"
              onMouseEnter={() => setActiveDest(DESTINATIONS[3])}
              onFocus={() => setActiveDest(DESTINATIONS[3])}
              className="group/item inline-flex items-baseline gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span className="font-mono text-xs text-muted-foreground group-hover/item:text-brand-accent">
                04
              </span>
              <span
                className={`${DESTINATIONS[3].style} transition-all duration-300 text-foreground group-hover/collage:text-foreground/40 group-hover/item:!text-brand-accent group-hover/item:translate-x-1`}
              >
                {DESTINATIONS[3].name}
              </span>
              <ArrowUpRight className="size-5 opacity-0 transition-all duration-200 group-hover/item:opacity-100 text-brand-accent" />
            </Link>

            {/* 07 LISBON */}
            <Link
              href="#destination-lisbon"
              onMouseEnter={() => setActiveDest(DESTINATIONS[6])}
              onFocus={() => setActiveDest(DESTINATIONS[6])}
              className="group/item inline-flex items-baseline gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span className="font-mono text-xs text-muted-foreground group-hover/item:text-brand-accent">
                07
              </span>
              <span
                className={`${DESTINATIONS[6].style} transition-all duration-300 text-foreground group-hover/collage:text-foreground/40 group-hover/item:!text-brand-accent group-hover/item:translate-x-1`}
              >
                {DESTINATIONS[6].name}
              </span>
              <ArrowUpRight className="size-5 opacity-0 transition-all duration-200 group-hover/item:opacity-100 text-brand-accent" />
            </Link>
          </div>

          {/* Row 3: Italy, Postcard Square Image, Rajasthan, Iceland */}
          <div className="flex flex-wrap items-center justify-between gap-6 sm:gap-8 pt-8 sm:pt-12">
            {/* 05 ITALY */}
            <Link
              href="#destination-italy"
              onMouseEnter={() => setActiveDest(DESTINATIONS[4])}
              onFocus={() => setActiveDest(DESTINATIONS[4])}
              className="group/item inline-flex items-baseline gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span className="font-mono text-xs text-muted-foreground group-hover/item:text-brand-accent">
                05
              </span>
              <span
                className={`${DESTINATIONS[4].style} transition-all duration-300 text-foreground group-hover/collage:text-foreground/40 group-hover/item:!text-brand-accent group-hover/item:translate-x-1`}
              >
                {DESTINATIONS[4].name}
              </span>
              <ArrowUpRight className="size-5 opacity-0 transition-all duration-200 group-hover/item:opacity-100 text-brand-accent" />
            </Link>

            {/* Floating Image 03: Postcard Square */}
            <div className="relative aspect-square w-36 sm:w-48 overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-sm transition-transform duration-500 -rotate-2 hover:rotate-0 hover:scale-105">
              <Image
                src="https://images.unsplash.com/photo-1513682125134-86d77c4d9b28?auto=format&fit=crop&w=800&q=80"
                alt="Lisbon street tram and colorful architecture"
                fill
                sizes="192px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2.5 text-white font-mono text-[9px] tracking-widest uppercase">
                POSTCARD &bull; LISBOA
              </div>
            </div>

            {/* 06 RAJASTHAN */}
            <Link
              href="#destination-rajasthan"
              onMouseEnter={() => setActiveDest(DESTINATIONS[5])}
              onFocus={() => setActiveDest(DESTINATIONS[5])}
              className="group/item inline-flex items-baseline gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span className="font-mono text-xs text-muted-foreground group-hover/item:text-brand-accent">
                06
              </span>
              <span
                className={`${DESTINATIONS[5].style} transition-all duration-300 text-foreground group-hover/collage:text-foreground/40 group-hover/item:!text-brand-accent group-hover/item:translate-x-1`}
              >
                {DESTINATIONS[5].name}
              </span>
              <ArrowUpRight className="size-5 opacity-0 transition-all duration-200 group-hover/item:opacity-100 text-brand-accent" />
            </Link>

            {/* 08 ICELAND */}
            <Link
              href="#destination-iceland"
              onMouseEnter={() => setActiveDest(DESTINATIONS[7])}
              onFocus={() => setActiveDest(DESTINATIONS[7])}
              className="group/item inline-flex items-baseline gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span className="font-mono text-xs text-muted-foreground group-hover/item:text-brand-accent">
                08
              </span>
              <span
                className={`${DESTINATIONS[7].style} transition-all duration-300 text-foreground group-hover/collage:text-foreground/40 group-hover/item:!text-brand-accent group-hover/item:translate-x-1`}
              >
                {DESTINATIONS[7].name}
              </span>
              <ArrowUpRight className="size-5 opacity-0 transition-all duration-200 group-hover/item:opacity-100 text-brand-accent" />
            </Link>
          </div>
        </div>

        {/* Bottom Section Footnote */}
        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-border/70 pt-8 font-mono text-xs text-muted-foreground">
          <span className="uppercase tracking-[0.18em]">
            WHEREVER YOU LAND, MAKE IT COUNT
          </span>
          <Link
            href="#plan"
            className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-foreground hover:text-brand-accent transition-colors"
          >
            <span>Start an Expedition Anywhere</span>
            <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
