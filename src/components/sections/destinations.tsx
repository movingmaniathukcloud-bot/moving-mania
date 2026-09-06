"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Destination {
  id: string;
  name: string;
  region: string;
  country: string;
  coordinates: string;
  image: string;
  season: string;
}

const DESTINATIONS: Destination[] = [
  {
    id: "01",
    name: "Bali",
    country: "Indonesia",
    region: "Southeast Asia",
    coordinates: "08.3405° S, 115.0920° E",
    season: "Apr — Oct",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "02",
    name: "Vietnam",
    country: "Vietnam",
    region: "Southeast Asia",
    coordinates: "20.9101° N, 107.1839° E",
    season: "Oct — Apr",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "03",
    name: "Japan",
    country: "Japan",
    region: "East Asia",
    coordinates: "35.0116° N, 135.7681° E",
    season: "Mar — May / Oct — Nov",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "04",
    name: "Nepal",
    country: "Nepal",
    region: "Himalayas",
    coordinates: "28.3949° N, 84.1240° E",
    season: "Sep — Nov",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "05",
    name: "Italy",
    country: "Italy",
    region: "Southern Europe",
    coordinates: "44.1461° N, 09.6439° E",
    season: "May — Sep",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "06",
    name: "Rajasthan",
    country: "India",
    region: "South Asia",
    coordinates: "26.9124° N, 75.7873° E",
    season: "Oct — Mar",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
  },
];

const CATEGORIES = ["ALL", "ASIA", "EUROPE", "INDIA", "BEYOND"] as const;

export function Destinations() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeDest = DESTINATIONS[activeIndex];

  return (
    <section
      id="destinations"
      aria-label="Destinations"
      className="relative w-full border-t border-border/70 bg-background py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-border/70 pb-10 sm:pb-14 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
                MM / ATLAS
              </span>
              <span className="text-border/80" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Season 2026—27
              </span>
            </div>

            <h2 className="font-heading text-4xl font-normal tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              WHERE ARE YOU{" "}
              <span className="italic text-brand-accent">GOING?</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end lg:text-right">
            <p className="max-w-xs text-sm font-normal leading-relaxed text-foreground/75 sm:text-base">
              Pick a direction. We&apos;ll take care of the rest.
            </p>

            {/* Category Filter Chips */}
            <div
              role="tablist"
              aria-label="Destination region filter"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "bg-foreground text-background"
                        : "border border-border/80 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Editorial Exploration Area */}
        <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
          {/* Left Column: Interactive Destination List */}
          <div className="flex flex-col lg:col-span-7">
            <div
              className="group/list divide-y divide-border/60 border-b border-border/60"
              onMouseLeave={() => setActiveIndex(0)}
            >
              {DESTINATIONS.map((dest, index) => {
                const isCurrent = activeIndex === index;

                return (
                  <Link
                    key={dest.id}
                    href={`#destination-${dest.name.toLowerCase()}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className="group/item flex flex-col py-6 transition-all sm:py-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      {/* Left: Index & Destination Name */}
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-mono text-xs text-muted-foreground transition-colors group-hover/item:text-brand-accent sm:text-sm">
                          {dest.id}
                        </span>

                        <span
                          className={`font-heading text-3xl font-normal tracking-tight transition-all duration-300 sm:text-5xl lg:text-6xl ${
                            isCurrent
                              ? "text-foreground translate-x-1 sm:translate-x-2"
                              : "text-foreground/40 group-hover/list:text-foreground/30 hover:!text-foreground"
                          }`}
                        >
                          {dest.name}
                        </span>
                      </div>

                      {/* Right: Region & Indicator */}
                      <div className="flex items-center gap-3 text-right">
                        <div className="hidden flex-col items-end sm:flex">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                            {dest.country}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground/60">
                            {dest.season}
                          </span>
                        </div>

                        <div
                          className={`flex size-8 items-center justify-center rounded-full border transition-all ${
                            isCurrent
                              ? "border-brand-accent bg-brand-accent text-white"
                              : "border-border/80 text-muted-foreground group-hover/item:border-foreground group-hover/item:text-foreground"
                          }`}
                        >
                          <ArrowUpRight className="size-4" />
                        </div>
                      </div>
                    </div>

                    {/* Mobile-Only Inline Preview Image */}
                    <div className="mt-4 overflow-hidden rounded-xl border border-border/80 lg:hidden">
                      <div className="relative aspect-[16/9] w-full">
                        <Image
                          src={dest.image}
                          alt={`${dest.name}, ${dest.country} travel expedition`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 400px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 text-white">
                          <p className="font-mono text-[10px] uppercase tracking-widest opacity-80">
                            {dest.region}
                          </p>
                          <p className="font-heading text-lg">{dest.name}</p>
                        </div>
                        <div className="absolute bottom-3 right-3 font-mono text-[10px] tracking-wider text-white/80">
                          {dest.coordinates}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* List Footer Note */}
            <div className="mt-8 flex items-center justify-between text-muted-foreground sm:mt-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                SHOWING 06 OF 24 CURATED DESTINATIONS
              </span>
              <Link
                href="#all-destinations"
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:text-brand-accent"
              >
                <span>View Full Atlas</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Sticky Dominant Preview Frame (Desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 overflow-hidden rounded-2xl border border-border/80 bg-card p-3 shadow-xs">
              {/* Image Frame Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted">
                {DESTINATIONS.map((dest, i) => (
                  <Image
                    key={dest.id}
                    src={dest.image}
                    alt={`${dest.name}, ${dest.country} travel experience`}
                    fill
                    priority={i === 0}
                    sizes="450px"
                    className={`object-cover transition-all duration-700 ease-out ${
                      activeIndex === i
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0 pointer-events-none"
                    }`}
                  />
                ))}

                {/* Subtle Gradient Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Inset Top Badge */}
                <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-white backdrop-blur-xs">
                  EXPEDITION {activeDest.id}
                </div>

                {/* Inset Bottom Details */}
                <div className="absolute right-5 bottom-5 left-5 text-white">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-accent">
                    {activeDest.region}
                  </p>
                  <h3 className="font-heading text-3xl font-normal tracking-tight text-white">
                    {activeDest.name},{" "}
                    <span className="italic font-light opacity-90">
                      {activeDest.country}
                    </span>
                  </h3>
                  <div className="mt-2 flex items-center justify-between border-t border-white/20 pt-2 font-mono text-[10px] tracking-wider text-white/80">
                    <span>{activeDest.coordinates}</span>
                    <span>BEST: {activeDest.season}</span>
                  </div>
                </div>
              </div>

              {/* Card Meta Footer */}
              <div className="mt-3 flex items-center justify-between px-2 py-1 font-mono text-[11px] text-muted-foreground">
                <span className="uppercase tracking-wider">
                  Bespoke Itineraries Available
                </span>
                <span className="text-foreground">Moving Mania Atlas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
