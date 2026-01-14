import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { ArrowLeft, ArrowRight, Target, Users, Compass } from "lucide-react";

import heroImg1 from "@assets/7b4af8d9-1011-4056-92b3-26abc4241f13_1768297014529.jpg";
import heroImg3 from "@assets/IMG_0954_1768297026944.JPG";
import heroImg5 from "@assets/IMG_5762_1768311225208.JPG";
import heroImg6 from "@assets/PHOTO-2024-07-16-20-34-01_1768311229203.jpg";
import heroImg7 from "@assets/IMG_1007_1768311260426.jpg";
import heroImg8 from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";
import heroImg10 from "@assets/0d0718bf-09a9-4f7f-ba3b-1f93cb98fff9_1768311313856.jpg";
import heroImg11 from "@assets/IMG_4375_1768312127532.jpeg";
import heroImg12 from "@assets/IMG_6100_1768312217786.jpg";
import heroImg13 from "@assets/IMG_0241_1768312222850.jpg";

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
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a2a3a]"
      data-testid="hero-section"
    >
      <motion.div 
        className="absolute inset-0 md:hidden"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img 
          src={heroImg7} 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="hero-background-image-mobile"
        />
      </motion.div>

      <div className="absolute inset-0 hidden md:flex justify-center">
        <div className="grid grid-cols-5 grid-rows-3 h-full w-full max-w-[1920px]">
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0 }}
            className="col-span-2 row-span-2 relative overflow-hidden"
          >
            <img src={heroImg7} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.1 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={heroImg1} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="col-span-1 row-span-2 relative overflow-hidden"
          >
            <img src={heroImg13} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={heroImg11} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.15 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={heroImg3} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.25 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={heroImg5} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.35 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={heroImg10} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="col-span-3 row-span-1 relative overflow-hidden"
          >
            <img src={heroImg12} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.45 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={heroImg6} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={heroImg8} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
        </div>
      </div>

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

      <div className="absolute inset-0 pointer-events-none z-20 hidden md:block" data-testid="hero-cards-container">
        <div className="relative w-full h-full">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute pointer-events-auto w-36 h-36 lg:w-40 lg:h-40 rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 flex flex-col items-center justify-center p-4 shadow-xl"
            style={{ top: '22%', left: isRTL ? 'auto' : '8%', right: isRTL ? '8%' : 'auto' }}
            data-testid="hero-stat-card-1"
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#D4A847]/30 flex items-center justify-center mb-3">
              <Target className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <div className="text-xl lg:text-2xl font-bold text-[#7DD3FC]">
              {about.stats?.[0]?.value || "10,000+"}
            </div>
            <div className="text-[10px] lg:text-xs text-white/70 font-medium text-center">
              {about.stats?.[0]?.label || "مستفيد"}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute pointer-events-auto w-36 h-36 lg:w-40 lg:h-40 rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 flex flex-col items-center justify-center p-4 shadow-xl"
            style={{ top: '38%', left: isRTL ? 'auto' : '16%', right: isRTL ? '16%' : 'auto' }}
            data-testid="hero-stat-card-2"
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#D4A847]/30 flex items-center justify-center mb-3">
              <Compass className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <div className="text-xl lg:text-2xl font-bold text-[#7DD3FC]">
              {about.stats?.[2]?.value || "+25"}
            </div>
            <div className="text-[10px] lg:text-xs text-white/70 font-medium text-center">
              {about.stats?.[2]?.label || "مسار مهني"}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="absolute pointer-events-auto w-36 h-36 lg:w-40 lg:h-40 rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 flex flex-col items-center justify-center p-4 shadow-xl hidden sm:flex"
            style={{ top: '58%', left: isRTL ? 'auto' : '10%', right: isRTL ? '10%' : 'auto' }}
            data-testid="hero-stat-card-3"
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#D4A847]/30 flex items-center justify-center mb-3">
              <Users className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <div className="text-xl lg:text-2xl font-bold text-[#7DD3FC]">
              {about.stats?.[1]?.value || "2+"}
            </div>
            <div className="text-[10px] lg:text-xs text-white/70 font-medium text-center">
              {about.stats?.[1]?.label || "سنوات من العطاء"}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
