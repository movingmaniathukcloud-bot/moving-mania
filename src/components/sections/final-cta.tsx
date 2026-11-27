import Link from "next/link";
import { PhoneCall, Plane } from "lucide-react";

export function FinalCTA() {
  return (
    <section
      id="planning"
      aria-label="Ready to Move CTA"
      className="relative w-full bg-[#014D5B] text-white py-16 sm:py-24 overflow-hidden"
    >
      {/* Decorative Subtle Background Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-[#0A7C86]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-[#FF6B00]/20 blur-3xl"
      />

      {/* Simple Dotted Travel Route SVG Decoration */}
      <svg
        className="pointer-events-none absolute inset-0 size-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M -50,160 Q 350,40 700,180 T 1450,90"
          fill="none"
          stroke="#B9E6EA"
          strokeWidth="2.5"
          strokeDasharray="7 7"
        />
        <circle cx="220" cy="110" r="5" fill="#FFC247" />
        <circle cx="700" cy="180" r="6" fill="#FF6B00" />
        <circle cx="1080" cy="130" r="4" fill="#B9E6EA" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Floating Travel Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC247] border border-white/20 mb-4 sm:mb-6">
          <Plane className="size-3.5" />
          <span>Your Next Adventure Begins Here</span>
        </div>

        {/* Heading: Large white Poppins typography */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
          Ready to Move?
        </h2>

        {/* Supporting Text */}
        <p className="mt-4 text-base sm:text-lg md:text-xl text-white/90 max-w-xl mx-auto font-normal leading-relaxed">
          Your next story is waiting. Let&apos;s make it unforgettable.
        </p>

        {/* Action Buttons: Primary #FF6B00, Secondary transparent/light outline, rounded-full */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link
            href="#journeys"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white px-6 py-3.5 sm:px-9 sm:py-4 text-sm sm:text-base font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            <span>Explore Trips →</span>
          </Link>

          <a
            href="tel:+918100427407"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-transparent hover:bg-white/10 text-white border-2 border-white/40 hover:border-white px-6 py-3.5 sm:px-9 sm:py-4 text-sm sm:text-base font-bold transition-all hover:scale-105 active:scale-95"
          >
            <PhoneCall className="size-4 text-[#B9E6EA]" />
            <span>Talk to Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
