"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Sparkles,
  MapPin,
  Calendar,
  UserCheck,
} from "lucide-react";
import { UPCOMING_DEPARTURES } from "@/lib/tours-data";

const DEPARTURE_MONTHS = [
  { id: "all", label: "All Departures (7)" },
  { id: "January", label: "January (1)" },
  { id: "February", label: "February (3)" },
  { id: "March", label: "March (3)" },
] as const;

export function Journeys() {
  const [activeMonth, setActiveMonth] = useState<string>("all");

  const filteredDepartures =
    activeMonth === "all"
      ? UPCOMING_DEPARTURES
      : UPCOMING_DEPARTURES.filter((d) => d.month === activeMonth);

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
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1">
              <Sparkles className="size-3.5" />
              <span>Confirmed Fixed Departures</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#014D5B]">
              Upcoming Group Trips
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#4B6368]">
              Fixed departure batches with exclusive Birthday Special prices &amp; 24/7 on-ground coordinators.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF6B00] bg-[#FFF2E6] px-3.5 py-1.5 rounded-full border border-[#FF6B00]/25 whitespace-nowrap self-start sm:self-auto">
            <span>🎂 Birthday Special Pricing Applied</span>
          </div>
        </div>

        {/* Month Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-3 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {DEPARTURE_MONTHS.map((filter) => {
            const isActive = activeMonth === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveMonth(filter.id)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#014D5B] text-white shadow-sm"
                    : "bg-[#F4F9FA] text-[#333333] hover:bg-[#D7EDF4] hover:text-[#014D5B] border border-[#E2ECEF]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Trip Cards Row */}
        <div className="mt-6 sm:mt-8 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-6 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory">
          <div className="flex gap-4 sm:gap-6 min-w-max px-1">
            {filteredDepartures.map((dep) => (
              <Link
                key={dep.id}
                href={`/tours/${dep.tourSlug}`}
                className="group flex flex-col w-[280px] sm:w-[315px] lg:w-[330px] overflow-hidden rounded-[24px] bg-white border-2 border-[#D7EDF4] shadow-xs hover:shadow-xl hover:border-[#0A7C86] transition-all duration-300 hover:-translate-y-1 snap-start"
                aria-label={`View ${dep.tripName} upcoming departure (${dep.dates})`}
              >
                {/* Image Container with Badges */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0F9FA]">
                  <Image
                    src={dep.image}
                    alt={`${dep.tripName} (${dep.durationBadge}) — ${dep.location}`}
                    fill
                    sizes="(max-width: 640px) 280px, 330px"
                    className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-105"
                  />

                  {/* Birthday Special Offer Badge */}
                  <div className="absolute top-3 left-3 max-w-[calc(100%-80px)]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6B00] text-white px-2.5 py-1 text-[10px] font-extrabold shadow-sm max-w-full">
                      <Sparkles className="size-3 text-[#FFC247] shrink-0" />
                      <span className="truncate">Birthday Special</span>
                    </span>
                  </div>

                  {/* Month Pill */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/65 backdrop-blur-xs px-2.5 py-1 text-[10px] font-bold text-white shadow-xs">
                      <Calendar className="size-2.5 text-[#FFC247]" />
                      <span>{dep.month}</span>
                    </span>
                  </div>

                  {/* Duration Tag */}
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/65 backdrop-blur-xs px-2.5 py-1 text-[10px] font-bold text-white tracking-wide">
                      <Clock className="size-3 text-[#FFC247]" />
                      {dep.durationBadge}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 justify-between p-4 sm:p-5">
                  <div>
                    {/* Departure Dates Banner */}
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#014D5B] bg-[#FFF7E6] px-2.5 py-1.5 rounded-xl border border-[#FFC247]/50 mb-2">
                      <Calendar className="size-3.5 text-[#FF6B00] shrink-0" />
                      <span className="truncate">{dep.dates}</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0A7C86] mb-1">
                      <MapPin className="size-3 text-[#FF6B00] shrink-0" />
                      <span className="truncate">{dep.location}</span>
                    </div>

                    {/* Trip Title */}
                    <h3 className="text-base font-bold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors line-clamp-1">
                      {dep.tripName}
                    </h3>

                    {/* Short Description */}
                    <p className="mt-1.5 text-xs text-[#4B6368] line-clamp-2 leading-relaxed">
                      {dep.shortDescription}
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
                        {/* Original Price with Strikethrough */}
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-[#4B6368]/70 line-through">
                            {dep.originalPrice}
                          </span>
                          <span className="text-[10px] font-medium text-[#4B6368]/70">
                            Regular
                          </span>
                        </div>

                        {/* Birthday Special Price + 5% GST */}
                        <div className="flex items-baseline gap-1.5 flex-wrap mt-0.5">
                          <span className="text-xl sm:text-2xl font-black text-[#014D5B]">
                            {dep.birthdayPrice}
                          </span>
                          <span className="text-[11px] font-bold text-[#0A7C86]">
                            + 5% GST
                          </span>
                        </div>

                        <span className="inline-block mt-1 rounded-full bg-[#FFF2E6] px-2 py-0.5 text-[10px] font-extrabold text-[#FF6B00] border border-[#FF6B00]/25">
                          🎂 Birthday Special Price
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
