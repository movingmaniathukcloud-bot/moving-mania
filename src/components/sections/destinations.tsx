"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface DestinationItem {
  id: string;
  name: string;
  startingPrice: string;
  category: "all" | "international" | "domestic" | "weekend";
  image: string;
}

const DESTINATIONS: DestinationItem[] = [
  {
    id: "bali",
    name: "Bali",
    startingPrice: "From ₹46,999",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "vietnam",
    name: "Vietnam",
    startingPrice: "From ₹49,999",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "thailand",
    name: "Thailand",
    startingPrice: "From ₹39,999",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "georgia",
    name: "Georgia",
    startingPrice: "From ₹52,999",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "bhutan",
    name: "Bhutan",
    startingPrice: "From ₹35,999",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1578556723325-1e35d1fcfbb0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "japan",
    name: "Japan",
    startingPrice: "From ₹79,999",
    category: "international",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ladakh",
    name: "Ladakh",
    startingPrice: "From ₹19,499",
    category: "domestic",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    startingPrice: "From ₹22,999",
    category: "domestic",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "spiti",
    name: "Spiti",
    startingPrice: "From ₹15,999",
    category: "domestic",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "kashmir",
    name: "Kashmir",
    startingPrice: "From ₹18,999",
    category: "domestic",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "kerala",
    name: "Kerala",
    startingPrice: "From ₹14,999",
    category: "weekend",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "andaman",
    name: "Andaman",
    startingPrice: "From ₹24,999",
    category: "domestic",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=600&q=80",
  },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "international", label: "International" },
  { id: "domestic", label: "Domestic" },
  { id: "weekend", label: "Weekend" },
] as const;

export function Destinations() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredDestinations =
    activeFilter === "all"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === activeFilter);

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
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
        <div className="mt-8 sm:mt-10 overflow-x-auto pb-6 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory">
          <div className="flex gap-5 sm:gap-7 min-w-max px-2">
            {filteredDestinations.map((destination) => (
              <Link
                key={destination.id}
                href="#journeys"
                className="group flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86] rounded-2xl p-1 transition-transform duration-300 hover:-translate-y-1.5 snap-start"
              >
                {/* Large Circular Image */}
                <div className="relative size-28 sm:size-34 md:size-38 rounded-full overflow-hidden border-3 border-[#D7EDF4] p-1 group-hover:border-[#0A7C86] group-hover:shadow-lg transition-all duration-300">
                  <div className="relative size-full rounded-full overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      sizes="(max-width: 768px) 112px, 152px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Destination Name */}
                <span className="mt-3 text-sm sm:text-base font-bold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors text-center">
                  {destination.name}
                </span>

                {/* Starting Price Label */}
                <span className="mt-0.5 text-[11px] font-semibold text-[#0A7C86] bg-[#F0F9FA] px-2 py-0.5 rounded-full border border-[#D7EDF4]">
                  {destination.startingPrice}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
