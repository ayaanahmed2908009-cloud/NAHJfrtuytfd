import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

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
  const { hero } = content;

  return (
    <section 
      className="relative min-h-screen flex items-end overflow-hidden bg-[#0a2a3a]"
      data-testid="hero-section"
    >
      <div className="absolute inset-0 flex justify-center">
        <div className="grid grid-cols-4 md:grid-cols-5 grid-rows-3 h-full w-full max-w-[1920px]">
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
            className="col-span-1 row-span-1 relative overflow-hidden hidden md:block"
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
            className="col-span-1 row-span-1 relative overflow-hidden hidden md:block"
          >
            <img src={heroImg5} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.35 }}
            className="col-span-1 row-span-1 relative overflow-hidden hidden md:block"
          >
            <img src={heroImg10} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="col-span-2 md:col-span-3 row-span-1 relative overflow-hidden"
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
            className="col-span-1 row-span-1 relative overflow-hidden hidden md:block"
          >
            <img src={heroImg8} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-0 bg-[#0d3d4a]/70 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a]/60 via-transparent to-[#0a2a3a]/30" />

      <div className={`relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 md:pb-32 ${isRTL ? 'text-right' : 'text-left'}`}>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-[#D4A847] mb-4 sm:mb-6 max-w-3xl leading-tight"
          data-testid="hero-headline"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="text-sm sm:text-base md:text-lg lg:text-xl text-white/80 max-w-2xl mb-8 sm:mb-10 leading-relaxed"
          data-testid="hero-subtext"
        >
          {hero.subtext}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${isRTL ? 'sm:flex-row-reverse sm:justify-end' : 'items-start'}`}
        >
          <Button
            size="lg"
            onClick={onExploreClick}
            className="px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold bg-[#D4A847] text-[#0a2a3a] hover:bg-[#c49a3d] border-0 rounded-md w-full sm:w-auto"
            data-testid="button-explore-tracks"
          >
            {hero.primaryCta.label}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onPartnerClick}
            className="px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold bg-transparent text-white border-white/60 hover:bg-white/10 rounded-md w-full sm:w-auto"
            data-testid="button-partner"
          >
            {hero.secondaryCta.label}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
