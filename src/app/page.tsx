import { Hero } from "@/components/sections/hero";
import { Destinations } from "@/components/sections/destinations";
import { TravelStyles } from "@/components/sections/travel-styles";
import { Journeys } from "@/components/sections/journeys";
import { MovingRoute } from "@/components/sections/moving-route";
import { TravellerStories } from "@/components/sections/traveller-stories";
import { Manifesto } from "@/components/sections/manifesto";
import { Playground } from "@/components/sections/playground";
import { Planning } from "@/components/sections/planning";
import { FAQ } from "@/components/sections/faq";
import { ClosingFooter } from "@/components/sections/closing-footer";

export default function Home() {
  return (
    <main className="flex min-h-full flex-col">
      <Hero />
      <Destinations />
      <TravelStyles />
      <Journeys />
      <MovingRoute />
      <TravellerStories />
      <Manifesto />
      <Playground />
      <Planning />
      <FAQ />
      <ClosingFooter />
    </main>
  );
}


