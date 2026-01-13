import { Button } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { ArrowRight } from "lucide-react";

import heroImg1 from "@assets/7b4af8d9-1011-4056-92b3-26abc4241f13_1768297014529.jpg";
import heroImg2 from "@assets/IMG_1007_1768297021446.jpg";
import heroImg3 from "@assets/IMG_0954_1768297026944.JPG";
import heroImg4 from "@assets/PHOTO-2024-07-14-22-27-03_1768297048210.jpg";
import heroImg5 from "@assets/IMG_5762_1768311225208.JPG";
import heroImg6 from "@assets/PHOTO-2024-07-16-20-34-01_1768311229203.jpg";
import heroImg7 from "@assets/IMG_1007_1768311260426.jpg";
import heroImg8 from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";
import heroImg9 from "@assets/PHOTO-2024-07-14-22-27-03_1768311299557.jpg";
import heroImg10 from "@assets/0d0718bf-09a9-4f7f-ba3b-1f93cb98fff9_1768311313856.jpg";
import heroImg11 from "@assets/IMG_4375_1768312127532.jpeg";
import heroImg12 from "@assets/IMG_6100_1768312217786.jpg";
import heroImg13 from "@assets/IMG_0241_1768312222850.jpg";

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
      <div className="absolute inset-0">
        <div className="grid grid-cols-4 md:grid-cols-6 grid-rows-3 h-full w-full">
          <div className="col-span-2 row-span-2 relative overflow-hidden">
            <img src={heroImg7} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden">
            <img src={heroImg1} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-2 relative overflow-hidden">
            <img src={heroImg13} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-2 row-span-1 relative overflow-hidden hidden md:block">
            <img src={heroImg11} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden">
            <img src={heroImg3} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden hidden md:block">
            <img src={heroImg5} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden hidden md:block">
            <img src={heroImg10} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden">
            <img src={heroImg6} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-2 row-span-1 relative overflow-hidden">
            <img src={heroImg12} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden hidden md:block">
            <img src={heroImg9} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden hidden md:block">
            <img src={heroImg4} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden">
            <img src={heroImg8} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="col-span-1 row-span-1 relative overflow-hidden">
            <img src={heroImg2} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-[#1a5a7a]/85 via-[#2a7aa8]/75 to-[#1a5a7a]/80" />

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
