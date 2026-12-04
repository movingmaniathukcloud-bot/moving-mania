import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export function FeaturedPromo() {
  return (
    <section
      id="manifesto"
      aria-label="Featured MovingMania Brand Story"
      className="w-full bg-[#FFF7E6] py-12 sm:py-16 border-y border-[#FFC247]/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white p-6 sm:p-10 lg:p-14 border border-[#E8DFC9] shadow-xs">
          {/* Decorative orange/yellow shapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 size-56 rounded-full bg-[#FFC247]/30 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 left-1/4 size-64 rounded-full bg-[#FF6B00]/15 blur-3xl"
          />
          <svg
            className="pointer-events-none absolute top-4 left-6 size-24 opacity-20 text-[#FF6B00]"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="3" strokeDasharray="6 6" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Text Left: 7 cols */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7E6] px-3.5 py-1 text-xs font-bold text-[#014D5B] border border-[#FFC247] shadow-xs mb-4">
                <Sparkles className="size-3.5 text-[#FF6B00]" />
                <span>The MovingMania Philosophy</span>
              </div>

              {/* Bold Poppins Heading (no serif) */}
              <h2 className="text-2xl min-[380px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#014D5B] leading-[1.12] sm:leading-[1.1]">
                Travel More.<br />
                <span className="text-[#0A7C86]">Experience More.</span><br />
                <span className="text-[#FF6B00]">Live More.</span>
              </h2>

              <p className="mt-5 text-sm sm:text-base md:text-lg text-[#333333]/85 max-w-xl leading-relaxed font-normal">
                MovingMania was born from a passion for travel and a dream to turn journeys into unforgettable experiences.Team MovingMania started  with a simple belief: travel is not just about destinations, but about the stories, friendships, and memories we create along the way.

                From the mountains to the beaches, we bring people together through thoughtfully planned group tours,  and customised travel experiences across India.

                Our mission is to make every journey comfortable, meaningful, and memorable, while helping travellers discover the beauty of exploring together.

                At MovingMania, every journey has a story, and we are here to help you create yours
              </p>

              {/* CTA Button: "Explore MovingMania →" */}
              <div className="mt-6 sm:mt-8">
                <Link
                  href="#journeys"
                  className="inline-flex items-center gap-2 rounded-full bg-[#014D5B] hover:bg-[#0A7C86] text-white px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold shadow-md transition-all hover:scale-105 active:scale-95"
                >
                  <span>Explore MovingMania →</span>
                </Link>
              </div>
            </div>

            {/* Large Rounded Image Right: 5 cols */}
            <div className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-[22px] overflow-hidden shadow-lg border-2 border-white">
              <Image
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
                alt="Traveller looking over scenic mountains with a backpack"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
