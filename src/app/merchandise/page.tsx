import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MessageCircle, ShoppingBag } from "lucide-react";
import { WHATSAPP_PHONE_NUMBER } from "@/lib/merchandise-data";
import { ClosingFooter } from "@/components/sections/closing-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

export const metadata: Metadata = {
  title: "Merchandise — Coming Soon",
  description:
    "Official MovingMania travel apparel, explorer packs, and adventure essentials are launching soon.",
  alternates: {
    canonical: "/merchandise",
  },
  openGraph: {
    title: "MovingMania Merchandise — Coming Soon",
    description:
      "Official MovingMania travel apparel, explorer packs, and adventure essentials are launching soon.",
    url: "/merchandise",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "MovingMania Merchandise Coming Soon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MovingMania Merchandise — Coming Soon",
    description:
      "Official MovingMania travel apparel, explorer packs, and adventure essentials are launching soon.",
  },
};

export default function MerchandisePage() {
  const notifyWhatsAppUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
    "Hi MovingMania! Please notify me when official MovingMania merchandise launches."
  )}`;

  return (
    <main className="flex min-h-full flex-col bg-white">
      <section
        aria-label="Merchandise Coming Soon"
        className="flex-1 w-full bg-[#F4F9FA] py-16 sm:py-24 lg:py-28 flex items-center"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="relative overflow-hidden rounded-3xl bg-[#014D5B] text-white shadow-xl border border-[#0A7C86]/30 px-6 py-14 sm:px-12 sm:py-20 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#0A7C86]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#FF6B00]/20 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E6] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00] border border-[#FFC247]/60 shadow-xs mb-6">
                <Clock className="size-3.5" />
                <span>Coming Soon</span>
              </div>

              <div className="size-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                <ShoppingBag className="size-8 text-[#FFC247]" />
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
                MovingMania <span className="text-[#FF6B00]">Merchandise</span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#B9E6EA] max-w-xl leading-relaxed">
                Our official travel apparel, explorer backpacks, and road-trip essentials
                are on the way.
              </p>

              <p className="mt-2 text-xs sm:text-sm text-white/75 max-w-lg leading-relaxed">
                We are crafting gear built for mountain trails, coastal escapes, and every
                journey beyond boundaries. Stay tuned for the launch!
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  href={notifyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white px-6 py-3 text-xs sm:text-sm font-bold shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageCircle className="size-4" />
                  <span>Notify Me on WhatsApp</span>
                </a>

                <Link
                  href="/#journeys"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3 text-xs sm:text-sm font-semibold transition-all"
                >
                  <span>Explore Trips</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingFooter />
      <FloatingWhatsApp />
    </main>
  );
}
