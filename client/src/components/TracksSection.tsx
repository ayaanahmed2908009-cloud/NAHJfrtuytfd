import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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

const programColors: Record<string, string> = {
  nahjak:  "#6BBF8E",
  resala:  "#D4A847",
  badir:   "#2BB9D6",
};

const SPRING = { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.9 };
const FAST_SPRING = { type: "spring" as const, stiffness: 120, damping: 22, mass: 0.7 };
const EASE = [0.32, 0.72, 0, 1] as const;
const EASE_OUT = [0, 0, 0.2, 1] as const;
const TRANSITION_DURATION = 0.42;

export function TracksSection() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;
  const [activeTrack, setActiveTrack] = useState<string | null>(null);
  const [expandDirection, setExpandDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const handleTrackClick = (trackId: string) => {
    const newIndex = tracks.items.findIndex((t: any) => t.id === trackId);
    const prevIndex = activeTrack ? tracks.items.findIndex((t: any) => t.id === activeTrack) : -1;
    setExpandDirection(newIndex > prevIndex ? 1 : -1);
    setActiveTrack((prev) => (prev === trackId ? null : trackId));
  };

  return (
    <section
      id="tracks"
      className="relative overflow-hidden bg-[#0a2a3a]"
      data-testid="tracks-section"
    >
      <div className="relative lg:absolute lg:top-0 lg:left-0 lg:right-0 z-20 pt-24 pb-10 px-6 sm:px-8 lg:px-16 lg:pointer-events-none bg-[#0a2a3a] lg:bg-transparent">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={shouldReduceMotion ? { duration: 0.01 } : SPRING}
          className={isRTL ? "text-right" : "text-left"}
        >
          <span className="text-[#D4A847] text-sm sm:text-base uppercase tracking-[0.3em] font-medium mb-4 block">
            {language === "ar" ? "اكتشف" : "Discover"}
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
        className={`flex flex-col lg:flex-row ${isRTL ? "lg:flex-row-reverse" : ""}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={shouldReduceMotion ? { duration: 0.01 } : { duration: 0.6 }}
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
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : {
                      duration: TRANSITION_DURATION,
                      ease: EASE,
                      layout: { duration: TRANSITION_DURATION * 0.8 },
                    }
              }
              whileHover={
                !shouldReduceMotion && !isActive
                  ? { scale: 1.005, transition: { type: "spring", stiffness: 200, damping: 25 } }
                  : undefined
              }
              whileTap={!shouldReduceMotion && !isActive ? { scale: 0.998 } : undefined}
              className={`relative overflow-hidden cursor-pointer group min-h-[60vh] lg:min-h-screen ${
                index < tracks.items.length - 1 ? "border-b lg:border-b-0 lg:border-r" : ""
              } ${isRTL && index < tracks.items.length - 1 ? "lg:border-r-0 lg:border-l" : ""} border-white/10`}
              onClick={() => handleTrackClick(track.id)}
              data-testid={`track-card-${track.id}`}
            >
              <motion.div
                className="absolute inset-0"
                animate={{ scale: isActive ? 1.03 : 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : { duration: TRANSITION_DURATION * 1.5, ease: EASE }
                }
              >
                <motion.div
                  className="absolute inset-0 bg-cover bg-center will-change-[filter,transform]"
                  style={{ backgroundImage: `url(${trackImages[index % trackImages.length]})` }}
                  animate={{ filter: isActive ? "blur(4px)" : "blur(0px)" }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { duration: TRANSITION_DURATION * 0.8, ease: EASE }
                  }
                />
                <motion.div
                  className="absolute inset-0 bg-[#0a2a3a]"
                  animate={{ opacity: isActive ? 0.65 : 0.5 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { duration: TRANSITION_DURATION, ease: EASE }
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a] via-[#0a2a3a]/30 to-transparent" />
              </motion.div>

              <div
                className={`relative z-10 h-full flex flex-col justify-end p-6 sm:p-10 lg:p-16 pb-10 sm:pb-16 lg:pb-24 ${isRTL ? "text-right" : "text-left"}`}
              >
                <motion.span
                  className={`text-white/20 text-6xl sm:text-8xl lg:text-9xl font-thin absolute top-20 lg:top-8 ${isRTL ? "left-8" : "right-8"} select-none`}
                  animate={{ opacity: isActive ? 0 : 0.2, scale: isActive ? 0.95 : 1 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { duration: 0.35, ease: EASE }
                  }
                >
                  {String(index + 1).padStart(2, "0")}
                </motion.span>

                <div className="mb-5 sm:mb-6">
                  <motion.span
                    className="text-[#D4A847] text-sm sm:text-base uppercase tracking-[0.15em] sm:tracking-[0.2em] font-medium block mb-2"
                    animate={{
                      opacity: hasActive && !isActive ? 0 : 1,
                      y: hasActive && !isActive ? -4 : 0,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { duration: 0.28, ease: EASE }
                    }
                  >
                    {language === "ar" ? "المسار" : "Track"} {index + 1}
                  </motion.span>
                  <motion.h3
                    className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight"
                    animate={{ scale: isActive ? 1.01 : 1 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { duration: 0.4, ease: EASE }
                    }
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
                      exit={{ opacity: 0, y: 8, transition: { duration: 0.15, ease: EASE_OUT } }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : { duration: 0.28, ease: EASE }
                      }
                    >
                      <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-lg mb-6">
                        {track.description}
                      </p>
                      <div className={`flex items-center gap-3 mb-16 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <span className="text-white/50 text-sm">
                          {trackPrograms.length} {language === "ar" ? "برامج" : "Programs"}
                        </span>
                        <div className={`flex gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                          {trackPrograms.map((prog: any) => {
                            const Icon = iconMap[prog.icon] || Heart;
                            const color = programColors[prog.id] || "#D4A847";
                            return (
                              <div
                                key={prog.id}
                                className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5"
                                style={{ border: `1px solid ${color}50` }}
                              >
                                <Icon className="w-4 h-4" style={{ color: `${color}bb` }} />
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
                      initial={{ opacity: 0, x: shouldReduceMotion ? 0 : expandDirection * 30, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      exit={{ opacity: 0, x: shouldReduceMotion ? 0 : -expandDirection * 20, y: shouldReduceMotion ? 0 : 8, transition: { duration: 0.2, ease: EASE_OUT } }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : { ...FAST_SPRING, delay: 0.08 }
                      }
                      className="mt-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl mb-6">
                        {track.description}
                      </p>

                      <div className="space-y-4">
                        {trackPrograms.map((program: any, progIndex: number) => {
                          const Icon = iconMap[program.icon] || Heart;
                          const color = programColors[program.id] || "#D4A847";
                          return (
                            <motion.div
                              key={program.id}
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={
                                shouldReduceMotion
                                  ? { duration: 0.01 }
                                  : { ...FAST_SPRING, delay: 0.12 + progIndex * 0.08 }
                              }
                              whileHover={
                                !shouldReduceMotion
                                  ? { scale: 1.02, y: -2, transition: { type: "spring", stiffness: 300, damping: 20 } }
                                  : undefined
                              }
                              whileTap={!shouldReduceMotion ? { scale: 0.98, y: 0 } : undefined}
                              className="backdrop-blur-sm rounded-xl p-5"
                              style={{
                                background: `${color}0d`,
                                border: `1px solid ${color}30`,
                              }}
                              data-testid={`program-card-${program.id}`}
                            >
                              {/* Top accent bar */}
                              <div className="h-0.5 rounded-full mb-4 w-10" style={{ background: color }} />

                              <div className={`flex items-start gap-4 mb-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                                <div
                                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                                  style={{ background: `${color}20`, border: `1px solid ${color}50` }}
                                >
                                  <Icon className="w-4 h-4" style={{ color }} />
                                </div>
                                <div className="flex-1">
                                  <span
                                    className="uppercase tracking-[0.15em] font-medium block mb-0.5 text-xs"
                                    style={{ color }}
                                  >
                                    {program.tagline}
                                  </span>
                                  <h4 className="text-xl sm:text-2xl font-light text-white leading-tight">
                                    {program.name}
                                  </h4>
                                </div>
                              </div>

                              <p className="text-white/65 text-base sm:text-lg leading-relaxed mb-3">
                                {program.description}
                              </p>

                              <div className="mb-4">
                                <h5 className="text-white/40 uppercase tracking-[0.1em] mb-2 font-medium text-xs">
                                  {language === "ar" ? "الإنجازات" : "Achievements"}
                                </h5>
                                <ul className="space-y-1.5">
                                  {program.achievements?.slice(0, 3).map((achievement: string, idx: number) => (
                                    <li key={idx} className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: `${color}90` }} />
                                      <span className="text-white/60 text-sm sm:text-base leading-snug">{achievement}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <a href="#get-involved">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-white bg-white/5 backdrop-blur-sm transition-colors"
                                  style={{ borderColor: `${color}40` }}
                                  data-testid={`program-cta-${program.id}`}
                                >
                                  <span className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                                    {language === "ar" ? "انضم إلينا" : "Join Us"}
                                    <ArrowIcon className="w-3.5 h-3.5" />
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
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.12, ease: EASE_OUT } }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 200, damping: 20 }
                      }
                      whileHover={
                        !shouldReduceMotion
                          ? { scale: 1.15, y: -3, transition: { type: "spring", stiffness: 400, damping: 18 } }
                          : undefined
                      }
                      className={`absolute bottom-8 sm:bottom-12 lg:bottom-16 ${isRTL ? "left-8 sm:left-10 lg:left-16" : "right-8 sm:right-10 lg:right-16"}`}
                      data-testid={`track-toggle-${track.id}`}
                    >
                      <motion.div className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center bg-white/5 group-hover:border-[#D4A847]/50 group-hover:bg-[#D4A847]/10 transition-colors duration-300">
                        <motion.div
                          whileHover={!shouldReduceMotion ? { x: isRTL ? -2 : 2 } : undefined}
                          transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        >
                          <ArrowIcon className="w-4 h-4 text-white/50 group-hover:text-[#D4A847]/80 transition-colors duration-300" />
                        </motion.div>
                      </motion.div>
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
