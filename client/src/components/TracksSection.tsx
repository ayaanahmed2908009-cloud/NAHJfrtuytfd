import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Heart, Briefcase, Users } from "lucide-react";

import programBg1 from "@assets/IMG_1007_1768311260426.jpg";
import programBg2 from "@assets/IMG_0241_1768312222850.jpg";
import programBg3 from "@assets/IMG_6100_1768312217786.jpg";

const programImages = [programBg1, programBg2, programBg3];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  briefcase: Briefcase,
  users: Users,
};

export function TracksSection() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;
  const [activeProgram, setActiveProgram] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const handleProgramClick = useCallback((programId: string) => {
    if (isTransitioning) return;
    
    if (activeProgram === programId) {
      // Closing the same card
      setActiveProgram(null);
    } else if (activeProgram !== null) {
      // Switching cards: close first, then open
      setIsTransitioning(true);
      setActiveProgram(null);
      
      setTimeout(() => {
        setActiveProgram(programId);
        setIsTransitioning(false);
      }, 400);
    } else {
      // Opening a card when none is open
      setActiveProgram(programId);
    }
  }, [activeProgram, isTransitioning]);

  return (
    <section 
      id="tracks" 
      className="relative overflow-hidden bg-[#0a2a3a]"
      data-testid="tracks-section"
    >
      {/* Section Header - Overlaid on top */}
      <div className="absolute top-0 left-0 right-0 z-20 pt-16 pb-8 px-8 lg:px-16 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={isRTL ? 'text-right' : 'text-left'}
        >
          <span className="text-[#D4A847]/80 text-xs uppercase tracking-[0.4em] font-medium mb-3 block">
            {language === 'ar' ? 'اكتشف' : 'Discover'}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight text-white/90 tracking-tight" data-testid="tracks-title">
            {language === 'ar' ? 'مسارات نهج' : 'NAHJ Tracks'}
          </h2>
        </motion.div>
      </div>

      {/* Program Cards - Full screen immersive */}
      <motion.div 
        className={`flex flex-col lg:flex-row ${isRTL ? 'lg:flex-row-reverse' : ''} min-h-[200vh] lg:min-h-screen`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {tracks.items.map((program, index) => {
          const Icon = iconMap[program.icon] || Heart;
          const isActive = activeProgram === program.id;
          const hasActive = activeProgram !== null;
          
          return (
            <motion.div
              key={program.id}
              layout
              initial={false}
              animate={{
                flex: isActive ? 2.5 : hasActive ? 0.5 : 1,
              }}
              transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
              className={`relative overflow-hidden cursor-pointer group ${
                index < tracks.items.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
              } ${isRTL && index < tracks.items.length - 1 ? 'lg:border-r-0 lg:border-l' : ''} border-white/20`}
              onClick={() => handleProgramClick(program.id)}
              data-testid={`program-card-${program.id}`}
            >
              {/* Background Image with Overlay */}
              <motion.div 
                className="absolute inset-0"
                animate={{
                  scale: isActive ? 1.05 : 1,
                }}
                transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
              >
                <motion.div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${programImages[index]})` }}
                  animate={{
                    filter: isActive ? 'blur(8px)' : 'blur(0px)',
                  }}
                  transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                />
                {/* Dark tint overlay */}
                <div className="absolute inset-0 bg-[#0a2a3a]/50" />
                {/* Gradient overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a]/90 via-[#0a2a3a]/40 to-[#0a2a3a]/20"
                  animate={{
                    opacity: isActive ? 1 : 0.9,
                  }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
              
              {/* Content */}
              <div className={`relative z-10 h-full flex flex-col justify-end p-10 lg:p-16 pb-16 lg:pb-24 ${isRTL ? 'text-right' : 'text-left'}`}>
                
                {/* Program Number */}
                <motion.span
                  className="text-white/30 text-8xl lg:text-9xl font-thin absolute top-8 right-8 select-none"
                  animate={{ opacity: isActive ? 0 : 0.3 }}
                  transition={{ duration: 0.3 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>

                {/* Icon & Title */}
                <div className={`flex items-end gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <motion.div 
                    className="w-12 h-12 rounded-full border border-[#D4A847]/50 flex items-center justify-center"
                    animate={{ scale: isActive ? 1.1 : 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-5 h-5 text-[#D4A847]" />
                  </motion.div>
                  
                  <div>
                    <motion.span 
                      className="text-[#D4A847] text-xs uppercase tracking-[0.2em] font-medium block mb-1"
                      animate={{ opacity: hasActive && !isActive ? 0 : 1 }}
                    >
                      {program.tagline}
                    </motion.span>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white tracking-tight">
                      {program.name}
                    </h3>
                  </div>
                </div>

                {/* Description - Shows when not active and no other is active */}
                <AnimatePresence mode="wait">
                  {!hasActive && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="text-white/70 text-sm lg:text-base leading-relaxed max-w-sm line-clamp-2 mb-6"
                    >
                      {program.description}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Expanded Content */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="mt-4"
                    >
                      <p className="text-white/90 text-base lg:text-lg leading-relaxed max-w-2xl mb-8">
                        {program.description}
                      </p>
                      
                      <div className="grid lg:grid-cols-2 gap-8 mb-8">
                        <div>
                          <h4 className="text-white/50 text-xs uppercase tracking-[0.15em] mb-4">
                            {language === 'ar' ? 'عن البرنامج' : 'About'}
                          </h4>
                          <p className="text-white/80 text-sm lg:text-base leading-relaxed">
                            {program.details}
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="text-white/50 text-xs uppercase tracking-[0.15em] mb-4">
                            {language === 'ar' ? 'الإنجازات' : 'Achievements'}
                          </h4>
                          <ul className="space-y-2">
                            {program.achievements?.map((achievement, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: isRTL ? 10 : -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: 0.2 + idx * 0.05 }}
                                className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                              >
                                <span className="w-1 h-1 rounded-full bg-[#D4A847]" />
                                <span className="text-white/80 text-sm">
                                  {achievement}
                                </span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <a href="#get-involved">
                        <Button
                          variant="outline"
                          size="lg"
                          className="border-white/30 text-white bg-transparent"
                          data-testid={`program-cta-${program.id}`}
                        >
                          <span className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            {language === 'ar' ? 'انضم للبرنامج' : 'Join Program'}
                            <ArrowIcon className="w-4 h-4" />
                          </span>
                        </Button>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Arrow indicator when collapsed */}
                <AnimatePresence>
                  {!isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`absolute bottom-8 ${isRTL ? 'left-8' : 'right-8'}`}
                      data-testid={`program-toggle-${program.id}`}
                    >
                      <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white/60 transition-colors">
                        <ArrowIcon className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
