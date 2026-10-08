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
    name: "LADAKH",
    country: "India",
    coords: "34.15° N, 77.57° E",
    style: "font-heading text-4xl sm:text-6xl lg:text-7xl",
    vibe: "High Passes & Monasteries",
  },
  {
    id: "02",
    name: "SPITI",
    country: "India",
    coords: "32.24° N, 78.03° E",
    style: "font-sans font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl",
    vibe: "Moonscapes & Starry Skies",
  },
  {
    id: "03",
    name: "MEGHALAYA",
    country: "India",
    coords: "25.57° N, 91.89° E",
    style: "font-heading italic font-light text-4xl sm:text-6xl lg:text-7xl",
    vibe: "Living Root Bridges & Waterfalls",
  },
  {
    id: "04",
    name: "KASHMIR",
    country: "India",
    coords: "34.08° N, 74.79° E",
    style: "font-sans font-extrabold uppercase tracking-wide text-3xl sm:text-5xl lg:text-6xl",
    vibe: "Pine Valleys & Alpine Lakes",
  },
  {
    id: "05",
    name: "KERALA",
    country: "India",
    coords: "09.93° N, 76.26° E",
    style: "font-heading text-4xl sm:text-6xl lg:text-7xl",
    vibe: "Munnar Mist & Coconut Backwaters",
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
    name: "ANDAMAN",
    country: "India",
    coords: "11.62° N, 92.72° E",
    style: "font-mono font-medium tracking-tight text-3xl sm:text-5xl lg:text-6xl",
    vibe: "Turquoise Bays & Coral Reefs",
  },
  {
    id: "08",
    name: "HIMACHAL",
    country: "India",
    coords: "32.22° N, 77.18° E",
    style: "font-sans font-black tracking-tighter text-4xl sm:text-6xl lg:text-7xl",
    vibe: "Cedar Forests & Snow Peaks",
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
          {/* Row 1: Ladakh, Floating Landscape Image, Spiti */}
          <div className="flex flex-wrap items-center justify-between gap-6 sm:gap-8 pb-8 sm:pb-12 border-b border-border/60">
            {/* 01 LADAKH */}
            <Link
              href="#destination-ladakh"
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

            {/* Floating Image 01: Landscape Mountain Vista */}
            <div className="relative aspect-[16/10] w-64 sm:w-80 lg:w-96 overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-sm transition-transform duration-500 -rotate-1 hover:rotate-0 hover:scale-105">
              <Image
                src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80"
                alt="Ladakh high altitude mountain pass"
                fill
                sizes="384px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 text-white font-mono text-[10px] tracking-widest uppercase">
                LADAKH &bull; 34° N
              </div>
            </div>

            {/* 02 SPITI */}
            <Link
              href="#destination-spiti"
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

          {/* Row 2: Meghalaya, Kashmir, Floating Portrait Image, Andaman */}
          <div className="flex flex-wrap items-center justify-between gap-6 sm:gap-8 py-8 sm:py-12 border-b border-border/60">
            {/* 03 MEGHALAYA */}
            <Link
              href="#destination-meghalaya"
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
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                alt="Scenic pine valleys of Himachal"
                fill
                sizes="224px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 text-white font-mono text-[10px] tracking-widest uppercase">
                HIMACHAL &bull; 32° N
              </div>
            </div>

            {/* 04 KASHMIR */}
            <Link
              href="#destination-kashmir"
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

            {/* 07 ANDAMAN */}
            <Link
              href="#destination-andaman"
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

          {/* Row 3: Kerala, Postcard Square Image, Rajasthan, Himachal */}
          <div className="flex flex-wrap items-center justify-between gap-6 sm:gap-8 pt-8 sm:pt-12">
            {/* 05 KERALA */}
            <Link
              href="#destination-kerala"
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
                src="https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80"
                alt="Golden fortresses of Rajasthan"
                fill
                sizes="192px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2.5 text-white font-mono text-[9px] tracking-widest uppercase">
                POSTCARD &bull; RAJASTHAN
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

            {/* 08 HIMACHAL */}
            <Link
              href="#destination-himachal"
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
