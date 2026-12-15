import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
  Star,
  ShieldCheck,
  PhoneCall,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  AlertCircle,
  Compass,
  UserCheck,
  Calendar,
} from "lucide-react";
import {
  getAllTours,
  getTourBySlug,
  BIRTHDAY_OFFERS,
  getDeparturesForTour,
} from "@/lib/tours-data";
import { BLOG_POSTS } from "@/lib/blogs-data";
import { ClosingFooter } from "@/components/sections/closing-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllTours().map((tour) => ({
    slug: tour.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    return {
      title: "Tour Not Found",
      description: "The requested tour package could not be found.",
    };
  }

  return {
    title: `${tour.name} (${tour.duration}) — Starting at ${tour.startingPrice} + 5% GST`,
    description: tour.shortDescription,
    alternates: {
      canonical: `/tours/${tour.slug}`,
    },
    openGraph: {
      title: `${tour.name} (${tour.duration}) | MovingMania`,
      description: tour.shortDescription,
      url: `/tours/${tour.slug}`,
      type: "website",
      images: [
        {
          url: tour.image,
          width: 1200,
          height: 630,
          alt: tour.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${tour.name} (${tour.duration}) | MovingMania`,
      description: tour.shortDescription,
      images: [tour.image],
    },
  };
}

export default async function TourDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const birthdayOffer = BIRTHDAY_OFFERS[tour.slug];
  const tourDepartures = getDeparturesForTour(tour.slug);

  const displayPrice = birthdayOffer
    ? birthdayOffer.birthdayPrice
    : tour.startingPrice;

  const datesText =
    tourDepartures.length > 0
      ? tourDepartures.map((d) => d.dates).join(", ")
      : "";

  const encodedWhatsAppMsg = encodeURIComponent(
    birthdayOffer
      ? `Hi MovingMania! I'm interested in booking the ${tour.name} group tour (${tour.duration}) under the Birthday Special Offer at ${birthdayOffer.birthdayPrice} + 5% GST. Preferred departures: ${datesText}. Please share available batch slots and details.`
      : `Hi MovingMania! I'm interested in booking the ${tour.name} tour (${tour.duration}) starting at ${tour.startingPrice} + 5% GST. Please share available dates and itinerary details.`
  );

  const numericPrice = displayPrice.replace(/[^0-9]/g, "");
  const relatedBlog = BLOG_POSTS.find(
    (b) => b.packageHref === `/tours/${tour.slug}`
  );

  const tourJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        name: `${tour.name} (${tour.duration})`,
        description: tour.shortDescription,
        image: tour.image,
        url: `https://movingmania.in/tours/${tour.slug}`,
        touristType: ["Group Travel", "Adventure", "Experiential"],
        provider: {
          "@type": "TravelAgency",
          name: "MovingMania",
          url: "https://movingmania.in",
        },
        offers: {
          "@type": "Offer",
          price: numericPrice,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `https://movingmania.in/tours/${tour.slug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://movingmania.in/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tours",
            item: "https://movingmania.in/#journeys",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: tour.name,
            item: `https://movingmania.in/tours/${tour.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#FDFCFB] text-[#333333]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tourJsonLd) }}
      />
      {/* Breadcrumb Navigation Strip */}
      <nav
        aria-label="Breadcrumb"
        className="w-full bg-[#F4F9FA] border-b border-[#E2ECEF] py-3 text-xs"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <ol className="flex items-center gap-1.5 text-[#4B6368] overflow-x-auto whitespace-nowrap">
            <li>
              <Link href="/" className="hover:text-[#014D5B] transition-colors font-medium">
                Home
              </Link>
            </li>
            <ChevronRight className="size-3 text-[#4B6368]/60 shrink-0" />
            <li>
              <Link href="/#journeys" className="hover:text-[#014D5B] transition-colors font-medium">
                Tours
              </Link>
            </li>
            <ChevronRight className="size-3 text-[#4B6368]/60 shrink-0" />
            <li className="font-bold text-[#014D5B] truncate max-w-[200px] sm:max-w-none">
              {tour.name}
            </li>
          </ol>

          <Link
            href="/#journeys"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#0A7C86] hover:text-[#014D5B] transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>All Trips</span>
          </Link>
        </div>
      </nav>

      {/* Large Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#014D5B] text-white">
        <div className="relative min-h-[380px] sm:min-h-[460px] md:min-h-[500px] w-full flex flex-col justify-end pt-14 sm:pt-20 pb-8 sm:pb-12">
          <Image
            src={tour.image}
            alt={`${tour.name} (${tour.duration}) — ${tour.location}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Gradient Overlay for high visual contrast */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#014D5B] via-[#014D5B]/60 to-black/30"
            aria-hidden="true"
          />

          {/* Hero Content Overlay */}
          <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {birthdayOffer && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm">
                  <Sparkles className="size-3 text-[#FFC247]" />
                  🎂 Birthday Special Offer
                </span>
              )}

              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-bold text-white border border-white/30">
                <Clock className="size-3 text-[#FFC247]" />
                {tour.duration}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-bold text-white border border-white/30">
                <UserCheck className="size-3 text-[#FFC247]" />
                24/7 On-Ground Coordinator(not applicable for customised trips)
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-black/40 backdrop-blur-md px-2.5 py-1 text-xs font-bold text-white">
                <Star className="size-3 fill-[#FFC247] text-[#FFC247]" />
                <span>{tour.rating}</span>
                <span className="text-white/70">({tour.reviewsCount} reviews)</span>
              </span>
            </div>

            {/* Tour Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] max-w-4xl">
              {tour.name}
            </h1>

            {/* Location & Short Description */}
            <div className="mt-3 flex items-center gap-2 text-xs sm:text-sm text-[#B9E6EA] font-semibold">
              <MapPin className="size-4 text-[#FF6B00] shrink-0" />
              <span>{tour.location}</span>
            </div>

            <p className="mt-2 text-sm sm:text-base text-white/90 max-w-2xl font-normal leading-relaxed">
              {tour.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Layout (Editorial left column, sticky booking card right) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Left Editorial Section (8 columns) */}
          <div className="lg:col-span-8 space-y-10">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x sm:divide-[#E2ECEF]/80 p-4 sm:p-5 rounded-2xl bg-white border border-[#E2ECEF] shadow-xs">
              <div className="sm:pr-4">
                <span className="text-[11px] font-semibold text-[#4B6368] uppercase tracking-wider block">
                  Duration
                </span>
                <span className="text-sm sm:text-base font-extrabold text-[#014D5B] mt-0.5 block">
                  {tour.durationBadge}
                </span>
              </div>
              <div className="sm:px-4">
                <span className="text-[11px] font-semibold text-[#4B6368] uppercase tracking-wider block">
                  {birthdayOffer ? "Birthday Special" : "Starting Price"}
                </span>
                {birthdayOffer ? (
                  <div className="mt-0.5">
                    <span className="text-xs text-[#4B6368]/60 line-through block">
                      {birthdayOffer.originalPrice}
                    </span>
                    <span className="text-sm sm:text-base font-extrabold text-[#014D5B] block">
                      {birthdayOffer.birthdayPrice}{" "}
                      <span className="text-[11px] font-bold text-[#0A7C86]">+ 5% GST</span>
                    </span>
                  </div>
                ) : (
                  <span className="text-sm sm:text-base font-extrabold text-[#FF6B00] mt-0.5 block">
                    {tour.startingPrice}{" "}
                    <span className="text-[11px] font-bold text-[#0A7C86]">+ 5% GST</span>
                  </span>
                )}
              </div>
              <div className="sm:px-4">
                <span className="text-[11px] font-semibold text-[#4B6368] uppercase tracking-wider block">
                  Group Type
                </span>
                <span className="text-sm sm:text-base font-extrabold text-[#014D5B] mt-0.5 block">
                  Squad / Couple / Friends
                </span>
              </div>
              <div className="sm:pl-4">
                <span className="text-[11px] font-semibold text-[#4B6368] uppercase tracking-wider block">
                  Category
                </span>
                <span className="text-sm sm:text-base font-extrabold text-[#0A7C86] mt-0.5 block truncate">
                  {tour.categoryLabel}
                </span>
              </div>
            </div>

            {/* Confirmed Upcoming Departures Section */}
            {tourDepartures.length > 0 && (
              <section
                aria-labelledby="departures-heading"
                className="rounded-2xl bg-[#FFF7E6] border-2 border-[#FFC247]/50 p-5 sm:p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-5 text-[#FF6B00]" />
                    <h2
                      id="departures-heading"
                      className="text-base sm:text-lg font-black text-[#014D5B]"
                    >
                      Confirmed Upcoming Departures ({tourDepartures.length})
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#FF6B00] text-white px-2.5 py-0.5 text-xs font-bold shadow-xs">
                    🎂 Birthday Special Offer
                  </span>
                </div>
                <p className="text-xs text-[#4B6368] mb-3 leading-relaxed">
                  Celebrate with our Birthday Special Offer! Choose your preferred fixed departure batch with 24/7 on-ground coordinator:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {tourDepartures.map((dep) => (
                    <div
                      key={dep.id}
                      className="flex flex-col justify-between p-3.5 rounded-xl bg-white border border-[#FFC247]/40 shadow-xs"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-black text-[#014D5B]">
                          <Calendar className="size-3.5 text-[#FF6B00] shrink-0" />
                          <span>{dep.dates}</span>
                        </div>
                        {dep.tripName !== tour.name && (
                          <span className="mt-1 text-[11px] font-bold text-[#FF6B00] block">
                            {dep.tripName}
                          </span>
                        )}
                      </div>
                      <div className="mt-2.5 pt-2 border-t border-[#F0F6F8] flex items-baseline justify-between">
                        <span className="text-xs text-[#4B6368]/60 line-through">
                          {dep.originalPrice}
                        </span>
                        <span className="text-xs font-black text-[#014D5B]">
                          {dep.birthdayPrice}{" "}
                          <span className="text-[10px] font-bold text-[#0A7C86]">+ 5% GST</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* About This Tour */}
            <section aria-labelledby="about-heading" className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E2ECEF] shadow-xs">
              <h2 id="about-heading" className="text-xl sm:text-2xl font-extrabold text-[#014D5B] mb-4">
                About This Journey
              </h2>
              <p className="text-sm sm:text-base text-[#4B6368] leading-relaxed font-normal">
                {tour.longDescription}
              </p>
              {relatedBlog && (
                <div className="mt-4 pt-4 border-t border-[#F0F6F8]">
                  <Link
                    href={`/blogs/${relatedBlog.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0A7C86] hover:text-[#FF6B00] transition-colors"
                  >
                    <span>Read full travel guide: {relatedBlog.title}</span>
                    <ArrowRight className="size-3.5 shrink-0" />
                  </Link>
                </div>
              )}
            </section>

            {/* Highlights Grid */}
            <section aria-labelledby="highlights-heading" className="bg-[#FFF7E6] rounded-2xl p-6 sm:p-8 border border-[#FFC247]/40 shadow-xs">
              <div className="flex items-center gap-2 mb-5">
                <Sparkles className="size-5 text-[#FF6B00]" />
                <h2 id="highlights-heading" className="text-xl sm:text-2xl font-extrabold text-[#014D5B]">
                  Experience Highlights
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {tour.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2.5 bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-[#FFC247]/30"
                  >
                    <CheckCircle2 className="size-4 text-[#0A7C86] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-[#333333] leading-snug">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Full Day-by-Day Itinerary */}
            <section aria-labelledby="itinerary-heading" className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2ECEF]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0A7C86]">
                    Complete Roadmap
                  </span>
                  <h2 id="itinerary-heading" className="text-2xl sm:text-3xl font-extrabold text-[#014D5B]">
                    Day-by-Day Itinerary
                  </h2>
                </div>
                <span className="text-xs font-semibold text-[#4B6368] bg-[#F4F9FA] px-3 py-1.5 rounded-full border border-[#E2ECEF] whitespace-nowrap shrink-0">
                  {tour.itinerary.length} Days Planned
                </span>
              </div>

              {/* Day Cards List */}
              <div className="space-y-4">
                {tour.itinerary.map((dayItem) => (
                  <div
                    key={dayItem.day}
                    className="group rounded-2xl bg-white border border-[#E2ECEF] p-5 sm:p-6 shadow-xs hover:border-[#0A7C86]/50 transition-all"
                  >
                    {/* Day Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-[#F0F6F8]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center size-8 sm:size-9 rounded-xl bg-[#014D5B] text-white text-xs sm:text-sm font-black shadow-xs shrink-0">
                          D{dayItem.day}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors">
                          {dayItem.title}
                        </h3>
                      </div>

                      {dayItem.nightStay && (
                        <span className="self-start sm:self-auto text-[11px] font-semibold text-[#0A7C86] bg-[#F0F9FA] px-2.5 py-1 rounded-full border border-[#D7EDF4] shrink-0">
                          Stay: {dayItem.nightStay}
                        </span>
                      )}
                    </div>

                    {/* Day Activities List */}
                    <ul className="mt-4 space-y-2">
                      {dayItem.activities.map((activity, actIdx) => (
                        <li key={actIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4B6368]">
                          <span className="size-1.5 rounded-full bg-[#FF6B00] mt-2 shrink-0" />
                          <span className="leading-relaxed">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Important Notes & Advisory */}
            {tour.optionalNotes && tour.optionalNotes.length > 0 && (
              <section aria-labelledby="notes-heading" className="rounded-2xl bg-[#F0F9FA] border border-[#D7EDF4] p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3 text-[#014D5B]">
                  <AlertCircle className="size-4 text-[#FF6B00]" />
                  <h3 id="notes-heading" className="text-sm sm:text-base font-bold">
                    Important Tour Notes &amp; Advisory
                  </h3>
                </div>
                <ul className="space-y-2">
                  {tour.optionalNotes.map((note, noteIdx) => (
                    <li key={noteIdx} className="text-xs sm:text-sm text-[#4B6368] flex items-start gap-2">
                      <span className="text-[#0A7C86] font-bold">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Why Book With MovingMania */}
            <section className="rounded-2xl bg-white border border-[#E2ECEF] p-6 sm:p-8">
              <h3 className="text-lg font-extrabold text-[#014D5B] mb-4">
                The MovingMania Advantage
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-start gap-3">
                  <div className="size-9 rounded-xl bg-[#FFF7E6] flex items-center justify-center text-[#FF6B00] shrink-0">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#014D5B]">100% Transparency</h4>
                    <p className="text-[11px] text-[#4B6368] mt-0.5">No hidden charges or unpleasant surprises.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="size-9 rounded-xl bg-[#F0F9FA] flex items-center justify-center text-[#0A7C86] shrink-0">
                    <UserCheck className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#014D5B]">24/7 On-Ground Coordinator(not applicable for customised trips)</h4>
                    <p className="text-[11px] text-[#4B6368] mt-0.5">Dedicated leader with your squad from start to finish.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="size-9 rounded-xl bg-[#FFF2E6] flex items-center justify-center text-[#FF6B00] shrink-0">
                    <Compass className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#014D5B]">Verified Stays</h4>
                    <p className="text-[11px] text-[#4B6368] mt-0.5">Clean, vetted, and experiential homestays.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Booking Sidebar (4 columns) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-36 space-y-6">
            <div className="rounded-[24px] bg-white border-2 border-[#D7EDF4] p-6 sm:p-7 shadow-lg">
              {/* Price Block */}
              <div className="pb-5 border-b border-[#E2ECEF]">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4B6368]">
                    {birthdayOffer ? "Birthday Special Price" : "Starting From"}
                  </span>
                  <span className="rounded-full bg-[#FFF2E6] px-2.5 py-0.5 text-xs font-extrabold text-[#FF6B00] border border-[#FF6B00]/25">
                    {birthdayOffer ? "🎂 Special Deal" : tour.discount}
                  </span>
                </div>

                {birthdayOffer && (
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-[#4B6368]/60 line-through">
                      {birthdayOffer.originalPrice}
                    </span>
                    <span className="text-xs text-[#4B6368]/70">Regular Price</span>
                  </div>
                )}

                <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-black text-[#014D5B]">
                    {displayPrice}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#0A7C86]">
                    + 5% GST
                  </span>
                  {!birthdayOffer && (
                    <span className="text-sm font-medium text-[#4B6368]/60 line-through">
                      {tour.originalPrice}
                    </span>
                  )}
                  <span className="text-xs text-[#4B6368]">/ person</span>
                </div>

                <p className="mt-1 text-[11px] text-[#0A7C86] font-medium">
                  Triple/Quad sharing basis · 5% GST applicable
                </p>

                {tourDepartures.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-[#F0F6F8]">
                    <span className="text-[11px] font-bold text-[#014D5B] block mb-1.5 uppercase tracking-wider">
                      Confirmed Departures:
                    </span>
                    <ul className="space-y-1">
                      {tourDepartures.map((d) => (
                        <li key={d.id} className="text-xs font-medium text-[#4B6368] flex items-center gap-1.5">
                          <span className="size-1.5 rounded-full bg-[#FF6B00] shrink-0" />
                          <span className="font-semibold text-[#014D5B]">{d.dates}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Quick Checklist */}
              <div className="py-4 space-y-2.5 text-xs text-[#4B6368] border-b border-[#E2ECEF]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-[#0A7C86] shrink-0" />
                  <span>Accommodations in vetted stays &amp; camps</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-[#0A7C86] shrink-0" />
                  <span>Internal transfers &amp; guided route transport</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-[#0A7C86] shrink-0" />
                  <span>Breakfast / Meals per client itinerary</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-[#0A7C86] shrink-0" />
                  <span>24/7 On-Ground Coordinator(not applicable for customised trips)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-5 space-y-3">
                {/* Primary CTA: Book / Enquire on WhatsApp */}
                <a
                  href={`https://wa.me/918100427407?text=${encodedWhatsAppMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white py-3.5 px-6 text-sm font-extrabold shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Book / Enquire Now</span>
                  <ArrowRight className="size-4" />
                </a>

                {/* Secondary CTA: Call Expert */}
                <a
                  href="tel:+918100427407"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F4F9FA] hover:bg-[#D7EDF4] text-[#014D5B] border border-[#D7EDF4] py-3 px-6 text-xs sm:text-sm font-bold transition-colors"
                >
                  <PhoneCall className="size-4 text-[#0A7C86]" />
                  <span>Talk to Destination Expert</span>
                </a>
              </div>

              {/* Trust Footer */}
              <div className="mt-5 pt-4 border-t border-[#F0F6F8] flex items-center justify-center gap-2 text-[11px] text-[#4B6368] text-center">
                <ShieldCheck className="size-3.5 text-[#0A7C86]" />
                <span>Instant confirmation · Zero hidden charges</span>
              </div>
            </div>

            {/* Customise Banner */}
            <div className="rounded-2xl bg-[#FFF7E6] border border-[#FFC247]/40 p-5 text-center">
              <h4 className="text-sm font-bold text-[#014D5B]">
                Looking for Custom Dates or Squad Trip?
              </h4>
              <p className="mt-1 text-xs text-[#4B6368]">
                We customise this itinerary for college groups, corporate offsites, and private squads.
              </p>
              <a
                href={`https://wa.me/918100427407?text=${encodeURIComponent(
                  `Hi MovingMania! I want to customise the ${tour.name} trip for my private group.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs font-bold text-[#FF6B00] hover:underline"
              >
                Request Custom Group Itinerary →
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer and Floating WhatsApp */}
      <ClosingFooter />
      <FloatingWhatsApp />
    </main>
  );
}
