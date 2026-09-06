import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Journey {
  number: string;
  code: string;
  destination: string;
  title: string;
  description: string;
  duration: string;
  style: string;
  price: string;
  date: string;
  image: string;
  aspectRatio: string;
  imagePosition: "left" | "right";
}

const JOURNEYS: Journey[] = [
  {
    number: "01",
    code: "MM / 024",
    destination: "VIETNAM",
    title: "North to South",
    description:
      "From lantern-lit alleyways in Hoi An to overnight sleeper trains, mist-covered mountain passes, and kayaking through secluded limestone bays.",
    duration: "12 DAYS",
    style: "SMALL GROUP",
    price: "FROM ₹48,900",
    date: "SEP — OCT 2026",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
    aspectRatio: "aspect-[16/10] lg:aspect-[16/11]",
    imagePosition: "left",
  },
  {
    number: "02",
    code: "MM / 031",
    destination: "NEPAL",
    title: "Annapurna Sanctuary",
    description:
      "Glacial river crossings, ancient rhododendron forests, and quiet tea-house mornings waking up surrounded by 8,000-metre snow peaks.",
    duration: "14 DAYS",
    style: "EXPEDITION CREW",
    price: "FROM ₹54,500",
    date: "OCT — NOV 2026",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80",
    aspectRatio: "aspect-[16/10] lg:aspect-[4/3]",
    imagePosition: "right",
  },
  {
    number: "03",
    code: "MM / 018",
    destination: "BALI & BEYOND",
    title: "Coast to Volcano",
    description:
      "Black-sand surf breaks, remote bamboo eco-dwellings, sunrise ridge treks above cloud inversions, and boat crossings to untamed Nusa Penida.",
    duration: "09 DAYS",
    style: "SOLO & DUO",
    price: "FROM ₹42,000",
    date: "JUL — AUG 2026",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
    aspectRatio: "aspect-[16/10] lg:aspect-[16/10]",
    imagePosition: "left",
  },
  {
    number: "04",
    code: "MM / 042",
    destination: "JAPAN",
    title: "Kyoto to the Alps",
    description:
      "Walking ancient stone-paved Nakasendo post trails, steaming outdoor cedar onsen baths, cedar forest shrines, and late-night noodle stalls.",
    duration: "11 DAYS",
    style: "SMALL GROUP",
    price: "FROM ₹88,000",
    date: "OCT — NOV 2026",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
    aspectRatio: "aspect-[16/10] lg:aspect-[4/3]",
    imagePosition: "right",
  },
];

export function Journeys() {
  return (
    <section
      id="journeys"
      aria-label="Curated Journeys"
      className="relative w-full border-t border-border/70 bg-background py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Masthead Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-border/70 pb-10 sm:mb-20 sm:pb-14 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
                MM / JOURNEYS / 2026—27
              </span>
              <span className="text-border/80" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Season Archive
              </span>
            </div>

            <h2 className="font-heading text-4xl font-normal tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              THE JOURNEYS
              <br />
              WE&apos;D <span className="italic text-brand-accent">PACK FOR</span>
            </h2>
          </div>

          <div className="max-w-xs text-left lg:text-right">
            <p className="text-sm font-normal leading-relaxed text-foreground/75 sm:text-base">
              Curated routes, slow detours, and small group departures worth
              clearing your calendar for.
            </p>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              04 FEATURED EXPEDITIONS
            </div>
          </div>
        </div>

        {/* Editorial Trip Rows Archive */}
        <div className="flex flex-col divide-y divide-border/70">
          {JOURNEYS.map((trip) => {
            const isImageLeft = trip.imagePosition === "left";

            return (
              <article
                key={trip.number}
                className="group py-12 sm:py-16 lg:py-20 transition-colors"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14 lg:items-center">
                  {/* Image Column */}
                  <div
                    className={`w-full ${
                      isImageLeft
                        ? "lg:col-span-7 lg:order-1"
                        : "lg:col-span-7 lg:order-2"
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-muted">
                      <div className={`relative w-full ${trip.aspectRatio}`}>
                        <Image
                          src={trip.image}
                          alt={`${trip.title} expedition in ${trip.destination}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 750px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />

                        {/* Subtle Overlay Gradient */}
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                          aria-hidden="true"
                        />

                        {/* Inset Top Corner Badges */}
                        <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[10px] tracking-widest text-white backdrop-blur-xs sm:top-5 sm:left-5">
                          {trip.code}
                        </div>

                        <div className="absolute top-4 right-4 font-mono text-[11px] tracking-wider text-white/90 sm:top-5 sm:right-5">
                          {trip.duration}
                        </div>

                        {/* Inset Bottom Route & Date */}
                        <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-white sm:right-5 sm:bottom-5 sm:left-5">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-brand-accent font-medium">
                            {trip.style}
                          </span>
                          <span className="font-mono text-[11px] tracking-wider text-white/80">
                            {trip.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Information Column */}
                  <div
                    className={`flex flex-col justify-center ${
                      isImageLeft
                        ? "lg:col-span-5 lg:order-2 lg:pl-4"
                        : "lg:col-span-5 lg:order-1 lg:pr-4"
                    }`}
                  >
                    {/* Index & Destination Masthead */}
                    <div className="mb-3 flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-brand-accent sm:text-sm">
                        {trip.number}
                      </span>
                      <span className="text-border" aria-hidden="true">
                        /
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {trip.destination}
                      </span>
                    </div>

                    {/* Trip Title */}
                    <h3 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-foreground transition-colors group-hover:text-brand-accent">
                      {trip.title}
                    </h3>

                    {/* Narrative Description */}
                    <p className="mt-4 text-base font-normal leading-relaxed text-foreground/75 sm:text-lg">
                      {trip.description}
                    </p>

                    {/* Trip Technical Metadata Row */}
                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border/60 pt-5 font-mono text-xs text-muted-foreground sm:gap-6">
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest text-muted-foreground/60">
                          Duration
                        </span>
                        <span className="font-medium text-foreground">
                          {trip.duration}
                        </span>
                      </div>
                      <div className="h-6 w-px bg-border/60" aria-hidden="true" />
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest text-muted-foreground/60">
                          Format
                        </span>
                        <span className="font-medium text-foreground">
                          {trip.style}
                        </span>
                      </div>
                      <div className="h-6 w-px bg-border/60" aria-hidden="true" />
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest text-muted-foreground/60">
                          Starting Price
                        </span>
                        <span className="font-medium text-foreground">
                          {trip.price}
                        </span>
                      </div>
                    </div>

                    {/* CTA Link */}
                    <div className="mt-8 pt-2">
                      <Link
                        href="#journey-details"
                        className="group/cta inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm py-1"
                      >
                        <span className="border-b border-foreground/40 pb-0.5 transition-colors group-hover/cta:border-brand-accent">
                          Explore Journey
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Section Archive Footer */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-8 sm:flex-row sm:items-center">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Custom dates &amp; private departures available upon request
          </span>

          <Link
            href="#all-journeys"
            className="group inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>View Full 2026/27 Catalog</span>
            <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
