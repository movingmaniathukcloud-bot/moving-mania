import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface Principle {
  number: string;
  title: string;
  tagline: string;
  description: string;
}

const PRINCIPLES: Principle[] = [
  {
    number: "01",
    title: "SMALLER GROUPS",
    tagline: "More room for the unexpected.",
    description:
      "When a table only seats eight, everyone listens to the same joke. We cap every expedition so you travel with friends, not a crowd.",
  },
  {
    number: "02",
    title: "SLOWER ROUTES",
    tagline: "Because rushing isn't travelling.",
    description:
      "We would rather know one valley deeply than tick ten cities off a checklist. Extra days built into the route for wandering off-script.",
  },
  {
    number: "03",
    title: "LOCAL MOMENTS",
    tagline: "The best places aren't on the map.",
    description:
      "Family-run roadside noodle stalls, secluded river swimming holes, and trails known only to shepherds. We travel through front doors, not turnstiles.",
  },
  {
    number: "04",
    title: "PEOPLE FIRST",
    tagline: "Come for the destination. Stay for the crew.",
    description:
      "The mountains and coastlines are the backdrop; the people you share the thermos with are what you remember ten years later.",
  },
];

export function Manifesto() {
  return (
    <section
      id="manifesto"
      aria-label="Brand Manifesto"
      className="relative w-full border-t border-border/70 bg-background py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Masthead Header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4 text-xs sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              MM / MANIFESTO
            </span>
            <span className="text-border/80" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              The Moving Ethos
            </span>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
              OUR PHILOSOPHY
            </span>
            <span
              className="hidden font-mono text-[11px] text-border/80 sm:inline"
              aria-hidden="true"
            >
              •
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/70 sm:inline">
              04 CORE COMMITMENTS
            </span>
          </div>
        </div>

        {/* Oversized Manifesto Statement */}
        <div className="mb-14 sm:mb-20">
          <h2 className="font-heading text-5xl font-normal leading-[0.92] tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-[6.75rem] xl:text-[7.75rem]">
            WE DON&apos;T PLAN
            <br />
            TRIPS.
            <br />
            WE PLAN{" "}
            <span className="italic text-brand-accent">STORIES.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base font-normal leading-relaxed text-foreground/75 sm:text-lg">
            Travel should shake the dust off your routine. We build journeys
            designed to linger in memory long after your bags are unpacked.
          </p>
        </div>

        {/* Editorial Composition: Principles on Left, Atmospheric Image on Right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column (7 cols): Vertical Interactive Principle List */}
          <div className="lg:col-span-7">
            <div className="group/list divide-y divide-border/70 border-y border-border/70">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  tabIndex={0}
                  className="group/item py-6 transition-all duration-300 sm:py-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm cursor-default"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-muted-foreground transition-colors group-hover/item:text-brand-accent group-focus/item:text-brand-accent sm:text-sm">
                        {item.number}
                      </span>

                      <div>
                        <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-foreground transition-all duration-300 group-hover/list:text-foreground/45 group-hover/item:!text-foreground group-focus/item:!text-foreground group-hover/item:translate-x-1">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-brand-accent">
                          {item.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-all duration-300 group-hover/item:border-brand-accent group-hover/item:bg-brand-accent group-hover/item:text-white group-focus/item:border-brand-accent group-focus/item:bg-brand-accent group-focus/item:text-white">
                      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                    </div>
                  </div>

                  <p className="mt-4 pl-8 sm:pl-10 text-sm font-normal leading-relaxed text-foreground/75 sm:text-base max-w-xl transition-colors group-hover/item:text-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Sub-bar Note */}
            <div className="mt-8 flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span className="uppercase tracking-widest">
                NO TOUR BUSES &bull; NO STAMPEDE
              </span>
              <span className="text-foreground font-medium uppercase tracking-wider">
                100% UNFILTERED
              </span>
            </div>
          </div>

          {/* Right Column (5 cols): Single Dominant Atmospheric Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border/80 bg-card p-3 shadow-xs sm:rounded-3xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted sm:rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=1600&q=80"
                  alt="Two explorers sharing a scenic viewpoint moment in nature"
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                />

                {/* Subtle Gradient Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Corner Badge */}
                <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-white backdrop-blur-xs">
                  MM / ETHOS
                </div>

                {/* Bottom Photo Caption */}
                <div className="absolute right-5 bottom-5 left-5 text-white">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brand-accent">
                    THE HUMAN ELEMENT
                  </span>
                  <p className="mt-1 font-heading text-xl font-normal leading-snug text-white">
                    &ldquo;Real moments happen when the rigid plan gets
                    tossed.&rdquo;
                  </p>
                  <p className="mt-2 font-mono text-[10px] tracking-wider text-white/75">
                    HIGH PASS &bull; 4,200M
                  </p>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-3 flex items-center justify-between px-2 py-1 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
                <span className="uppercase tracking-wider">
                  Bespoke Slow Expeditions
                </span>
                <span className="text-foreground">Moving Mania</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
