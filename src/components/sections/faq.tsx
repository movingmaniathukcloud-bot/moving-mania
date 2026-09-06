"use client";

import { useState } from "react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "01",
    question: "HOW DOES MOVING MANIA WORK?",
    answer:
      "We design small-group and independent journeys around places worth getting lost in. Pick a destination, tell us how you like to travel, and we'll help shape the route.",
  },
  {
    id: "02",
    question: "CAN I TRAVEL SOLO?",
    answer:
      "Absolutely. Some journeys are designed specifically for solo travellers, while others make it easy to join a small group and meet people along the way.",
  },
  {
    id: "03",
    question: "ARE TRIPS CUSTOMIZABLE?",
    answer:
      "Yes. Think of our journeys as a strong starting point, not a rigid script. Tell us what you want more or less of and we'll help shape the experience around you.",
  },
  {
    id: "04",
    question: "WHAT'S INCLUDED?",
    answer:
      "It depends on the journey. Each trip clearly outlines accommodation, experiences, transport, meals, and anything else included before you commit.",
  },
  {
    id: "05",
    question: "HOW DO I BOOK?",
    answer:
      "Start with the planning form. Tell us where you're thinking of going and roughly when. We'll take it from there and help you figure out the next step.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const scrollToPlanning = () => {
    const planningEl = document.getElementById("planning");
    if (planningEl) {
      planningEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="relative w-full border-t border-border/70 bg-background py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Masthead Header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4 text-xs sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              MM / GOOD TO KNOW
            </span>
            <span className="text-border/80" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Expedition Protocol
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
            <span className="uppercase tracking-[0.18em]">
              ROUTE / QUESTIONS
            </span>
            <span
              className="hidden font-mono text-[11px] text-border/80 sm:inline"
              aria-hidden="true"
            >
              •
            </span>
            <span className="hidden uppercase tracking-[0.16em] text-foreground/70 sm:inline">
              MM / 013
            </span>
          </div>
        </div>

        {/* Two-Column Asymmetric Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column (5 cols): Metadata and Large Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="font-heading text-5xl font-normal leading-[0.92] tracking-tight text-foreground sm:text-7xl lg:text-7xl xl:text-8xl">
              QUESTIONS
              <br />
              YOU MIGHT
              <br />
              <span className="italic text-brand-accent">HAVE.</span>
            </h2>

            <p className="mt-6 max-w-sm text-base font-normal leading-relaxed text-foreground/75 sm:text-lg">
              A few things worth knowing before you start moving.
            </p>

            <div className="mt-8 hidden lg:block border-l-2 border-brand-accent pl-4 font-mono text-xs text-muted-foreground space-y-1">
              <p className="uppercase tracking-widest text-foreground font-medium">
                DISPATCH MM / 013
              </p>
              <p>Clarity before every departure</p>
              <p>Transparent journeys &bull; No rigid scripts</p>
            </div>
          </div>

          {/* Right Column (7 cols): Editorial Accordion List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border/70 border-y border-border/70">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={item.id} className="group py-6 sm:py-8">
                    <button
                      type="button"
                      onClick={() => toggleItem(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      className="flex w-full items-start justify-between gap-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-xs sm:text-sm transition-colors ${
                            isOpen
                              ? "text-brand-accent font-semibold"
                              : "text-muted-foreground group-hover:text-foreground"
                          }`}
                        >
                          {item.id}
                        </span>

                        <h3
                          className={`font-heading text-xl sm:text-2xl font-normal tracking-tight transition-colors duration-200 ${
                            isOpen
                              ? "text-brand-accent"
                              : "text-foreground group-hover:text-brand-accent"
                          }`}
                        >
                          {item.question}
                        </h3>
                      </div>

                      {/* Indicator: + when closed, turns into × with rotation when open */}
                      <span
                        className={`inline-block font-mono text-2xl font-light leading-none select-none transition-transform duration-300 shrink-0 ${
                          isOpen
                            ? "rotate-45 text-brand-accent"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>

                    {/* Expandable answer panel */}
                    <div
                      id={`faq-answer-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pl-8 sm:pl-11 pt-4 pr-4 sm:pr-8">
                          <p className="text-base font-normal leading-relaxed text-foreground/75 max-w-xl">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Marginalia Action */}
            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 font-mono text-xs text-muted-foreground">
              <span className="uppercase tracking-[0.16em]">
                CLEAR ANSWERS &bull; UNRUSHED DISCUSSIONS
              </span>

              <button
                type="button"
                onClick={scrollToPlanning}
                className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-foreground hover:text-brand-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm py-1 px-1 cursor-pointer"
              >
                <span>STILL CURIOUS? / ASK US ↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
