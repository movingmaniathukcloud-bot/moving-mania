"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface TravelStyle {
  id: string;
  title: string;
  tagline: string;
  description: string;
  vibe: string;
  pace: string;
  groupSize: string;
  image: string;
}

const TRAVEL_STYLES: TravelStyle[] = [
  {
    id: "01",
    title: "SOLO",
    tagline: "For the curious ones.",
    description:
      "Move entirely on your own rhythm. Take the detour, linger at sunset, and turn strangers into campfire friends without having to check anyone else's schedule.",
    vibe: "Autonomous & Reflective",
    pace: "Yours to Decide",
    groupSize: "1 Explorer",
    image:
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "02",
    title: "WITH SOMEONE",
    tagline: "Two tickets. One story.",
    description:
      "Shared horizons, quiet mornings with coffee in remote valleys, and inside jokes born on bumpy mountain buses. Built for partners, siblings, or ride-or-dies.",
    vibe: "Intimate & Memorable",
    pace: "Balanced Harmony",
    groupSize: "2 Explorers",
    image:
      "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "03",
    title: "WITH FRIENDS",
    tagline: "More people. More chaos.",
    description:
      "The stories you'll repeat at dinners for the next twenty years. Private villa takeovers, chartered wooden boats, and spontaneous swims in uncharted coves.",
    vibe: "High Energy & Spontaneous",
    pace: "Vibrant & Playful",
    groupSize: "4 — 8 Friends",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "04",
    title: "WITH A CREW",
    tagline: "Find your kind of people.",
    description:
      "Join a curated micro-group of like-minded explorers. Strangers at the arrival gate on day one; lifelong expedition crew sharing route maps by day ten.",
    vibe: "Community & Camaraderie",
    pace: "Curated & Immersive",
    groupSize: "8 — 14 Travelers",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1600&q=80",
  },
];

