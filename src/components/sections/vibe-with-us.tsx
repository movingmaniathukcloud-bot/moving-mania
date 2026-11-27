import Image from "next/image";
import { MapPin, Play } from "lucide-react";
import { InstagramIcon } from "@/components/ui/social-icons";

interface VibeItem {
  title: string;
  location: string;
  tag: string;
  image: string;
  reelUrl: string;
}

const VIBE_ITEMS: readonly VibeItem[] = [
  {
    title: "Birthday Special Trip",
    location: "Himachal Pradesh",
    tag: "Special Offer",
    image: "/images/reels/reel-1.jpg",
    reelUrl: "https://www.instagram.com/reel/DeXE8t1hE-g/?hvrq=MTNjczNtdTFpcXhxbA==",
  },
  {
    title: "Guest Stories & Reviews",
    location: "Mountain Trails",
    tag: "Guest Review",
    image: "/images/reels/reel-2.jpg",
    reelUrl: "https://www.instagram.com/reel/DgDK04ZBKsX/?hvrq=NGc1bTd5YTV6cGh0",
  },
  {
    title: "Exclusive Birthday Deals",
    location: "Feb & Mar Departures",
    tag: "Birthday Offer",
    image: "/images/reels/reel-3.jpg",
    reelUrl: "https://www.instagram.com/reel/DfzP0sjB-qR/?dmpr=em51eG02aWlmeWx6",
  },
  {
    title: "East Sikkim with Gangtok",
    location: "Sikkim Expedition",
    tag: "East Sikkim",
    image: "/images/reels/reel-4.jpg",
    reelUrl: "https://www.instagram.com/reel/DeRmjR9BNZJ/?bqrl=MWhkYWFrdGhqb2xyMg==",
  },
  {
    title: "Kashmir Getaway",
    location: "Kashmir Valley",
    tag: "Escape To Paradise",
    image: "/images/reels/reel-5.jpg",
    reelUrl: "https://www.instagram.com/reel/DeHtL8gB2Hj/?avpt=MWN4YzlucHN4emQ1MA==",
  },
];

export function VibeWithUs() {
  return (
    <section
      aria-label="Vibe With Us"
      className="w-full bg-white py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00] block mb-1">
            Community Dispatches
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#014D5B]">
            Vibe With Us
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#4B6368]">
            Catch the vibe! Watch our latest community reels and moments on Instagram.
          </p>
        </div>

        {/* Horizontal Row of Vertical Tall Portrait Cards */}
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory">
          <div className="flex gap-4 sm:gap-6 min-w-max px-1">
            {VIBE_ITEMS.map((item) => (
              <a
                key={item.title}
                href={item.reelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block w-52 sm:w-60 md:w-64 h-[350px] sm:h-[420px] rounded-[22px] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 snap-start shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
                aria-label={`Watch ${item.title} reel on Instagram`}
              >
                {/* Background Image with hover scale and brightness */}
                <Image
                  src={item.image}
                  alt={`${item.title} in ${item.location}`}
                  fill
                  sizes="(max-width: 768px) 240px, 280px"
                  className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-105"
                />

                {/* Subtle dark gradient overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 transition-opacity group-hover:opacity-95"
                />

                {/* Center Play Button indicator */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="size-11 sm:size-12 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center text-white shadow-lg border border-white/40 transform scale-90 opacity-80 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 group-hover:bg-[#FF6B00]">
                    <Play className="size-4 sm:size-5 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Top Tag & Instagram social indicator */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                  <span className="rounded-full bg-white/25 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider border border-white/30">
                    {item.tag}
                  </span>
                  <div className="size-7 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/90 group-hover:text-[#FFC247] transition-colors">
                    <InstagramIcon className="size-3.5" />
                  </div>
                </div>

                {/* Bottom Details: location, title, and Watch Reel indicator */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                  <div className="flex items-center gap-1 text-xs text-white/80 mb-1">
                    <MapPin className="size-3 text-[#FF6B00]" />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="text-base font-bold leading-tight group-hover:text-[#FFC247] transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-white/70 group-hover:text-white transition-colors">
                    <span>Watch Reel</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
