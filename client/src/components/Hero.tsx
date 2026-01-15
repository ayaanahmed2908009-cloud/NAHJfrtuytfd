import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { ArrowLeft, ArrowRight } from "lucide-react";

import heroVideo from "@assets/Internships_Cohort_2_(2)_1768489482332.mp4";

interface HeroProps {
  onExploreClick: () => void;
  onPartnerClick: () => void;
}

export function Hero({ onExploreClick, onPartnerClick }: HeroProps) {
  const { content, isRTL } = useLanguage();
  const { hero, about } = content;

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section 
      className="relative min-h-screen flex items-end pb-24 sm:pb-32 overflow-hidden bg-white"
      data-testid="hero-section"
    >
      <div className="absolute inset-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="hero-background-video"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </div>

      <div className="absolute inset-0 bg-[#0a2a3a]/60" />
      
      <div 
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(to top, rgba(10, 42, 58, 0.9) 0%, transparent 100%)'
        }}
      />

      <div className={`relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-20 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className={`max-w-3xl ${isRTL ? 'mr-0 ml-auto' : 'ml-0 mr-auto'}`}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-6"
          >
            <span 
              className="inline-block px-4 py-1.5 rounded-full bg-[#D4A847]/20 text-[#D4A847] text-xs font-medium tracking-wide border border-[#D4A847]/30"
              data-testid="hero-kicker"
            >
              {about.kicker}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="font-bold tracking-tight text-white mb-6 leading-[1.15]"
            style={{
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              textShadow: '0 2px 20px rgba(0,0,0,0.3)'
            }}
            data-testid="hero-headline"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-white/90 mb-10 leading-[1.9] max-w-xl"
            data-testid="hero-subtext"
          >
            {hero.subtext}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className={`flex flex-col sm:flex-row gap-4 ${isRTL ? 'sm:flex-row-reverse sm:justify-end' : 'items-start'}`}
            data-testid="hero-cta-container"
          >
            <Button
              size="lg"
              onClick={onExploreClick}
              className="group px-8 py-6 text-base font-semibold bg-[#D4A847] text-[#0a2a3a] hover:bg-[#e5b952] border-0 rounded-full shadow-lg shadow-[#D4A847]/25 transition-all duration-200 hover:shadow-xl hover:shadow-[#D4A847]/30 w-full sm:w-auto"
              data-testid="button-explore-tracks"
            >
              <span className="flex items-center gap-2">
                {hero.primaryCta.label}
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onPartnerClick}
              className="px-8 py-6 text-base font-semibold bg-white/10 text-white border-white/30 hover:bg-white/20 hover:border-white/50 rounded-full backdrop-blur-sm transition-all duration-200 w-full sm:w-auto"
              data-testid="button-partner"
            >
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
