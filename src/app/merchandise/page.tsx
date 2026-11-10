import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  MessageCircle,
  ShoppingBag,
  ShieldCheck,
  Truck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  MERCHANDISE_PRODUCTS,
  getWhatsAppOrderUrl,
} from "@/lib/merchandise-data";
import { ClosingFooter } from "@/components/sections/closing-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

export const metadata: Metadata = {
  title: "Merchandise — Official Travel Gear & Apparel",
  description:
    "Take a little adventure with you wherever you go. Explore official Moving Mania merchandise, explorer apparel, and adventure accessories.",
  openGraph: {
    title: "Moving Mania Merchandise — Official Travel Gear & Apparel",
    description:
      "Take a little adventure with you wherever you go. Explore official Moving Mania merchandise, explorer apparel, and adventure accessories.",
    type: "website",
  },
};

export default function MerchandisePage() {
  return (
    <main className="flex min-h-full flex-col bg-white">
      {/* 1. Hero Section */}
      <section
        aria-label="Merchandise Hero"
        className="w-full bg-[#F4F9FA] border-b border-[#E2ECEF] py-8 sm:py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#014D5B] text-white shadow-md">
            {/* Background Hero Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=80"
                alt="Moving Mania adventure travel merchandise and explorer accessories"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1280px"
                className="object-cover object-center opacity-30 mix-blend-overlay"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#014D5B] via-[#014D5B]/90 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Hero Content */}
            <div className="relative z-10 max-w-2xl px-6 py-12 sm:px-10 sm:py-16 lg:py-20">
              {/* Sample Collection Notice Pill */}
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E6]/95 backdrop-blur-xs px-3.5 py-1 text-xs font-bold text-[#FF6B00] border border-[#FFC247]/60 shadow-xs mb-4">
                <Sparkles className="size-3.5 text-[#FF6B00]" />
                <span>Sample Collection · Demo Products</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                Moving Mania <span className="text-[#FF6B00]">Merchandise</span>
              </h1>

              <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#B9E6EA] leading-relaxed max-w-xl">
                Take a little adventure with you, wherever you go.
              </p>

              <p className="mt-2 text-xs sm:text-sm text-white/75 max-w-lg leading-normal">
                Preview our upcoming travel apparel, rugged explorer packs, and on-the-road
                essentials. Browse the sample items below and place orders directly on WhatsApp.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98]"
                >
                  <ShoppingBag className="size-4" />
                  <span>Explore Collection</span>
                </a>
                <span className="text-xs text-white/60">
                  Temporary demo collection · Client sample showcase
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How to Order Strip */}
      <section
        aria-label="How WhatsApp Ordering Works"
        className="w-full border-b border-[#E2ECEF] bg-white py-6"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-8">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F0F9FA]">
              <div className="size-10 rounded-full bg-[#014D5B] text-white flex items-center justify-center shrink-0">
                <ShoppingBag className="size-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#014D5B]">1. Choose a Product</p>
                <p className="text-[11px] text-[#4B6368]">Browse the sample products below</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FFF7E6]">
              <div className="size-10 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shrink-0">
                <MessageCircle className="size-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#014D5B]">2. Click &ldquo;Buy Now&rdquo;</p>
                <p className="text-[11px] text-[#4B6368]">Opens WhatsApp with pre-filled details</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F0F9FA]">
              <div className="size-10 rounded-full bg-[#0A7C86] text-white flex items-center justify-center shrink-0">
                <Truck className="size-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#014D5B]">3. Confirm &amp; Dispatch</p>
                <p className="text-[11px] text-[#4B6368]">Our team shares sizes and delivery details</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Collection Section */}
      <section
        id="collection"
        aria-label="Merchandise Collection"
        className="w-full py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0A7C86] mb-1">
                <span>Gear &amp; Apparel</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#014D5B]">
                Explore Our Collection
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#4B6368] max-w-2xl">
                Gear up for your upcoming treks, road trips, and weekend escapes with our
                curated travel-ready sample merchandise.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#F0F9FA] border border-[#D7EDF4] px-3.5 py-1.5 text-xs font-semibold text-[#014D5B]">
              <CheckCircle2 className="size-4 text-[#0A7C86]" />
              <span>{MERCHANDISE_PRODUCTS.length} Sample Products</span>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {MERCHANDISE_PRODUCTS.map((product) => {
              const whatsAppUrl = getWhatsAppOrderUrl(product.name, product.price);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-[#E2ECEF] shadow-xs hover:shadow-lg transition-all duration-200 overflow-hidden hover:-translate-y-1"
                >
                  {/* Card Image Container */}
                  <div>
                    <div className="relative aspect-4/3 w-full overflow-hidden bg-[#F4F9FA]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />

                      {/* Optional Category Tag */}
                      {product.category && (
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#014D5B] shadow-xs">
                            {product.category}
                          </span>
                        </div>
                      )}

                      {/* Optional Highlight Badge */}
                      {product.badge && (
                        <div className="absolute top-3 right-3">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6B00] px-2 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                            <Sparkles className="size-2.5" />
                            {product.badge}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-5">
                      <h3 className="text-base font-bold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors line-clamp-1">
                        {product.name}
                      </h3>

                      <p className="mt-1.5 text-xs text-[#4B6368] line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer: Price & Buy Now */}
                  <div className="p-4 sm:p-5 pt-0">
                    <div className="pt-3.5 border-t border-[#F0F6F8] flex items-center justify-between gap-3 mb-3">
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#4B6368]/70 leading-none">
                          Price
                        </span>
                        <span className="text-xl sm:text-2xl font-black text-[#014D5B] tracking-tight">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <span className="text-[11px] font-medium text-[#0A7C86]">
                        Direct via WhatsApp
                      </span>
                    </div>

                    {/* WhatsApp Buy Now Button */}
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-[#014D5B] hover:bg-[#FF6B00] text-white py-2.5 px-4 text-xs sm:text-sm font-semibold transition-all shadow-xs hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
                      aria-label={`Buy ${product.name} for ₹${product.price.toLocaleString("en-IN")} on WhatsApp`}
                    >
                      <MessageCircle className="size-4" />
                      <span>Buy Now</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sample Notice Callout */}
          <div className="mt-12 rounded-2xl bg-[#FFF7E6] border border-[#FFC247]/40 p-5 sm:p-6 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center size-8 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] mb-2">
              <Sparkles className="size-4" />
            </div>
            <h4 className="text-sm font-bold text-[#014D5B]">
              Temporary Sample Collection
            </h4>
            <p className="mt-1 text-xs text-[#4B6368] leading-relaxed">
              These products and prices are placeholder samples designed for preview and
              demonstration purposes. When clicked, &ldquo;Buy Now&rdquo; opens WhatsApp with your
              selected item details for direct inquiry.
            </p>
          </div>
        </div>
      </section>

      {/* Footer and Floating WhatsApp */}
      <ClosingFooter />
      <FloatingWhatsApp />
    </main>
  );
}
