import { HeroBackground } from "@/components/hero/HeroBackground";
import { HeroContent } from "@/components/hero/HeroContent";
import { GameplayVideoCard } from "@/components/hero/GameplayVideoCard";
import { FloatingBadges } from "@/components/hero/FloatingBadges";
import { TrustIndicators } from "@/components/hero/TrustIndicators";
import { PlayerToolkit } from "@/components/toolkit/PlayerToolkit";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function HeroSection() {
  return (
    <HeroBackground>
      <SiteHeader />

      <main
        id="main-content"
        className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10 lg:px-8 lg:pb-24 lg:pt-12"
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-10">
          <div className="order-1 lg:col-start-1 lg:row-start-1">
            <HeroContent />
          </div>

          <div className="relative order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <GameplayVideoCard />
            <FloatingBadges />
          </div>

          <div className="order-3 lg:col-span-2 lg:row-start-3">
            <PlayerToolkit />
          </div>

          <div className="order-4 lg:col-start-1 lg:row-start-2">
            <TrustIndicators />
          </div>
        </div>
      </main>
    </HeroBackground>
  );
}
