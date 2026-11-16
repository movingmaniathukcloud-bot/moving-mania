"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What is Moving Mania?",
    answer:
      "Moving Mania is a modern travel community dedicated to curated group expeditions, road trips, and bespoke itineraries designed for mindful explorers who want real stories, not just routine sightseeing.",
  },
  {
    question: "Who can join Moving Mania trips?",
    answer:
      "Anyone with a passion for travel and community! Our trips welcome couples, friend groups, and curious explorers looking for genuine connections.",
  },
  {
    question: "Can we join as a couple or group of friends?",
    answer:
      "Absolutely! Our group departures are specially curated for couples, squads, and friend circles. You will share memorable experiences with like-minded travellers and leave with lifelong friends.",
  },
  {
    question: "What is the group size?",
    answer:
      "We maintain small, intimate groups—typically 10 to 16 travellers. This ensures personalized attention, flexibility, authentic cultural immersion, and zero mass-tourism feel.",
  },
  {
    question: "What is included in the trip package?",
    answer:
      "Every package clearly details handpicked stays, comfortable internal transport, dedicated Group Captains, curated activities, entry permits, and designated meals. Zero hidden fees.",
  },
  {
    question: "Is it safe to travel with Moving Mania?",
    answer:
      "Your safety is non-negotiable. We verify all properties, employ seasoned drivers, provide 24/7 backend operations support, and lead trips with certified first-aid trained captains.",
  },
  {
    question: "Can I customise my trip itinerary?",
    answer:
      "Yes! In addition to fixed group departures, our custom travel desk crafts tailored personal itineraries for couples, families, and private friend circles.",
  },
  {
    question: "What are the payment options?",
    answer:
      "You can secure your spot with a minimal booking token and pay the remaining balance in easy tranches via UPI, Net Banking, Credit/Debit cards, or no-cost EMIs.",
  },
  {
    question: "How can I contact Moving Mania for help?",
    answer:
      "You can reach our travel experts directly via phone at +91 98765 43210, message us on WhatsApp, or email hello@movingmania.com anytime.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="w-full bg-[#F8FCFD] py-12 sm:py-16 border-y border-[#E2ECEF]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#0A7C86] border border-[#E2ECEF] mb-2 shadow-xs">
            <HelpCircle className="size-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#014D5B]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#4B6368]">
            Everything you need to know about packing your bags and moving with us.
          </p>
        </div>

        {/* Accordion List with numbers and clean dividers */}
        <div className="divide-y divide-[#E2ECEF] rounded-[22px] border border-[#E2ECEF] bg-white shadow-xs overflow-hidden">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const itemNumber = String(idx + 1).padStart(2, "0");
            const panelId = `faq-panel-${idx}`;
            const headerId = `faq-header-${idx}`;

            return (
              <div key={faq.question} className="transition-colors">
                <button
                  type="button"
                  id={headerId}
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-start sm:items-center justify-between p-4 sm:p-6 text-left text-sm sm:text-base font-bold text-[#014D5B] hover:text-[#FF6B00] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86]"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4 pr-3 sm:pr-4">
                    <span className="text-xs sm:text-sm font-extrabold text-[#0A7C86]/70 tabular-nums pt-0.5 sm:pt-0">
                      {itemNumber}
                    </span>
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`size-4 shrink-0 mt-1 sm:mt-0 text-[#0A7C86] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#FF6B00]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#4B6368] leading-relaxed pl-12 sm:pl-14"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
