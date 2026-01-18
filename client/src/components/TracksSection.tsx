import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Heart, Briefcase, Users } from "lucide-react";

import programBg1 from "@assets/e4233973-f268-4750-a414-c16228f1d7d8_1768495991921.jpg";
import programBg2 from "@assets/IMG_0241_1768312222850.jpg";

const trackImages = [programBg1, programBg2];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  briefcase: Briefcase,
  users: Users,
};

const TRANSITION_DURATION = 0.6;
const EASE = [0.32, 0.72, 0, 1];
const EASE_OUT = [0, 0, 0.2, 1];

export function TracksSection() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;
  const [activeTrack, setActiveTrack] = useState<string | null>(null);
  const [pendingTrack, setPendingTrack] = useState<string | null>(null);
  
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const handleTrackClick = useCallback((trackId: string) => {
    if (pendingTrack) return;
    
    if (activeTrack === trackId) {
      setActiveTrack(null);
    } else if (activeTrack !== null) {
      setPendingTrack(trackId);
      setActiveTrack(null);
    } else {
      setActiveTrack(trackId);
    }
  }, [activeTrack, pendingTrack]);

  const handleAnimationComplete = useCallback(() => {
    if (pendingTrack && activeTrack === null) {
      setActiveTrack(pendingTrack);
      setPendingTrack(null);
    }
  }, [pendingTrack, activeTrack]);

  return (
    <section 
      id="tracks" 
      className="relative overflow-hidden bg-[#0a2a3a]"
      data-testid="tracks-section"
    >
      <div className="relative lg:absolute lg:top-0 lg:left-0 lg:right-0 z-20 pt-24 pb-10 px-6 sm:px-8 lg:px-16 lg:pointer-events-none bg-[#0a2a3a] lg:bg-transparent">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={isRTL ? 'text-right' : 'text-left'}
        >
          <span className="text-[#D4A847] text-sm sm:text-base uppercase tracking-[0.3em] font-medium mb-4 block">
            {language === 'ar' ? 'اكتشف' : 'Discover'}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight text-white tracking-tight" data-testid="tracks-title">
            {tracks.title}
          </h2>
          <p className="mt-4 text-white/60 text-lg lg:text-xl max-w-2xl">
            {tracks.subtitle}
          </p>
        </motion.div>
      </div>

      <motion.div 
        className={`flex flex-col lg:flex-row ${isRTL ? 'lg:flex-row-reverse' : ''}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {tracks.items.map((track: any, index: number) => {
          const isActive = activeTrack === track.id;
          const hasActive = activeTrack !== null;
          const trackPrograms = track.programs || [];
          
          return (
            <motion.div
              key={track.id}
              layout="position"
              initial={false}
              animate={{
                flex: isActive ? 2.5 : hasActive ? 0.5 : 1,
              }}
              transition={{ 
                duration: TRANSITION_DURATION,
                ease: EASE,
                layout: { duration: TRANSITION_DURATION * 0.8 }
              }}
              onAnimationComplete={handleAnimationComplete}
              className={`relative overflow-hidden cursor-pointer group min-h-[60vh] lg:min-h-screen ${
                index < tracks.items.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
              } ${isRTL && index < tracks.items.length - 1 ? 'lg:border-r-0 lg:border-l' : ''} border-white/10`}
              onClick={() => handleTrackClick(track.id)}
              data-testid={`track-card-${track.id}`}
            >
              <motion.div 
                className="absolute inset-0"
                animate={{
                  scale: isActive ? 1.03 : 1,
                }}
                transition={{ duration: TRANSITION_DURATION * 1.5, ease: EASE }}
              >
                <motion.div 
                  className="absolute inset-0 bg-cover bg-center will-change-[filter,transform]"
                  style={{ backgroundImage: `url(${trackImages[index % trackImages.length]})` }}
                  animate={{
                    filter: isActive ? 'blur(4px)' : 'blur(0px)',
                  }}
                  transition={{ duration: TRANSITION_DURATION * 0.8, ease: EASE }}
                />
                <motion.div 
                  className="absolute inset-0 bg-[#0a2a3a]"
                  animate={{
                    opacity: isActive ? 0.65 : 0.5,
                  }}
                  transition={{ duration: TRANSITION_DURATION, ease: EASE }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a] via-[#0a2a3a]/30 to-transparent" />
              </motion.div>
              
              <div className={`relative z-10 h-full flex flex-col justify-end p-6 sm:p-10 lg:p-16 pb-10 sm:pb-16 lg:pb-24 ${isRTL ? 'text-right' : 'text-left'}`}>
                
                <motion.span
                  className={`text-white/20 text-6xl sm:text-8xl lg:text-9xl font-thin absolute top-20 lg:top-8 ${isRTL ? 'left-8' : 'right-8'} select-none`}
                  animate={{ 
                    opacity: isActive ? 0 : 0.2,
                    scale: isActive ? 0.95 : 1,
                  }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>

                <div className="mb-5 sm:mb-6">
                  <motion.span 
                    className="text-[#D4A847] text-sm sm:text-base uppercase tracking-[0.15em] sm:tracking-[0.2em] font-medium block mb-2"
                    animate={{ 
                      opacity: hasActive && !isActive ? 0 : 1,
                      y: hasActive && !isActive ? -4 : 0,
                    }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    {language === 'ar' ? 'المسار' : 'Track'} {index + 1}
                  </motion.span>
                  <motion.h3 
                    className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight"
                    animate={{
                      scale: isActive ? 1.01 : 1,
                    }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {track.name}
                  </motion.h3>
                </div>

                <AnimatePresence mode="popLayout">
                  {!hasActive && (
                    <motion.div
                      key="collapsed-content"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8, transition: { duration: 0.2, ease: EASE_OUT } }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <p className="text-white/70 text-xl sm:text-2xl leading-relaxed max-w-lg mb-6">
                        {track.description}
                      </p>
                      <div className={`flex items-center gap-3 mb-16 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="text-white/50 text-sm">
                          {trackPrograms.length} {language === 'ar' ? 'برامج' : 'Programs'}
                        </span>
                        <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          {trackPrograms.map((prog: any) => {
                            const Icon = iconMap[prog.icon] || Heart;
                            return (
                              <div 
                                key={prog.id}
                                className="w-8 h-8 rounded-full border border-[#D4A847]/30 flex items-center justify-center bg-white/5"
                              >
                                <Icon className="w-4 h-4 text-[#D4A847]/70" />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="popLayout">
                  {isActive && (
                    <motion.div
                      key="expanded-content"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20, transition: { duration: 0.25, ease: EASE_OUT } }}
                      transition={{ duration: 0.45, ease: EASE, delay: 0.15 }}
                      className="mt-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <p className="text-white/70 text-lg sm:text-xl leading-relaxed max-w-2xl mb-8">
                        {track.description}
                      </p>
                      
                      <div className="space-y-6">
                        {trackPrograms.map((program: any, progIndex: number) => {
                          const Icon = iconMap[program.icon] || Heart;
                          return (
                            <motion.div
                              key={program.id}
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.4, ease: EASE, delay: 0.2 + progIndex * 0.1 }}
                              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
                              data-testid={`program-card-${program.id}`}
                            >
                              <div className={`flex items-start gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <div className="w-12 h-12 rounded-full border border-[#D4A847]/40 flex items-center justify-center bg-white/5 flex-shrink-0">
                                  <Icon className="w-5 h-5 text-[#D4A847]" />
                                </div>
                                <div className="flex-1">
                                  <span className="text-[#D4A847] text-xs uppercase tracking-[0.15em] font-medium block mb-1">
                                    {program.tagline}
                                  </span>
                                  <h4 className="text-2xl sm:text-3xl font-light text-white">
                                    {program.name}
                                  </h4>
                                </div>
                              </div>
                              
                              <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-4">
                                {program.description}
                              </p>
                              
                              <div className="mb-4">
                                <h5 className="text-white/50 text-sm uppercase tracking-[0.1em] mb-3 font-medium">
                                  {language === 'ar' ? 'الإنجازات' : 'Achievements'}
                                </h5>
                                <ul className="space-y-2">
                                  {program.achievements?.slice(0, 3).map((achievement: string, idx: number) => (
                                    <li
                                      key={idx}
                                      className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A847]/60 flex-shrink-0" />
                                      <span className="text-white/60 text-sm">
                                        {achievement}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <a href="#get-involved">
                                <Button
                                  variant="outline"
                                  size="default"
                                  className="border-white/20 text-white bg-white/5 backdrop-blur-sm"
                                  data-testid={`program-cta-${program.id}`}
                                >
                                  <span className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                    {language === 'ar' ? 'سجّل الآن' : 'Register Now'}
                                    <ArrowIcon className="w-4 h-4" />
                                  </span>
                                </Button>
                              </a>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="popLayout">
                  {!isActive && (
                    <motion.div
                      key="arrow-indicator"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15, ease: EASE_OUT } }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={`absolute bottom-8 sm:bottom-12 lg:bottom-16 ${isRTL ? 'left-8 sm:left-10 lg:left-16' : 'right-8 sm:right-10 lg:right-16'}`}
                      data-testid={`track-toggle-${track.id}`}
                    >
                      <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/40 group-hover:bg-white/5 transition-all duration-300">
                        <ArrowIcon className="w-4 h-4 text-white/50 group-hover:text-white/80 transition-colors duration-300" />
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
