import Image from "next/image";
import Link from "next/link";
import { Plane, Sparkles } from "lucide-react";

export function PromoBanner() {
  return (
    <section
      id="deals"
      aria-label="Birthday Special Offer"
      className="w-full bg-white py-8 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Large Rounded Container */}
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#014D5B] text-white shadow-lg min-h-[300px] sm:min-h-[360px] flex items-center">
          {/* Decorative Travel SVG Background Elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-[#0A7C86]/40 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 size-72 rounded-full bg-[#FF6B00]/25 blur-3xl"
          />

          {/* Dotted Route Curve & Circle Accents */}
          <svg
            className="pointer-events-none absolute inset-0 size-full opacity-20"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M -30,220 Q 280,60 620,240 T 1280,110"
              fill="none"
              stroke="#B9E6EA"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <circle cx="180" cy="130" r="5" fill="#FFC247" />
            <circle cx="540" cy="210" r="7" fill="#FF6B00" />
            <circle cx="880" cy="140" r="4" fill="#B9E6EA" />
          </svg>

          {/* Small Decorative Travel Plane */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-1/3 text-[#FFC247] opacity-40 rotate-12 hidden md:block"
          >
            <Plane className="size-6" />
          </div>

          {/* Grid Layout: Left Content + Right Image */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-10 lg:p-14">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Birthday Special Pill */}
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E6] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#014D5B] shadow-xs mb-3">
                <Sparkles className="size-3.5 text-[#FF6B00]" />
                <span>LIMITED TIME CELEBRATION</span>
              </div>

              {/* Main Offer Heading */}
              <h2 className="text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1] mt-1">
                Birthday Special Offer 🎂
              </h2>

              {/* Supporting Text */}
              <p className="mt-4 text-sm sm:text-base md:text-lg text-white/95 max-w-lg leading-relaxed font-medium">
                Celebrate with a getaway! Enjoy exclusive birthday-special prices on our upcoming group trips.
              </p>

              {/* CTA Button */}
              <div className="mt-6 sm:mt-8">
                <Link
                  href="#journeys"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base font-bold shadow-md transition-all hover:scale-105 active:scale-95"
                >
                  <Sparkles className="size-4 text-[#FFC247]" />
                  <span>Explore Birthday Trips →</span>
                </Link>
              </div>
            </div>

            {/* Right Image (5 cols) */}
            <div className="lg:col-span-5 relative w-full h-[220px] sm:h-[260px] lg:h-[300px] rounded-[22px] overflow-hidden shadow-xl border-2 border-white/20">
              <Image
                src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85"
                alt="Travellers exploring mountain lakes at sunset"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#014D5B]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 flex items-center gap-2 text-white text-xs font-bold">
                <Plane className="size-3.5 text-[#FFC247]" />
                <span>Popular Fixed Departures Open</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
