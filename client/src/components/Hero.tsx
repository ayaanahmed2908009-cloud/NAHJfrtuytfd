import { Button } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { ArrowRight } from "lucide-react";

import heroImg1 from "@assets/7b4af8d9-1011-4056-92b3-26abc4241f13_1768297014529.jpg";
import heroImg2 from "@assets/IMG_1007_1768297021446.jpg";
import heroImg3 from "@assets/IMG_0954_1768297026944.JPG";
import heroImg4 from "@assets/PHOTO-2024-07-14-22-27-03_1768297048210.jpg";

interface HeroProps {
  onExploreClick: () => void;
  onPartnerClick: () => void;
}

export function Hero({ onExploreClick, onPartnerClick }: HeroProps) {
  const { hero } = siteContent;

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 gap-0">
        <div className="relative h-full">
          <img 
            src={heroImg1} 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full">
          <img 
            src={heroImg2} 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full hidden md:block">
          <img 
            src={heroImg3} 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full hidden md:block">
          <img 
            src={heroImg4} 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#1a5a7a]/85 via-[#2a7aa8]/80 to-[#3a9ac8]/75" />

      <div className="relative z-10 max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 max-w-4xl mx-auto leading-tight drop-shadow-lg"
          data-testid="hero-headline"
        >
          {hero.headline}
        </h1>

        <p
          className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 drop-shadow-md"
          data-testid="hero-subtext"
        >
          {hero.subtext}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={onExploreClick}
            className="min-w-[200px] group bg-white text-[#2a7aa8] hover:bg-white/90 border-0"
            data-testid="button-explore-tracks"
          >
            {hero.primaryCta.label}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onPartnerClick}
            className="min-w-[200px] bg-transparent text-white border-white hover:bg-white/10"
            data-testid="button-partner"
          >
            {hero.secondaryCta.label}
          </Button>
        </div>

        <div className="mt-16">
          <button
            onClick={onExploreClick}
            className="text-white/70 hover:text-white transition-colors"
            aria-label="Scroll down"
            data-testid="button-scroll-down"
          >
            <div className="animate-bounce">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
