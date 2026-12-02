import { Users, Star, Compass } from "lucide-react";

export function TrustStrip() {
  return (
    <section
      aria-label="Trust and Community Metrics"
      className="w-full bg-[#B9E6EA]/35 border-y border-[#B9E6EA] py-3 sm:py-4"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#0A7C86]/20">
          {/* Metric 1 */}
          <div className="flex items-center justify-start sm:justify-center gap-3 px-2 py-2.5 sm:py-0 sm:px-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#014D5B] text-white shadow-xs">
              <Users className="size-5" />
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black text-[#014D5B] tracking-tight leading-none">
                1000+
              </span>
              <span className="block text-xs font-semibold text-[#0A7C86] uppercase tracking-wider mt-0.5">
                Travellers Moved
              </span>
            </div>
          </div>

          {/* Metric 2 */}
          <div className="flex items-center justify-start sm:justify-center gap-3 px-2 py-2.5 sm:py-0 sm:px-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-xs">
              <Star className="size-5 fill-white text-white" />
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black text-[#014D5B] tracking-tight leading-none">
                4.9/5
              </span>
              <span className="block text-xs font-semibold text-[#0A7C86] uppercase tracking-wider mt-0.5">
                Traveller Rating
              </span>
            </div>
          </div>

          {/* Metric 3 */}
          <div className="flex items-center justify-start sm:justify-center gap-3 px-2 py-2.5 sm:py-0 sm:px-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0A7C86] text-white shadow-xs">
              <Compass className="size-5" />
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black text-[#014D5B] tracking-tight leading-none">
                100+
              </span>
              <span className="block text-xs font-semibold text-[#0A7C86] uppercase tracking-wider mt-0.5">
                Curated Journeys
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
