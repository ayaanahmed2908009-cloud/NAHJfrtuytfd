import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { ArrowLeft, ArrowRight } from "lucide-react";

import heroImg7 from "@assets/IMG_1007_1768311260426.jpg";
import heroImg12 from "@assets/IMG_6100_1768312217786.jpg";

interface HeroProps {
  onExploreClick: () => void;
  onPartnerClick: () => void;
}

export function Hero({ onExploreClick, onPartnerClick }: HeroProps) {
  const { content, isRTL } = useLanguage();
  const { hero } = content;

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section 
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a2a3a]"
      data-testid="hero-section"
    >
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img 
          src={heroImg7} 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover blur-[2px]"
          data-testid="hero-background-image"
        />
      </motion.div>

      <div className="absolute inset-0 bg-[#0a2a3a]/75" />
      
      <div 
        className="absolute inset-0" 
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, rgba(10, 42, 58, 0.4) 50%, rgba(10, 42, 58, 0.85) 100%),
            linear-gradient(to top, rgba(10, 42, 58, 0.9) 0%, transparent 40%, transparent 60%, rgba(10, 42, 58, 0.6) 100%)
          `
        }}
      />

      <div 
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(to top, rgba(10, 42, 58, 1) 0%, transparent 100%)'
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
              {hero.kicker || "بدعم من مؤسسة مسك"}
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
            className="text-base sm:text-lg md:text-xl text-white/85 mb-10 leading-relaxed max-w-xl"
            style={{ textWrap: 'balance' } as any}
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
              className="px-8 py-6 text-base font-semibold bg-white/5 text-white border-white/30 hover:bg-white/15 hover:border-white/50 rounded-full backdrop-blur-sm transition-all duration-200 w-full sm:w-auto"
              data-testid="button-partner"
            >
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className={`hidden lg:block absolute bottom-20 ${isRTL ? 'left-10' : 'right-10'} w-72 h-48 rounded-xl overflow-hidden shadow-2xl`}
        initial={{ opacity: 0, x: isRTL ? -30 : 30, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <img 
          src={heroImg12} 
          alt="" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a]/60 to-transparent" />
      </motion.div>
    </section>
  );
}
