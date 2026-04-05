import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Heart, Briefcase, Users, ChevronDown, ChevronUp } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  briefcase: Briefcase,
  users: Users,
};

const programColors: Record<string, { primary: string; bg: string; border: string; tag: string }> = {
  nahjak: { primary: "#EAB308", bg: "rgba(234,179,8,0.08)", border: "rgba(234,179,8,0.25)", tag: "rgba(234,179,8,0.15)" },
  resala: { primary: "#2BB9D6", bg: "rgba(43,185,214,0.08)", border: "rgba(43,185,214,0.25)", tag: "rgba(43,185,214,0.15)" },
  badir:  { primary: "#8B5CF6", bg: "rgba(139,92,246,0.08)",  border: "rgba(139,92,246,0.25)",  tag: "rgba(139,92,246,0.15)"  },
};

const trackColors: Record<string, { primary: string; light: string }> = {
  "track-1": { primary: "#EAB308", light: "rgba(234,179,8,0.12)" },
  "track-2": { primary: "#8B5CF6", light: "rgba(139,92,246,0.12)" },
};

const EASE = [0.32, 0.72, 0, 1] as const;

export function TracksSection() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;
  const [activeTrack, setActiveTrack] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const toggle = (id: string) => setActiveTrack(prev => prev === id ? null : id);

  return (
    <section
      id="tracks"
      className="bg-[#060e14] py-20 sm:py-28"
      data-testid="tracks-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, ease: EASE }}
          className={`mb-16 ${isRTL ? "text-right" : "text-left"}`}
        >
          <span className="text-[#D4A847] text-xs sm:text-sm uppercase tracking-[0.3em] font-semibold mb-4 block">
            {language === "ar" ? "اكتشف" : "Discover"}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight mb-4" data-testid="tracks-title">
            {tracks.title}
          </h2>
          <p className="text-white/50 text-lg max-w-xl">
            {tracks.subtitle}
          </p>
        </motion.div>

        {/* Accordion tracks */}
        <div className="space-y-px">
          {tracks.items.map((track: any, index: number) => {
            const isOpen = activeTrack === track.id;
            const tc = trackColors[track.id] || { primary: "#D4A847", light: "rgba(212,168,71,0.12)" };
            const trackPrograms: any[] = track.programs || [];

            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: index * 0.1, ease: EASE }}
              >
                {/* Track header row */}
                <button
                  onClick={() => toggle(track.id)}
                  data-testid={`track-card-${track.id}`}
                  className={`w-full group relative overflow-hidden rounded-2xl transition-all duration-300 ${
                    isOpen ? "rounded-b-none" : ""
                  }`}
                  style={{
                    background: isOpen ? tc.light : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isOpen ? tc.primary + "40" : "rgba(255,255,255,0.07)"}`,
                    borderBottom: isOpen ? "none" : undefined,
                  }}
                >
                  {/* Colored top accent bar when open */}
                  {isOpen && (
                    <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: tc.primary }} />
                  )}

                  <div className={`flex items-center justify-between px-8 py-7 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <div className={`flex items-center gap-6 ${isRTL ? "flex-row-reverse" : ""}`}>
                      {/* Number */}
                      <span
                        className="text-5xl sm:text-6xl font-thin tabular-nums leading-none select-none transition-colors duration-300"
                        style={{ color: isOpen ? tc.primary : "rgba(255,255,255,0.15)" }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className={isRTL ? "text-right" : "text-left"}>
                        <p className="text-white/40 text-xs uppercase tracking-widest mb-1 font-medium">
                          {language === "ar" ? "المسار" : "Track"} {index + 1}
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-light text-white">{track.name}</h3>
                      </div>
                    </div>

                    <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                      {/* Program count pill */}
                      {!isOpen && (
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-white/40 text-sm border border-white/10 rounded-full px-3 py-1">
                          {trackPrograms.length} {language === "ar" ? "برامج" : "programs"}
                        </span>
                      )}

                      {/* Arrow */}
                      <div
                        className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300"
                        style={{
                          borderColor: isOpen ? tc.primary + "60" : "rgba(255,255,255,0.12)",
                          background: isOpen ? tc.primary + "15" : "transparent",
                        }}
                      >
                        {isOpen
                          ? <ChevronUp className="w-4 h-4" style={{ color: tc.primary }} />
                          : <ChevronDown className="w-4 h-4 text-white/40" />
                        }
                      </div>
                    </div>
                  </div>
                </button>

                {/* Expanded content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.42, ease: EASE }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        className="rounded-b-2xl px-8 pt-2 pb-8"
                        style={{
                          background: tc.light,
                          border: `1px solid ${tc.primary}40`,
                          borderTop: "none",
                        }}
                      >
                        <p className={`text-white/55 text-base sm:text-lg leading-relaxed max-w-2xl mb-8 ${isRTL ? "text-right" : "text-left"}`}>
                          {track.description}
                        </p>

                        <div className={`grid gap-4 ${trackPrograms.length === 1 ? "sm:grid-cols-1 max-w-2xl" : "sm:grid-cols-2"}`}>
                          {trackPrograms.map((program: any, pi: number) => {
                            const Icon = iconMap[program.icon] || Heart;
                            const pc = programColors[program.id] || programColors.nahjak;

                            return (
                              <motion.div
                                key={program.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, delay: pi * 0.08, ease: EASE }}
                                className="rounded-xl p-6 flex flex-col"
                                style={{ background: pc.bg, border: `1px solid ${pc.border}` }}
                                data-testid={`program-card-${program.id}`}
                              >
                                {/* Icon + name row */}
                                <div className={`flex items-center gap-3 mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                                  <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: pc.tag, border: `1px solid ${pc.border}` }}
                                  >
                                    <Icon className="w-5 h-5" style={{ color: pc.primary }} />
                                  </div>
                                  <div className={isRTL ? "text-right" : "text-left"}>
                                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold block mb-0.5" style={{ color: pc.primary }}>
                                      {program.tagline}
                                    </span>
                                    <h4 className="text-lg sm:text-xl font-medium text-white leading-tight">{program.name}</h4>
                                  </div>
                                </div>

                                {/* Description */}
                                <p className={`text-white/60 text-sm sm:text-base leading-relaxed mb-5 flex-1 ${isRTL ? "text-right" : "text-left"}`}>
                                  {program.description}
                                </p>

                                {/* Achievements */}
                                <ul className="space-y-2 mb-5">
                                  {program.achievements?.slice(0, 3).map((item: string, idx: number) => (
                                    <li
                                      key={idx}
                                      className={`flex items-center gap-2.5 text-sm text-white/60 ${isRTL ? "flex-row-reverse" : ""}`}
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: pc.primary }} />
                                      {item}
                                    </li>
                                  ))}
                                </ul>

                                {/* CTA */}
                                <a
                                  href="#get-involved"
                                  className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg self-start transition-all duration-200 hover:opacity-80"
                                  style={{ background: pc.tag, color: pc.primary, border: `1px solid ${pc.border}` }}
                                  data-testid={`program-cta-${program.id}`}
                                >
                                  {language === "ar" ? "انضم إلينا" : "Join Us"}
                                </a>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
