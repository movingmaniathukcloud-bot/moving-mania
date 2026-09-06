"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Story {
  id: string;
  author: string;
  destination: string;
  region: string;
  date: string;
  coordinates: string;
  quote: string;
  note: string;
  image: string;
}

const STORIES: Story[] = [
  {
    id: "01",
    author: "MAYA",
    destination: "VIETNAM",
    region: "Hai Van Pass & Hoi An",
    date: "OCT 2026",
    coordinates: "16.1969° N, 108.1364° E",
    quote:
      "The trip I almost didn't take became the story I keep telling everyone. We rode old motorbikes over the pass in the rain, soaked through, and I haven't felt that alive in ten years.",
    note: "Hai Van Pass coastal overlook",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "02",
    author: "ARJUN",
    destination: "NEPAL",
    region: "Annapurna Base Camp",
    date: "NOV 2026",
    coordinates: "28.5300° N, 83.8780° E",
    quote:
      "I went for the mountains. I came back with a completely different idea of time. When you walk eight hours a day, tea at 4,000 metres tastes like the only thing that matters.",
    note: "Machapuchare sunrise lookout",
    image:
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "03",
    author: "ANIKA",
    destination: "JAPAN",
    region: "Kiso Valley & Kyoto",
    date: "NOV 2026",
    coordinates: "35.8342° N, 137.6481° E",
    quote:
      "Somewhere between the last sleeper train and the first cedar shrine at dawn, Japan stopped feeling unfamiliar. It felt like a place I had been looking for without knowing it.",
    note: "Magome-juku stone post path",
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1600&q=80",
  },
];

export function TravellerStories() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const currentStory = STORIES[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STORIES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + STORIES.length) % STORIES.length);
  };

  return (
    <section
      id="stories"
      aria-label="Traveller Stories"
      className="relative w-full border-t border-border/70 bg-background py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Masthead Header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4 text-xs sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              MM / ROAD NOTES
            </span>
            <span className="text-border/80" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Dispatches From Explorers
            </span>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
              0{activeIndex + 1} / 0{STORIES.length}
            </span>
            <span
              className="hidden font-mono text-[11px] text-border/80 sm:inline"
              aria-hidden="true"
            >
              •
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/70 sm:inline">
              VOICES FROM THE ROUTE
            </span>
          </div>
        </div>

        {/* Lead Editorial Statement */}
        <div className="mb-14 max-w-3xl sm:mb-18">
          <h2 className="font-heading text-4xl font-normal leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            THE BEST PART
            <br />
            WASN&apos;T THE PLACE.
            <br />
            <span className="italic text-brand-accent">
              IT WAS THE STORY.
            </span>
          </h2>
          <p className="mt-4 max-w-md text-base font-normal leading-relaxed text-foreground/75 sm:text-lg">
            Personal notes, unexpected turns, and the moments that never made it
            to the itinerary.
          </p>
        </div>

        {/* Asymmetric Editorial Story Feature */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* Left Column (7 cols): Active Quote & Attributions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            {/* Semantic Blockquote with Smooth Fade Transition */}
            <div className="min-h-[160px] sm:min-h-[190px]">
              <blockquote className="font-heading text-2xl font-normal leading-relaxed text-foreground transition-opacity duration-500 sm:text-3xl lg:text-4xl">
                &ldquo;{currentStory.quote}&rdquo;
              </blockquote>
            </div>

            {/* Traveller Attribution */}
            <div className="mt-8 border-t border-border/70 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-sm font-semibold tracking-wider text-brand-accent">
                      {currentStory.author}
                    </span>
                    <span className="text-border" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-foreground">
                      {currentStory.destination}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {currentStory.region} &bull; {currentStory.date}
                  </p>
                </div>

                {/* Geographic Stamp */}
                <div className="font-mono text-[11px] tracking-wider text-muted-foreground/80">
                  {currentStory.coordinates}
                </div>
              </div>
            </div>

            {/* Story Switcher Navigation Bar */}
            <div className="mt-10 flex items-center justify-between border-t border-border/70 pt-6 sm:mt-12">
              {/* Direct Story Tabs */}
              <div
                role="tablist"
                aria-label="Select traveller story"
                className="flex items-center gap-2 sm:gap-3"
              >
                {STORIES.map((story, idx) => {
                  const isActive = activeIndex === idx;

                  return (
                    <button
                      key={story.id}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`story-panel-${story.id}`}
                      id={`story-tab-${story.id}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`group flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "border-brand-accent bg-brand-accent text-white"
                          : "border-border/80 text-muted-foreground hover:border-foreground hover:text-foreground"
                      }`}
                    >
                      <span>0{story.id}</span>
                      <span className="hidden uppercase sm:inline">
                        {story.author}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous story"
                  className="flex size-9 items-center justify-center rounded-full border border-border/80 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next story"
                  className="flex size-9 items-center justify-center rounded-full border border-border/80 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Candid Photo Frame */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border/80 bg-card p-3 shadow-xs sm:rounded-3xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted sm:rounded-2xl">
                {STORIES.map((story, i) => (
                  <Image
                    key={story.id}
                    src={story.image}
                    alt={`${story.author}'s journey in ${story.destination}`}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1024px) 100vw, 450px"
                    className={`object-cover transition-all duration-700 ease-out ${
                      activeIndex === i
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0 pointer-events-none"
                    }`}
                  />
                ))}

                {/* Subtle Postcard Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Corner Inset Tag */}
                <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-white backdrop-blur-xs">
                  DISPATCH #{currentStory.id}
                </div>

                {/* Bottom Photo Caption */}
                <div className="absolute right-5 bottom-5 left-5 text-white">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brand-accent">
                    {currentStory.destination}
                  </span>
                  <p className="mt-1 font-heading text-lg sm:text-xl font-normal leading-snug text-white">
                    &ldquo;{currentStory.note}&rdquo;
                  </p>
                </div>
              </div>

              {/* Bottom Postcard Border Note */}
              <div className="mt-3 flex items-center justify-between px-2 py-1 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
                <span className="uppercase tracking-wider">
                  Unfiltered Expedition Story
                </span>
                <span className="text-foreground">MM Archive</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
