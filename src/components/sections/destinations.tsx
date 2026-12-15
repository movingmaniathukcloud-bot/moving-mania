"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TOURS } from "@/lib/tours-data";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "himalayan", label: "Himalayas & Hills" },
  { id: "coastal", label: "Beach & Coastal" },
  { id: "weekend", label: "Weekend Trips" },
  { id: "heritage", label: "Heritage & Desert" },
] as const;

export function Destinations() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredDestinations =
    activeFilter === "all"
      ? TOURS
      : TOURS.filter((d) => d.category === activeFilter);

  return (
    <section
      id="destinations"
      aria-label="Explore Destinations"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Subtitle */}
        <div className="flex flex-col items-center sm:items-start mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#014D5B]">
            Explore Destinations
          </h2>
          <p className="mt-1 text-xs sm:text-sm font-medium text-[#4B6368]">
            Pick a place. We&apos;ll handle the rest.
          </p>
        </div>

        {/* Modern Rounded Filter Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#014D5B] text-white shadow-md"
                    : "bg-[#F4F9FA] text-[#333333] hover:bg-[#D7EDF4] hover:text-[#014D5B] border border-[#E2ECEF]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Large Circular Destination Images Row */}
        <div className="mt-8 sm:mt-10 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-6 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory">
          <div className="flex gap-4 sm:gap-7 min-w-max px-1 sm:px-2">
            {filteredDestinations.map((destination) => (
              <Link
                key={destination.slug}
                href={`/tours/${destination.slug}`}
                className="group flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86] rounded-2xl p-1 transition-transform duration-300 hover:-translate-y-1.5 snap-start w-[132px] sm:w-[155px] md:w-[170px]"
                aria-label={`Explore ${destination.name} tour`}
              >
                {/* Large Circular Image */}
                <div className="relative size-28 sm:size-34 md:size-38 rounded-full overflow-hidden border-3 border-[#D7EDF4] p-1 group-hover:border-[#0A7C86] group-hover:shadow-lg transition-all duration-300">
                  <div className="relative size-full rounded-full overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={`${destination.name} tour — ${destination.location}`}
                      fill
                      sizes="(max-width: 768px) 112px, 152px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Destination Name */}
                <span className="mt-3 text-xs sm:text-sm font-bold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors text-center line-clamp-2 leading-snug">
                  {destination.name}
                </span>

                {/* Starting Price Label */}
                <span className="mt-1 text-[11px] font-semibold text-[#0A7C86] bg-[#F0F9FA] px-2.5 py-0.5 rounded-full border border-[#D7EDF4] whitespace-nowrap">
                  From {destination.startingPrice} + 5% GST
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
