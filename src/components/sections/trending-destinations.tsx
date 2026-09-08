import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";

const TRENDING = [
  {
    name: "Bali",
    price: "Starting ₹49,999",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    badge: "Trending",
  },
  {
    name: "Georgia",
    price: "Starting ₹52,999",
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80",
    badge: "Bestseller",
  },
  {
    name: "Ladakh",
    price: "Starting ₹19,499",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
  },
  {
    name: "Meghalaya",
    price: "Starting ₹22,999",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df8?auto=format&fit=crop&w=800&q=80",
    badge: "Waterfalls",
  },
  {
    name: "Spiti Valley",
    price: "Starting ₹15,999",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    badge: "High Altitude",
  },
  {
    name: "Manali",
    price: "Starting ₹18,999",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    badge: "Getaway",
  },
];

export function TrendingDestinations() {
  return (
    <section
      aria-label="Trending Destinations"
      className="w-full bg-white py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with "View All →" */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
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
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF6B00] hover:text-[#014D5B] transition-colors whitespace-nowrap"
          >
            <span>View All →</span>
          </Link>
        </div>

        {/* 6 Large Destination Cards: 4 visible on desktop, horizontal swipe on mobile */}
        <div className="overflow-x-auto pb-4 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-5 sm:gap-6 min-w-max px-1">
            {TRENDING.map((item) => (
              <Link
                key={item.name}
                href="#journeys"
                className="group relative w-[260px] sm:w-[285px] lg:w-[290px] h-[320px] sm:h-[360px] rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
              >
                {/* Landscape-oriented cover image */}
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 260px, 300px"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />

                {/* Dark image overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-[#014D5B] shadow-xs">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Content: Destination Name, Starting Price, and Arrow */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight group-hover:text-[#FFC247] transition-colors">
                    {item.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between border-t border-white/20 pt-2.5">
                    <span className="text-xs sm:text-sm font-bold text-[#FFC247]">
                      {item.price}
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
