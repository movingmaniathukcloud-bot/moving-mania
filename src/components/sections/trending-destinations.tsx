import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, UserCheck } from "lucide-react";
import { TOURS } from "@/lib/tours-data";

export function TrendingDestinations() {
  return (
    <section
      aria-label="Trending Destinations"
      className="w-full bg-white py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with "View All →" */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1">
              <Flame className="size-3.5" />
              <span>Hot This Season</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#014D5B]">
              Trending Destinations
            </h2>
          </div>

          <Link
            href="#journeys"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF6B00] hover:text-[#014D5B] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>View All ({TOURS.length}) →</span>
          </Link>
        </div>

        {/* Real Destination Cards from Centralized Inventory */}
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory">
          <div className="flex gap-4 sm:gap-6 min-w-max px-1">
            {TOURS.map((item) => (
              <Link
                key={item.slug}
                href={`/tours/${item.slug}`}
                className="group relative w-[255px] sm:w-[285px] lg:w-[290px] h-[320px] sm:h-[360px] rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 snap-start"
                aria-label={`View ${item.name} tour package`}
              >
                {/* Landscape-oriented cover image */}
                <Image
                  src={item.image}
                  alt={`${item.name} group trip — ${item.location}`}
                  fill
                  sizes="(max-width: 768px) 260px, 300px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark image overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 z-10">
                  <span className="inline-block max-w-full truncate rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-[#014D5B] shadow-xs">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Content: Destination Name, Starting Price, and Arrow */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight group-hover:text-[#FFC247] transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#FFF7E6]">
                    <UserCheck className="size-3 text-[#FFC247] shrink-0" />
                    <span>24/7 On-Ground Coordinator(not applicable for customised trips)</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-white/20 pt-2.5">
                    <span className="text-xs sm:text-sm font-bold text-[#FFC247]">
                      Starting {item.startingPrice} + 5% GST
                    </span>
                    <div className="size-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-white group-hover:bg-[#FF6B00] group-hover:text-white transition-colors">
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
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