export function TravelStyles() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStyle = TRAVEL_STYLES[activeIndex];

  return (
    <section
      id="travel-styles"
      aria-label="Travel Styles"
      className="relative w-full border-t border-border/70 bg-background py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Masthead */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4 text-xs sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              MM / STYLE / 02
            </span>
            <span className="text-border/80" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Ways to Move
            </span>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
              PACE / YOURS
            </span>
            <span
              className="hidden font-mono text-[11px] text-border/80 sm:inline"
              aria-hidden="true"
            >
              •
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/70 sm:inline">
              4 TRAVEL FORMATS
            </span>
          </div>
        </div>

        {/* Asymmetric Composition: Left Dominant Image Frame, Right Editorial Content */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column (Desktop 5 cols): Dominant Cinematic Image Frame */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 overflow-hidden rounded-2xl border border-border/80 bg-card p-3 shadow-xs">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-muted">
                {TRAVEL_STYLES.map((style, i) => (
                  <Image
                    key={style.id}
                    src={style.image}
                    alt={`${style.title} travel format experience`}
                    fill
                    priority={i === 0}
                    sizes="460px"
                    className={`object-cover transition-all duration-700 ease-out ${
                      activeIndex === i
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0 pointer-events-none"
                    }`}
                  />
                ))}

                {/* Gradient Overlay for Inset Details */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Inset Chip */}
                <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/40 px-3.5 py-1 font-mono text-[10px] tracking-widest uppercase text-white backdrop-blur-xs">
                  FORMAT {activeStyle.id}
                </div>

                {/* Bottom Inset Details */}
                <div className="absolute right-5 bottom-5 left-5 text-white">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-accent">
                    {activeStyle.vibe}
                  </span>
                  <h3 className="font-heading text-3xl font-normal tracking-tight text-white mt-1">
                    {activeStyle.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/80 font-normal">
                    {activeStyle.tagline}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2 font-mono text-[10px] tracking-wider text-white/80">
                    <span>PACE: {activeStyle.pace}</span>
                    <span>SIZE: {activeStyle.groupSize}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-3 flex items-center justify-between px-2 py-1 font-mono text-[11px] text-muted-foreground">
                <span className="uppercase tracking-wider">
                  Curated Travel Pace
                </span>
                <span className="text-foreground">Moving Mania Format</span>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop 7 cols): Heading & Interactive Travel Modes */}
          <div className="flex flex-col lg:col-span-7">
            {/* Editorial Heading */}
            <div className="mb-8 lg:mb-12">
              <h2 className="font-heading text-4xl font-normal leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                HOW DO YOU
                <br />
                WANT TO <span className="italic text-brand-accent">MOVE?</span>
              </h2>
              <p className="mt-4 max-w-lg text-base font-normal leading-relaxed text-foreground/75 sm:text-lg">
                Different people. Different pace. Same need to get moving.
              </p>
            </div>

            {/* Interactive Travel Modes Accordion/List */}
            <div
              role="tablist"
              aria-label="Travel Modes"
              className="divide-y divide-border/70 border-y border-border/70"
            >
              {TRAVEL_STYLES.map((style, index) => {
                const isActive = activeIndex === index;

                return (
                  <div
                    key={style.id}
                    className="transition-colors group"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`travel-style-panel-${style.id}`}
                      id={`travel-style-tab-${style.id}`}
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      className="w-full py-6 sm:py-8 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm cursor-pointer"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        {/* Index & Title */}
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span
                            className={`font-mono text-xs transition-colors sm:text-sm ${
                              isActive
                                ? "text-brand-accent font-semibold"
                                : "text-muted-foreground group-hover:text-foreground"
                            }`}
                          >
                            {style.id}
                          </span>

                          <div>
                            <h3
                              className={`font-heading text-2xl sm:text-4xl lg:text-5xl font-normal tracking-tight transition-all duration-300 ${
                                isActive
                                  ? "text-foreground translate-x-1 sm:translate-x-2"
                                  : "text-foreground/45 group-hover:text-foreground/80"
                              }`}
                            >
                              {style.title}
                            </h3>
                            <p className="font-mono text-xs text-muted-foreground tracking-wide mt-1">
                              {style.tagline}
                            </p>
                          </div>
                        </div>

                        {/* Arrow Action Indicator */}
                        <div
                          className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                            isActive
                              ? "border-brand-accent bg-brand-accent text-white"
                              : "border-border/80 text-muted-foreground group-hover:border-foreground group-hover:text-foreground"
                          }`}
                        >
                          <ArrowUpRight className="size-4" />
                        </div>
                      </div>

                      {/* Expanded Narrative Context (Desktop & Mobile) */}
                      {isActive && (
                        <div
                          id={`travel-style-panel-${style.id}`}
                          role="tabpanel"
                          aria-labelledby={`travel-style-tab-${style.id}`}
                          className="mt-4 pl-8 sm:pl-12 pt-2 pr-4 transition-all duration-300 animate-in fade-in"
                        >
                          <p className="text-sm sm:text-base font-normal leading-relaxed text-foreground/80 max-w-xl">
                            {style.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                            <span>Vibe: <strong className="text-foreground font-medium">{style.vibe}</strong></span>
                            <span>•</span>
                            <span>Group: <strong className="text-foreground font-medium">{style.groupSize}</strong></span>
                          </div>
                        </div>
                      )}

                      {/* Mobile Inline Image Strip */}
                      <div className="mt-4 overflow-hidden rounded-xl border border-border/80 lg:hidden">
                        <div className="relative aspect-[16/9] w-full">
                          <Image
                            src={style.image}
                            alt={`${style.title} travel journey`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 450px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-3 text-white">
                            <span className="font-mono text-[10px] uppercase tracking-widest text-brand-accent">
                              {style.pace}
                            </span>
                            <p className="font-heading text-lg font-normal">{style.title}</p>
                          </div>
                          <div className="absolute bottom-3 right-3 font-mono text-[10px] text-white/80">
                            {style.groupSize}
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Bottom Section Link */}
            <div className="mt-8 flex items-center justify-between pt-2 text-muted-foreground sm:mt-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                EVERY TRIP CAN BE ADAPTED TO YOUR STYLE
              </span>
              <Link
                href="#plan"
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:text-brand-accent"
              >
                <span>Find Your Match</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
