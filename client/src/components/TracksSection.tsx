import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Heart, Briefcase, Users } from "lucide-react";

import programBg1 from "@assets/e4233973-f268-4750-a414-c16228f1d7d8_1768495991921.jpg";
import programBg2 from "@assets/IMG_0241_1768312222850.jpg";
import programBg3 from "@assets/IMG_5405_1768496202738.JPG";

const programImages = [programBg1, programBg2, programBg3];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  briefcase: Briefcase,
  users: Users,
};

const programColors: Record<string, {
  primary: string;
  overlay: string;
  overlayActive: string;
  gradient: string;
  border: string;
}> = {
  nahjak: {
    primary: "#D4A847",
    overlay: "rgba(212,140,10,0.38)",
    overlayActive: "rgba(212,140,10,0.55)",
    gradient: "linear-gradient(to top, rgba(100,60,0,0.92) 0%, rgba(60,35,0,0.5) 45%, transparent 100%)",
    border: "rgba(212,168,71,0.6)",
  },
  resala: {
    primary: "#2BB9D6",
    overlay: "rgba(0,100,130,0.42)",
    overlayActive: "rgba(0,100,130,0.58)",
    gradient: "linear-gradient(to top, rgba(0,40,60,0.92) 0%, rgba(0,25,45,0.5) 45%, transparent 100%)",
    border: "rgba(43,185,214,0.6)",
  },
  badir: {
    primary: "#a78bfa",
    overlay: "rgba(80,30,160,0.42)",
    overlayActive: "rgba(80,30,160,0.58)",
    gradient: "linear-gradient(to top, rgba(30,5,70,0.92) 0%, rgba(20,5,50,0.5) 45%, transparent 100%)",
    border: "rgba(167,139,250,0.6)",
  },
};

const TRANSITION_DURATION = 0.6;
const EASE = [0.32, 0.72, 0, 1];
const EASE_OUT = [0, 0, 0.2, 1];

