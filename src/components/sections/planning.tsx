"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Check } from "lucide-react";

export function Planning() {
  const [destination, setDestination] = useState("");
  const [timing, setTiming] = useState("Whenever");
  const [travelers, setTravelers] = useState("Just me");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section
      id="plan"
      aria-label="Trip Planning"
      className="relative w-full border-t border-border/70 bg-background py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Masthead */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4 text-xs sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              MM / PLAN
            </span>
            <span className="text-border/80" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Bespoke Expeditions
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
            <span className="uppercase tracking-[0.18em]">ROUTE / OPEN</span>
            <span
              className="hidden font-mono text-[11px] text-border/80 sm:inline"
              aria-hidden="true"
            >
              •
            </span>
            <span className="hidden uppercase tracking-[0.16em] text-foreground/70 sm:inline">
              START ANYWHERE
            </span>
          </div>
        </div>

        {/* Asymmetric Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Left Column (5 cols): Large Editorial Headline */}
          <div className="lg:col-span-5">
            <h2 className="font-heading text-5xl font-normal leading-[0.92] tracking-tight text-foreground sm:text-7xl lg:text-7xl xl:text-8xl">
              WHERE DO YOU
              <br />
              WANT TO <span className="italic text-brand-accent">GO?</span>
            </h2>

            <div className="mt-8 hidden lg:block border-l-2 border-brand-accent pl-4 font-mono text-xs text-muted-foreground space-y-1">
              <p className="uppercase tracking-widest text-foreground font-medium">
                STEP 01 OF THE JOURNEY
              </p>
              <p>No deposit &bull; No fixed itinerary</p>
              <p>Pure expedition curation</p>
            </div>
          </div>

          {/* Right Column (7 cols): Supporting Copy & Editorial Form Controls */}
          <div className="lg:col-span-7">
            <div className="mb-8 sm:mb-10">
              <p className="text-base font-normal leading-relaxed text-foreground/80 sm:text-lg">
                Tell us the place. We&apos;ll figure out the rest.
              </p>
            </div>

            {/* Inline Confirmation State vs Interactive Form */}
            {isSubmitted ? (
              <div className="rounded-2xl border border-brand-accent/40 bg-card p-8 sm:p-12 transition-all duration-500">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-brand-accent">
                  <Check className="size-4" />
                  <span>EXPEDITION INTAKE RECORDED</span>
                </div>

                <h3 className="mt-4 font-heading text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
                  GOOD CHOICE.
                  <br />
                  <span className="italic text-brand-accent">
                    WE&apos;LL START WITH THAT.
                  </span>
                </h3>

                <p className="mt-4 text-sm sm:text-base text-foreground/75 leading-relaxed max-w-md">
                  We&apos;ve registered your curiosity for{" "}
                  <strong className="text-foreground font-semibold">
                    {destination || "an uncharted horizon"}
                  </strong>{" "}
                  with a party of{" "}
                  <strong className="text-foreground font-semibold">
                    {travelers}
                  </strong>{" "}
                  planning for{" "}
                  <strong className="text-foreground font-semibold">
                    {timing.toLowerCase()}
                  </strong>
                  . An expedition curator will reach out with the initial route
                  sketch.
                </p>

                <div className="mt-8 pt-6 border-t border-border/70 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    MM / CONFIRMATION 01
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setDestination("");
                    }}
                    className="font-mono text-xs uppercase tracking-wider text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm py-1 px-2"
                  >
                    Adjust Details &larr;
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col">
                <div className="divide-y divide-border/70 border-y border-border/70">
                  {/* Field 1: Destination */}
                  <div className="group/field py-6 sm:py-8 transition-colors">
                    <label
                      htmlFor="destination-input"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground group-focus-within/field:text-brand-accent transition-colors"
                    >
                      01 / DESTINATION
                    </label>
                    <div className="mt-2 flex items-center justify-between">
                      <input
                        id="destination-input"
                        type="text"
                        required
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Where are you dreaming of?"
                        className="w-full bg-transparent font-heading text-2xl sm:text-3xl text-foreground placeholder:text-muted-foreground/40 placeholder:font-normal focus:outline-none"
                      />
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 shrink-0 text-muted-foreground/40 group-focus-within/field:text-brand-accent transition-colors"
                      />
                    </div>
                  </div>

                  {/* Field 2: Timing */}
                  <div className="group/field py-6 sm:py-8 transition-colors">
                    <label
                      htmlFor="timing-select"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground group-focus-within/field:text-brand-accent transition-colors"
                    >
                      02 / WHEN ARE YOU THINKING?
                    </label>
                    <div className="relative mt-2 flex items-center">
                      <select
                        id="timing-select"
                        value={timing}
                        onChange={(e) => setTiming(e.target.value)}
                        className="w-full appearance-none bg-transparent font-heading text-2xl sm:text-3xl text-foreground focus:outline-none cursor-pointer pr-8"
                      >
                        <option value="Whenever" className="bg-background text-foreground">
                          Whenever
                        </option>
                        <option
                          value="Next 3 months"
                          className="bg-background text-foreground"
                        >
                          Next 3 months
                        </option>
                        <option
                          value="Later this year"
                          className="bg-background text-foreground"
                        >
                          Later this year
                        </option>
                        <option
                          value="Not sure yet"
                          className="bg-background text-foreground"
                        >
                          Not sure yet
                        </option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 size-5 text-muted-foreground group-focus-within/field:text-brand-accent transition-transform duration-200 group-focus-within/field:rotate-180"
                      />
                    </div>
                  </div>

                  {/* Field 3: Travelers */}
                  <div className="group/field py-6 sm:py-8 transition-colors">
                    <label
                      htmlFor="travelers-select"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground group-focus-within/field:text-brand-accent transition-colors"
                    >
                      03 / WHO&apos;S COMING?
                    </label>
                    <div className="relative mt-2 flex items-center">
                      <select
                        id="travelers-select"
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)}
                        className="w-full appearance-none bg-transparent font-heading text-2xl sm:text-3xl text-foreground focus:outline-none cursor-pointer pr-8"
                      >
                        <option value="Just me" className="bg-background text-foreground">
                          Just me
                        </option>
                        <option
                          value="Me + someone"
                          className="bg-background text-foreground"
                        >
                          Me + someone
                        </option>
                        <option value="Friends" className="bg-background text-foreground">
                          Friends
                        </option>
                        <option
                          value="Small group"
                          className="bg-background text-foreground"
                        >
                          Small group
                        </option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 size-5 text-muted-foreground group-focus-within/field:text-brand-accent transition-transform duration-200 group-focus-within/field:rotate-180"
                      />
                    </div>
                  </div>
                </div>

                {/* Form Footer: CTA & Reassurance */}
                <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-foreground px-8 py-4 text-sm font-medium tracking-wide text-background transition-all duration-300 hover:bg-brand-accent hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>START PLANNING</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>

                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    NO PERFECT PLAN REQUIRED.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
