"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Calendar, Sparkles, MapPin, Star } from "lucide-react";

interface Trip {
  id: string;
  title: string;
  destination: string;
  location: string;
  duration: string;
  price: string;
  originalPrice: string;
  discount: string;
  dates: string;
  badge: string;
  image: string;
}

const TRIPS: Trip[] = [
  {
    id: "vietnam-8d",
    title: "Vietnam 8 Days Tour",
    destination: "Vietnam",
    location: "Hanoi, Ha Long Bay & Da Nang",
    duration: "7N / 8D",
    price: "₹49,999",
    originalPrice: "₹54,999",
    discount: "₹5,000 Off",
    dates: "12 Apr, 26 Apr, 10 May",
    badge: "Free Goodies ✨",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sri-lanka-explorer",
    title: "Sri Lanka Explorer",
    destination: "Sri Lanka",
    location: "Ella, Mirissa, Sigiriya",
    duration: "7N / 8D",
    price: "₹52,999",
    originalPrice: "₹57,999",
    discount: "₹5,000 Off",
    dates: "15 Apr, 29 Apr, 14 May",
    badge: "Free Goodies ✨",
    image:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "bali-escape",
    title: "Bali Escape",
    destination: "Bali",
    location: "Ubud, Nusa Penida, Seminyak",
    duration: "6N / 7D",
    price: "₹46,999",
    originalPrice: "₹51,999",
    discount: "₹5,000 Off",
    dates: "05 May, 18 May, 01 Jun",
    badge: "Top Seller 🔥",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "spiti-valley-adventure",
    title: "Spiti Valley Adventure",
    destination: "Spiti Valley",
    location: "Kaza, Chandratal, Hikkim",
    duration: "6N / 7D",
    price: "₹39,999",
    originalPrice: "₹44,999",
    discount: "₹5,000 Off",
    dates: "10 Jun, 24 Jun, 08 Jul",
    badge: "High Altitude 🏔️",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "meghalaya-explorer",
    title: "Meghalaya Explorer",
    destination: "Meghalaya",
    location: "Shillong, Cherrapunji, Dawki",
    duration: "6N / 7D",
    price: "₹34,999",
    originalPrice: "₹39,999",
    discount: "₹5,000 Off",
    dates: "18 Apr, 02 May, 16 May",
    badge: "Free Goodies ✨",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "japan-discovery",
    title: "Japan Discovery",
    destination: "Japan",
    location: "Tokyo, Kyoto, Mt. Fuji",
    duration: "10N / 11D",
    price: "₹79,999",
    originalPrice: "₹89,999",
    discount: "₹10,000 Off",
    dates: "20 May, 05 Jun, 20 Jun",
    badge: "Bucketlist 🌸",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
  },
];

const CATEGORIES = [
  "All",
  "Vietnam",
  "Sri Lanka",
  "Bali",
  "Thailand",
  "Spiti Valley",
  "Meghalaya",
  "Ladakh",
  "Bhutan",
  "Nepal",
  "Japan",
] as const;

export function Journeys() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredTrips =
    activeCategory === "All"
      ? TRIPS
      : TRIPS.filter(
          (t) =>
            t.destination.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <section
      id="journeys"
      aria-label="Upcoming Group Trips"
      className="w-full bg-white py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Title and "See All →" */}
        <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#014D5B]">
              Upcoming Group Trips
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#4B6368]">
              Fixed departure trips for solo travellers, couples &amp; squads.
            </p>
          </div>

          <Link
            href="#journeys"
            className="group inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#FF6B00] hover:text-[#014D5B] transition-colors whitespace-nowrap"
          >
            <span>See All →</span>
          </Link>
        </div>

        {/* Compact Rounded Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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

        {/* Horizontal Trip Cards Row (4 visible prominently on desktop) */}
        <div className="mt-6 sm:mt-8 overflow-x-auto pb-6 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-5 sm:gap-6 min-w-max px-1">
            {filteredTrips.map((trip) => (
              <div
                key={trip.id}
                className="group flex flex-col w-[275px] sm:w-[295px] overflow-hidden rounded-[22px] bg-white border border-[#E2ECEF] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image Container with Badge */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0F9FA]">
                  <Image
                    src={trip.image}
                    alt={trip.title}
                    fill
                    sizes="295px"
                    className="object-cover transition-all duration-500 group-hover:scale-106 group-hover:brightness-105"
                  />

                  {/* Free Goodies / Highlight Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-xs px-2.5 py-1 text-[10px] font-extrabold text-[#014D5B] shadow-xs">
                      <Sparkles className="size-3 text-[#F7931E]" />
                      {trip.badge}
                    </span>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-xs px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                      <Star className="size-2.5 fill-[#FFC247] text-[#FFC247]" />
                      <span>4.9</span>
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
                      {trip.title}
                    </h3>

                    {/* Departure Dates */}
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#4B6368] bg-[#F4F9FA] px-2.5 py-1.5 rounded-lg border border-[#E2ECEF]/70">
                      <Calendar className="size-3.5 text-[#0A7C86] shrink-0" />
                      <span className="truncate text-[11px] font-medium">{trip.dates}</span>
                    </div>
                  </div>

                  {/* Pricing and CTA */}
                  <div className="mt-4 pt-3.5 border-t border-[#F0F6F8]">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl sm:text-2xl font-black text-[#014D5B]">
                            {trip.price}
                          </span>
                          <span className="text-xs text-[#4B6368]/60 line-through">
                            {trip.originalPrice}
                          </span>
                        </div>
                        <span className="inline-block mt-0.5 rounded-full bg-[#FFF2E6] px-2 py-0.5 text-[10px] font-extrabold text-[#FF6B00] border border-[#FF6B00]/25">
                          {trip.discount}
                        </span>
                      </div>

                      <Link
                        href="#journeys"
                        className="inline-flex items-center justify-center size-9 rounded-full bg-[#014D5B] group-hover:bg-[#FF6B00] text-white transition-all shadow-xs group-hover:scale-105"
                        aria-label={`View details for ${trip.title}`}
                      >
                        <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
