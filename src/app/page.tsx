import { Hero } from "@/components/hero/Hero";
import { ChainProof } from "@/components/home/ChainProof";
import { GrowthTimeline } from "@/components/home/GrowthTimeline";
import { BrandTicker } from "@/components/home/BrandTicker";
import { FoodShowcase } from "@/components/food/FoodShowcase";
import { FireSection } from "@/components/home/FireSection";
import { GrowthStatement } from "@/components/home/GrowthStatement";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { JourneyTeaser } from "@/components/journey/JourneyTeaser";
import { LocationFinder } from "@/components/locations/LocationFinder";
import { CateringSection } from "@/components/catering/CateringSection";
import { SocialGrid } from "@/components/social/SocialGrid";
import { FranchiseSection } from "@/components/franchise/FranchiseSection";

export default function Home() {
  return (
    <>
      <Hero />
      <ChainProof />
      <GrowthTimeline />
      <BrandTicker />
      <FoodShowcase />
      <FireSection />
      <GrowthStatement />
      <ReviewsSection />
      <JourneyTeaser />
      <LocationFinder />
      <CateringSection />
      <SocialGrid />
      <FranchiseSection />
    </>
  );
}
