"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Sparkles, MapPin, Star, UserCheck } from "lucide-react";
import { TOURS } from "@/lib/tours-data";

const CATEGORIES = [
  "All",
  "Kashmir",
  "Himachal",
  "Goa",
  "Varanasi",
  "Sikkim",
  "Darjeeling",
  "Dooars",
  "Meghalaya",
  "Arunachal",
  "Rajasthan",
  "Kerala",
  "Uttarakhand",
  "Ladakh",
] as const;

export function Journeys() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredTrips =
    activeCategory === "All"
      ? TOURS
      : TOURS.filter((t) => {
          const cat = activeCategory.toLowerCase();
          if (cat === "varanasi") {
            return (
              t.destination.toLowerCase() === "uttar pradesh" ||
              t.slug.includes("varanasi")
            );
          }
          if (cat === "dooars") {
            return t.slug.includes("dooars");
          }
          return t.destination.toLowerCase() === cat;
        });

  return (
    <section
      id="journeys"
      aria-label="Upcoming Group Trips"
      className="w-full bg-white py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Title and Subtitle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 mb-5 sm:mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#014D5B]">
              Upcoming Group Trips
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#4B6368]">
              Fixed departure trips for solo travellers, couples &amp; squads across India.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#FF6B00] whitespace-nowrap self-start sm:self-auto">
            <span>{TOURS.length} Curated Packages</span>
          </div>
        </div>

        {/* Compact Rounded Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-3 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#014D5B] text-white shadow-sm"
                    : "bg-[#F4F9FA] text-[#333333] hover:bg-[#D7EDF4] hover:text-[#014D5B] border border-[#E2ECEF]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Horizontal Trip Cards Row */}
        <div className="mt-6 sm:mt-8 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-6 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory">
          <div className="flex gap-4 sm:gap-6 min-w-max px-1">
            {filteredTrips.map((trip) => (
              <Link
                key={trip.slug}
                href={`/tours/${trip.slug}`}
                className="group flex flex-col w-[265px] sm:w-[300px] lg:w-[310px] overflow-hidden rounded-[22px] bg-white border border-[#E2ECEF] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 snap-start"
                aria-label={`View ${trip.name} tour package`}
              >
                {/* Image Container with Badge */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0F9FA]">
                  <Image
                    src={trip.image}
                    alt={trip.name}
                    fill
                    sizes="(max-width: 640px) 265px, 310px"
                    className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-105"
                  />

                  {/* Free Goodies / Highlight Badge */}
                  <div className="absolute top-3 left-3 max-w-[calc(100%-78px)]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-xs px-2.5 py-1 text-[10px] font-extrabold text-[#014D5B] shadow-xs max-w-full">
                      <Sparkles className="size-3 text-[#F7931E] shrink-0" />
                      <span className="truncate">{trip.badge}</span>
                    </span>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-xs px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                      <Star className="size-2.5 fill-[#FFC247] text-[#FFC247]" />
                      <span>{trip.rating}</span>
                    </span>
                  </div>

                  {/* Duration Tag */}
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/65 backdrop-blur-xs px-2.5 py-1 text-[10px] font-bold text-white tracking-wide">
                      <Clock className="size-3 text-[#FFC247]" />
                      {trip.duration}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 justify-between p-4 sm:p-5">
                  <div>
                    {/* Location */}
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0A7C86] mb-1">
                      <MapPin className="size-3 text-[#FF6B00] shrink-0" />
                      <span className="truncate">{trip.location}</span>
                    </div>

                    {/* Trip Title */}
                    <h3 className="text-base font-bold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors line-clamp-1">
                      {trip.name}
                    </h3>

                    {/* Short Description snippet */}
                    <p className="mt-1.5 text-xs text-[#4B6368] line-clamp-2 leading-relaxed">
                      {trip.shortDescription}
                    </p>

                    {/* 24/7 Ground Coordinator feature */}
                    <div className="mt-2.5 flex items-center">
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#F0F9FA] px-2 py-0.5 text-[10px] font-bold text-[#0A7C86] border border-[#D7EDF4]">
                        <UserCheck className="size-3 text-[#FF6B00] shrink-0" />
                        <span>24/7 On-Ground Coordinator(not applicable for customised trips)</span>
                      </span>
                    </div>
                  </div>

                  {/* Pricing and CTA */}
                  <div className="mt-3.5 pt-3 border-t border-[#F0F6F8]">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline gap-1.5 flex-wrap">
                          <span className="text-xl sm:text-2xl font-black text-[#014D5B]">
                            {trip.startingPrice}
                          </span>
                          <span className="text-[11px] font-bold text-[#0A7C86]">
                            + 5% GST
                          </span>
                          <span className="text-xs text-[#4B6368]/60 line-through">
                            {trip.originalPrice}
                          </span>
                        </div>
                        <span className="inline-block mt-0.5 rounded-full bg-[#FFF2E6] px-2 py-0.5 text-[10px] font-extrabold text-[#FF6B00] border border-[#FF6B00]/25">
                          {trip.discount}
                        </span>
                      </div>

                      <div
                        className="inline-flex items-center justify-center size-9 rounded-full bg-[#014D5B] group-hover:bg-[#FF6B00] text-white transition-all shadow-xs group-hover:scale-105"
                        aria-hidden="true"
                      >
                        <ArrowRight className="size-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