export function TracksSection() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;
  const [activeProgram, setActiveProgram] = useState<string | null>(null);
  const [pendingProgram, setPendingProgram] = useState<string | null>(null);
  const [, navigate] = useLocation();
  
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const allPrograms = useMemo(() => {
    const programs: Array<{
      id: string;
      name: string;
      tagline: string;
      description: string;
      icon: string;
      details: string;
      achievements?: string[];
    }> = [];
    
    tracks.items.forEach((track: any) => {
      if (track.programs) {
        track.programs.forEach((program: any) => {
          programs.push(program);
        });
      } else {
        programs.push(track);
      }
    });
    
    return programs;
  }, [tracks.items]);

  const handleProgramClick = useCallback((programId: string) => {
    if (pendingProgram) return;
    
    if (activeProgram === programId) {
      setActiveProgram(null);
    } else if (activeProgram !== null) {
      setPendingProgram(programId);
      setActiveProgram(null);
    } else {
      setActiveProgram(programId);
    }
  }, [activeProgram, pendingProgram]);

  const handleAnimationComplete = useCallback(() => {
    if (pendingProgram && activeProgram === null) {
      setActiveProgram(pendingProgram);
      setPendingProgram(null);
    }
  }, [pendingProgram, activeProgram]);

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
        </motion.div>
      </div>

      <motion.div 
        className={`flex flex-col lg:flex-row ${isRTL ? 'lg:flex-row-reverse' : ''}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {allPrograms.map((program, index) => {
          const Icon = iconMap[program.icon] || Heart;
          const isActive = activeProgram === program.id;
          const hasActive = activeProgram !== null;
          const pc = programColors[program.id] || programColors.nahjak;
          
          return (
            <motion.div
              key={program.id}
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
                index < allPrograms.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
              } ${isRTL && index < allPrograms.length - 1 ? 'lg:border-r-0 lg:border-l' : ''}`}
              style={{ borderColor: pc.border }}
              onClick={() => handleProgramClick(program.id)}
              data-testid={`program-card-${program.id}`}
            >
              {/* Colored top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 z-20" style={{ background: pc.primary }} />

              <motion.div 
                className="absolute inset-0"
                animate={{ scale: isActive ? 1.03 : 1 }}
                transition={{ duration: TRANSITION_DURATION * 1.5, ease: EASE }}
              >
                <motion.div 
                  className="absolute inset-0 bg-cover bg-center will-change-[filter,transform]"
                  style={{ backgroundImage: `url(${programImages[index % programImages.length]})` }}
                  animate={{ filter: isActive ? 'blur(4px)' : 'blur(0px)' }}
                  transition={{ duration: TRANSITION_DURATION * 0.8, ease: EASE }}
                />
                {/* Program-specific colored overlay */}
                <motion.div
                  className="absolute inset-0"
                  style={{ background: isActive ? pc.overlayActive : pc.overlay }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: TRANSITION_DURATION, ease: EASE }}
                />
                {/* Dark gradient from bottom */}
                <div className="absolute inset-0" style={{ background: pc.gradient }} />
              </motion.div>
              
              <div className={`relative z-10 h-full flex flex-col justify-end p-6 sm:p-10 lg:p-16 pb-10 sm:pb-16 lg:pb-24 ${isRTL ? 'text-right' : 'text-left'}`}>
                
                <motion.span
                  className="text-6xl sm:text-8xl lg:text-9xl font-thin absolute top-20 lg:top-8 right-8 select-none"
                  style={{ color: pc.primary }}
                  animate={{ 
                    opacity: isActive ? 0 : 0.25,
                    scale: isActive ? 0.95 : 1,
                  }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>

                <div className={`flex items-end gap-4 sm:gap-5 mb-5 sm:mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <motion.div 
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center backdrop-blur-sm flex-shrink-0"
                    style={{ background: `${pc.primary}20`, border: `1.5px solid ${pc.primary}60` }}
                    animate={{ scale: isActive ? 1.08 : 1 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: pc.primary }} />
                  </motion.div>
                  
                  <div className="flex-1 min-w-0">
                    <motion.span 
                      className="text-sm sm:text-base uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold block mb-1 sm:mb-2"
                      style={{ color: pc.primary }}
                      animate={{ 
                        opacity: hasActive && !isActive ? 0 : 1,
                        y: hasActive && !isActive ? -4 : 0,
                      }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      {program.tagline}
                    </motion.span>
                    <motion.h3 
                      className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight"
                      animate={{
                        scale: isActive ? 1.01 : 1,
                      }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      {program.name}
                    </motion.h3>
                  </div>
                </div>

                <AnimatePresence mode="popLayout">
                  {!hasActive && (
                    <motion.p
                      key="collapsed-desc"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8, transition: { duration: 0.2, ease: EASE_OUT } }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="text-white/70 text-xl sm:text-2xl lg:text-2xl leading-relaxed max-w-lg line-clamp-3 mb-6"
                    >
                      {program.description}
                    </motion.p>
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
                      className="mt-6"
                    >
                      <p className="text-white/80 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mb-8 sm:mb-10">
                        {program.description}
                      </p>
                      
                      <div className="space-y-8 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-8 lg:gap-10 mb-8 sm:mb-10">
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, ease: EASE, delay: 0.25 }}
                        >
                          <h4 className="text-white/50 text-base uppercase tracking-[0.12em] mb-4 font-semibold">
                            {language === 'ar' ? 'عن البرنامج' : 'About'}
                          </h4>
                          <p className="text-white/70 text-lg sm:text-xl leading-relaxed">
                            {program.details}
                          </p>
                        </motion.div>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, ease: EASE, delay: 0.3 }}
                        >
                          <h4 className="text-white/50 text-base uppercase tracking-[0.12em] mb-4 font-semibold">
                            {language === 'ar' ? 'الإنجازات' : 'Achievements'}
                          </h4>
                          <ul className="space-y-3">
                            {program.achievements?.map((achievement, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, ease: EASE, delay: 0.35 + idx * 0.05 }}
                                className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                              >
                                <span className="w-2 h-2 rounded-full bg-[#D4A847]/70 mt-2.5 flex-shrink-0" />
                                <span className="text-white/70 text-lg leading-relaxed">
                                  {achievement}
                                </span>
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      </div>
                      
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, ease: EASE, delay: 0.45 }}
                        className={`flex items-center gap-4 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}
                      >
                        <a href="#get-involved">
                          <Button
                            variant="outline"
                            size="lg"
                            className="border-white/20 text-white bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/30 transition-all duration-300 text-base px-6 py-3"
                            data-testid={`program-cta-${program.id}`}
                          >
                            <span className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                              {language === 'ar' ? 'سجّل الآن' : 'Register Now'}
                              <ArrowIcon className="w-4 h-4" />
                            </span>
                          </Button>
                        </a>
                        <Button
                          size="lg"
                          onClick={(e) => { e.stopPropagation(); navigate(`/programs/${program.id}`); }}
                          className="text-base px-6 py-3 font-semibold transition-all duration-300 hover:brightness-110"
                          style={{ background: pc.primary, color: "#000" }}
                          data-testid={`program-view-more-${program.id}`}
                        >
                          <span className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            {language === 'ar' ? 'اعرف المزيد' : 'View More'}
                            <ArrowIcon className="w-4 h-4" />
                          </span>
                        </Button>
                      </motion.div>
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
                      data-testid={`program-toggle-${program.id}`}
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
