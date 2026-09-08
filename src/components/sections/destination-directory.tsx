import Link from "next/link";
import { Compass, Plane } from "lucide-react";

const DOMESTIC_TRIPS = [
  "Meghalaya Tour Packages",
  "Spiti Tour Packages",
  "Himachal Tour Packages",
  "Tawang Tour Packages",
  "Uttarakhand Tour Packages",
  "Kashmir Tour Packages",
  "Ladakh Tour Packages",
  "Rajasthan Tour Packages",
  "Kedarnath Tour Packages",
  "Kerala Tour Packages",
  "Andaman Tour Packages",
];

const INTERNATIONAL_TRIPS = [
  "Bali Tour Packages",
  "Vietnam Tour Packages",
  "Georgia Tour Packages",
  "Thailand Tour Packages",
  "Japan Tour Packages",
  "Nepal Tour Packages",
  "Sri Lanka Tour Packages",
  "Bhutan Tour Packages",
  "Maldives Tour Packages",
  "Singapore Tour Packages",
  "Europe Tour Packages",
];

export function DestinationDirectory() {
  return (
    <section
      aria-label="Destination Directory"
      className="w-full bg-[#FFF7E6] py-12 sm:py-16 border-t border-[#FFC247]/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E2ECEF]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1">
              <Plane className="size-3.5" />
              <span>Explore The Directory</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#014D5B]">
              We Don&apos;t Do Boring.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4B6368] max-w-md">
            Handcrafted experiential routes across iconic horizons and uncharted corners.
          </p>
        </div>

        {/* Directory Columns */}
        <div className="mt-8 space-y-8">
          {/* Domestic Trips */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Compass className="size-4 text-[#0A7C86]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#014D5B]">
                Domestic Trips
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-2.5 gap-x-4">
              {DOMESTIC_TRIPS.map((item) => (
                <Link
                  key={item}
                  href="#journeys"
                  className="text-xs text-[#4B6368] hover:text-[#FF6B00] transition-colors line-clamp-1"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* International Trips */}
          <div className="pt-6 border-t border-[#E2ECEF]/70">
            <div className="flex items-center gap-2 mb-4">
              <Plane className="size-4 text-[#FF6B00]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#014D5B]">
                International Trips
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-2.5 gap-x-4">
              {INTERNATIONAL_TRIPS.map((item) => (
                <Link
                  key={item}
                  href="#journeys"
                  className="text-xs text-[#4B6368] hover:text-[#FF6B00] transition-colors line-clamp-1"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
