import Link from "next/link";
import { Compass, MapPin } from "lucide-react";
import { TOURS } from "@/lib/tours-data";

export function DestinationDirectory() {
  const himalayanNorthTrips = TOURS.filter(
    (t) =>
      t.category === "himalayan" ||
      t.slug.includes("darjeeling") ||
      t.slug.includes("sandakphu") ||
      t.slug.includes("dooars")
  );
  const southWestSpiritualTrips = TOURS.filter(
    (t) => !himalayanNorthTrips.some((h) => h.slug === t.slug)
  );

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
              <Compass className="size-3.5" />
              <span>Explore The Directory</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#014D5B]">
              Real Handcrafted Journeys.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4B6368] max-w-md">
            Handcrafted experiential routes across iconic horizons, holy ghats and sacred frontiers of India.
          </p>
        </div>

        {/* Directory Columns */}
        <div className="mt-8 space-y-8">
          {/* Himalayas & North/East India */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Compass className="size-4 text-[#0A7C86]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#014D5B]">
                Himalayas, North &amp; North East India ({himalayanNorthTrips.length} Tours)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-2 gap-x-4">
              {himalayanNorthTrips.map((tour) => (
                <Link
                  key={tour.slug}
                  href={`/tours/${tour.slug}`}
                  className="min-w-0 py-0.5 text-xs font-medium text-[#4B6368] hover:text-[#FF6B00] transition-colors flex items-center gap-1.5"
                >
                  <span className="size-1.5 rounded-full bg-[#0A7C86] shrink-0" />
                  <span className="truncate">
                    {tour.name} ({tour.durationBadge})
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* South, West & Spiritual / Heritage India */}
          <div className="pt-6 border-t border-[#E2ECEF]/70">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="size-4 text-[#FF6B00]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#014D5B]">
                South, West &amp; Spiritual Circuits ({southWestSpiritualTrips.length} Tours)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-2 gap-x-4">
              {southWestSpiritualTrips.map((tour) => (
                <Link
                  key={tour.slug}
                  href={`/tours/${tour.slug}`}
                  className="min-w-0 py-0.5 text-xs font-medium text-[#4B6368] hover:text-[#FF6B00] transition-colors flex items-center gap-1.5"
                >
                  <span className="size-1.5 rounded-full bg-[#FF6B00] shrink-0" />
                  <span className="truncate">
                    {tour.name} ({tour.durationBadge})
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
