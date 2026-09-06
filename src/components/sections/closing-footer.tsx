import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "TRIPS", href: "#journeys" },
  { label: "DESTINATIONS", href: "#destinations" },
  { label: "EXPERIENCES", href: "#styles" },
  { label: "ABOUT", href: "#manifesto" },
  { label: "JOURNAL", href: "#stories" },
];

const SOCIAL_LINKS = [
  { label: "INSTAGRAM", href: "https://instagram.com" },
  { label: "LINKEDIN", href: "https://linkedin.com" },
];

export function ClosingFooter() {
  return (
    <div className="relative w-full bg-[#111213] text-[#f5f3ec] selection:bg-brand-accent selection:text-white">
      {/* FINAL CLOSING CHAPTER */}
      <section
        id="closing"
        aria-label="Closing Dispatch"
        className="relative w-full pt-16 sm:pt-24 lg:pt-32 pb-20 sm:pb-28 lg:pb-36"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Metadata Dispatch Bar */}
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 text-xs sm:mb-16">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
                MM / LAST DISPATCH
              </span>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a8a49c]">
                Open Waypoint
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[#a8a49c]">
              <span className="uppercase tracking-[0.18em]">ROUTE / OPEN</span>
              <span className="font-mono text-[11px] text-white/20" aria-hidden="true">
                •
              </span>
              <span className="uppercase tracking-[0.16em] text-white/70">
                MM / 014
              </span>
              <span className="hidden font-mono text-[11px] text-white/20 sm:inline" aria-hidden="true">
                •
              </span>
              <span className="hidden uppercase tracking-[0.16em] text-white/60 sm:inline">
                END OF THE ROAD / NOT REALLY
              </span>
            </div>
          </div>

          {/* Asymmetric Closing Grid */}
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column (7 cols): Editorial Typography & CTA */}
            <div className="lg:col-span-7">
              <h2 className="font-heading text-6xl font-normal leading-[0.88] tracking-tight sm:text-8xl lg:text-8xl xl:text-9xl">
                <span className="text-white block">SEE YOU</span>
                <span className="italic text-brand-accent inline-block -translate-x-2 sm:-translate-x-4 lg:-translate-x-6">
                  SOMEWHERE.
                </span>
              </h2>

              <div className="mt-8 sm:mt-12 max-w-xl space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-accent font-medium sm:text-sm">
                  THE WORLD IS TOO BIG TO STAY STILL.
                </p>
                <p className="text-base sm:text-lg font-normal leading-relaxed text-[#d1cec4]">
                  Wherever you go next, make it worth the story.
                </p>
              </div>

              {/* Editorial Call to Action */}
              <div className="mt-10 sm:mt-14">
                <a
                  href="#plan"
                  className="group inline-flex items-center gap-3 border-b-2 border-brand-accent pb-2 font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-white transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-4 focus-visible:ring-offset-[#111213]"
                >
                  <span>START A JOURNEY</span>
                  <ArrowUpRight
                    className="size-4 text-brand-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right Column (5 cols): Atmospheric Travel Image */}
            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden border border-white/15 bg-black/40">
                <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[4/3]">
                  <Image
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=85"
                    alt="Open highway cutting through a remote mountainous wilderness at golden hour"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 550px"
                    className="object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Image Inset Marginalia */}
                  <div className="absolute top-3 right-3 font-mono text-[10px] tracking-widest text-white/80 bg-black/50 px-2 py-0.5 border border-white/10">
                    MM / 014
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/85">
                    <span>WAYPOINT &bull; OPEN ROUTE</span>
                    <span className="text-white/60">NEXT DISPATCH &rarr;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEMANTIC FOOTER */}
      <footer
        aria-label="Site Footer"
        className="relative w-full border-t border-white/10 pt-16 sm:pt-20 pb-12 sm:pb-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Main Brand Name in Large Editorial Display */}
          <div className="mb-12 border-b border-white/10 pb-10 sm:mb-16 sm:pb-14">
            <span className="block font-heading text-4xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight text-white">
              MOVING MANIA
            </span>
          </div>

          {/* Asymmetric Footer Columns */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 items-start">
            {/* Nav Links Column */}
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a8a49c] block mb-5">
                INDEX
              </span>
              <nav aria-label="Footer Navigation">
                <ul className="space-y-3 font-mono text-xs uppercase tracking-wider">
                  {NAV_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-block text-[#d1cec4] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent py-0.5"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Direct Contact & Territories Column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a8a49c] block mb-3">
                  DISPATCH DESK
                </span>
                <a
                  href="mailto:hello@movingmania.com"
                  className="font-mono text-sm sm:text-base uppercase tracking-wider text-white hover:text-brand-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent inline-block"
                >
                  HELLO@MOVINGMANIA.COM
                </a>
              </div>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a8a49c] block mb-2">
                  OPERATING TERRITORIES
                </span>
                <p className="font-mono text-xs uppercase tracking-widest text-[#d1cec4]">
                  INDIA / ASIA / EUROPE / BEYOND
                </p>
              </div>
            </div>

            {/* Social Channels Column */}
            <div className="lg:col-span-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a8a49c] block mb-5">
                CHANNELS
              </span>
              <ul className="space-y-3 font-mono text-xs uppercase tracking-wider">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#d1cec4] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent py-0.5"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="size-3 text-brand-accent" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Colophon Bar */}
          <div className="mt-16 sm:mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-[#a8a49c]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>&copy; 2026 MOVING MANIA</span>
              <span className="text-white/20" aria-hidden="true">
                &bull;
              </span>
              <span className="text-[#d1cec4]">
                MADE FOR PEOPLE WHO MOVE.
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-white/50">
              <span>END OF THE ROAD / NOT REALLY</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
