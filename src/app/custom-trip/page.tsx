import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Sparkles, SlidersHorizontal, ArrowLeft } from "lucide-react";
import { CustomTripForm } from "@/components/custom-trip/custom-trip-form";
import { ClosingFooter } from "@/components/sections/closing-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

export const metadata: Metadata = {
  title: "Plan Your Dream Trip — Custom Trip Planner",
  description:
    "Every journey is different. Tell us what you have in mind, and we'll help you plan a trip that matches your vibe, budget and preferences with bespoke itineraries.",
  alternates: {
    canonical: "/custom-trip",
  },
  openGraph: {
    title: "Plan Your Dream Trip — Custom Trip Planner | MovingMania",
    description:
      "Every journey is different. Tell us what you have in mind, and we'll help you plan a trip that matches your vibe, budget and preferences with bespoke itineraries.",
    url: "/custom-trip",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Plan Your Dream Trip with MovingMania",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan Your Dream Trip — Custom Trip Planner | MovingMania",
    description:
      "Every journey is different. Tell us what you have in mind, and we'll help you plan a trip that matches your vibe, budget and preferences with bespoke itineraries.",
  },
};

const CUSTOM_TRIP_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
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
      name: "Custom Trip Planner",
      item: "https://movingmania.in/custom-trip",
    },
  ],
};

export default function CustomTripPage() {
  return (
    <main className="min-h-screen bg-[#FDFCFB] text-[#333333]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CUSTOM_TRIP_BREADCRUMB_SCHEMA),
        }}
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
            <li className="font-bold text-[#014D5B]">
              Custom Trip Planner
            </li>
          </ol>

          <Link
            href="/#journeys"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#0A7C86] hover:text-[#014D5B] transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Explore Group Trips</span>
          </Link>
        </div>
      </nav>

      {/* Header Banner */}
      <section
        aria-label="Custom Trip Planner Hero"
        className="relative w-full bg-[#014D5B] text-white py-12 sm:py-16 lg:py-20 overflow-hidden"
      >
        {/* Subtle decorative background blur shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 size-72 rounded-full bg-[#0A7C86]/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 size-80 rounded-full bg-[#FF6B00]/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC247] border border-white/25 shadow-xs mb-4">
            <SlidersHorizontal className="size-3.5 text-[#FFC247]" />
            <span>Bespoke Travel Experiences</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
            Plan Your Dream Trip
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Every journey is different. Tell us what you have in mind, and we&apos;ll help you plan a trip that matches your vibe, budget and preferences.
          </p>

          {/* Trust points */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-semibold text-[#B9E6EA]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-[#FFC247]" />
              Tailored Itineraries
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-[#FFC247]" />
              Verified Accommodations
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-[#FFC247]" />
              Dedicated WhatsApp Travel Desk
            </span>
          </div>
        </div>
      </section>

      {/* Main Form Content */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <CustomTripForm />
      </div>

      {/* Footer and Floating WhatsApp */}
      <ClosingFooter />
      <FloatingWhatsApp />
    </main>
  );
}
