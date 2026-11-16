import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Heart, Users, Sparkles } from "lucide-react";

const TRAVEL_CATEGORIES = [
  {
    title: "GROUP TOURS",
    tagline: "Curated squads. Lifelong bonds.",
    description: "Handcrafted group departures with like-minded explorers, verified stays, and on-ground coordinators.",
    image:
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80",
    icon: Compass,
    accentColor: "bg-[#0A7C86]",
    tagBg: "bg-[#B9E6EA] text-[#014D5B]",
  },
  {
    title: "COUPLES",
    tagline: "Two tickets. One story.",
    description: "Unforgettable sunsets, scenic mountain hideaways, and shared adventures crafted for two.",
    image:
      "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80",
    icon: Heart,
    accentColor: "bg-[#FF6B00]",
    tagBg: "bg-[#FFF2E6] text-[#FF6B00]",
  },
  {
    title: "FRIENDS",
    tagline: "More people. More chaos.",
    description: "Squad goals turned reality with epic road trips, campfire jamming, and zero boring moments.",
    image:
      "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=800&q=80",
    icon: Users,
    accentColor: "bg-[#014D5B]",
    tagBg: "bg-[#FFF7E6] text-[#014D5B]",
  },
];

export function TravelStyles() {
  return (
    <section
      id="travel-styles"
      aria-label="Trips for All Styles"
      className="w-full bg-[#FFF7E6] py-14 sm:py-20 border-y border-[#FFC247]/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#014D5B] shadow-xs border border-[#FFC247]/40 mb-3">
            <Sparkles className="size-3.5 text-[#FF6B00]" />
            <span>FIND YOUR TRAVEL VIBE</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#014D5B] leading-[1.15] sm:leading-[1.12]">
            Couples, Friends or Groups —<br />
            <span className="text-[#FF6B00]">We Have Trips for All</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#4B6368] max-w-xl mx-auto leading-relaxed">
            Travel your way. Meet new people, make unforgettable memories, and find a journey that fits your exact vibe.
          </p>
        </div>

        {/* 3 Large Rounded Travel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {TRAVEL_CATEGORIES.map((item) => (
            <Link
              key={item.title}
              href="#journeys"
              className="group relative flex flex-col h-[360px] sm:h-[390px] lg:h-[460px] rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Background Travel Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Overlay for Contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
              />

              {/* Top Tag Pill */}
              <div className="absolute top-4 left-4 z-10">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold tracking-wider uppercase shadow-xs ${item.tagBg}`}
                >
                  <item.icon className="size-3.5" />
                  <span>{item.title}</span>
                </span>
              </div>

              {/* Bottom Card Content */}
              <div className="absolute bottom-0 inset-x-0 p-5 lg:p-6 z-10 text-white flex flex-col justify-end">
                <span className="text-lg lg:text-2xl font-black text-white group-hover:text-[#FFC247] transition-colors leading-tight">
                  {item.tagline}
                </span>

                <p className="mt-2 text-xs sm:text-sm text-white/85 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                {/* Explore Button Bar */}
                <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FFC247]">
                    Explore Trips
                  </span>
                  <div className="size-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#FF6B00] group-hover:translate-x-1 transition-all">
                    <ArrowRight className="size-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
