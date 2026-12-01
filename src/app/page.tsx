import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Destinations } from "@/components/sections/destinations";
import { TravelStyles } from "@/components/sections/travel-styles";
import { Journeys } from "@/components/sections/journeys";
import { PromoBanner } from "@/components/sections/promo-banner";
import { BookWithConfidence } from "@/components/sections/book-with-confidence";
import { VibeWithUs } from "@/components/sections/vibe-with-us";
import { PhotoStoryCarousel } from "@/components/sections/photo-story-carousel";
import { ReasonsToChooseUs } from "@/components/sections/reasons-to-choose-us";
import { TrendingDestinations } from "@/components/sections/trending-destinations";
import { FeaturedPromo } from "@/components/sections/featured-promo";
import { TravellerReviews } from "@/components/sections/traveller-reviews";
import { FAQ } from "@/components/sections/faq";
import { CommunitySection } from "@/components/sections/community-section";
import { RelatedBlogs } from "@/components/sections/related-blogs";
import { FinalCTA } from "@/components/sections/final-cta";
import { DestinationDirectory } from "@/components/sections/destination-directory";
import { ClosingFooter } from "@/components/sections/closing-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

export default function Home() {
  return (
    <main className="flex min-h-full flex-col">
      <Hero />
      <TrustStrip />
      <Destinations />
      <PromoBanner />
      <TravelStyles />
      <Journeys />
      <BookWithConfidence />
      <VibeWithUs />
      <PhotoStoryCarousel />
      <ReasonsToChooseUs />
      <TrendingDestinations />
      <FeaturedPromo />
      <TravellerReviews />
      <FAQ />
      <CommunitySection />
      <RelatedBlogs />
      <FinalCTA />
      <DestinationDirectory />
      <ClosingFooter />
      <FloatingWhatsApp />
    </main>
  );
}
