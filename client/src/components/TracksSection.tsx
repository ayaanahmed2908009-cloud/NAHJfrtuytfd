import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Heart, Briefcase, Users } from "lucide-react";

import programBg1 from "@assets/e4233973-f268-4750-a414-c16228f1d7d8_1768495991921.jpg";
import programBg2 from "@assets/IMG_0241_1768312222850.jpg";

const programImages = [programBg1, programBg2];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  briefcase: Briefcase,
  users: Users,
};

const TRANSITION_DURATION = 0.6;
const EASE = [0.32, 0.72, 0, 1]; // Smooth deceleration curve
const EASE_OUT = [0, 0, 0.2, 1]; // Quick out for exits

export function TracksSection() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;
  const [activePath, setActivePath] = useState<string | null>(null);
  const [activeProgram, setActiveProgram] = useState<string | null>(null);
  
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section 
      id="tracks" 
      className="relative py-24 bg-[#0a2a3a] overflow-hidden"
      data-testid="tracks-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}
        >
          <span className="text-[#D4A847] text-sm uppercase tracking-[0.3em] font-medium mb-4 block">
            {language === 'ar' ? 'اكتشف' : 'Discover'}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extralight text-white tracking-tight">
            {tracks.title}
          </h2>
          <p className="mt-4 text-white/60 text-lg lg:text-xl max-w-2xl">
            {tracks.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {tracks.items.map((path: any) => (
            <div key={path.id} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm relative overflow-hidden group ${
                  activePath === path.id ? 'ring-2 ring-[#D4A847]/50' : ''
                }`}
              >
                <div className="relative z-10">
                  <h3 className="text-2xl sm:text-3xl font-light text-white mb-3">
                    {path.name}
                  </h3>
                  <p className="text-white/60 text-base leading-relaxed mb-8">
                    {path.description}
                  </p>

                  <div className="space-y-4">
                    {path.programs.map((program: any) => {
                      const Icon = iconMap[program.icon] || Heart;
                      const isProgramActive = activeProgram === program.id;

                      return (
                        <div key={program.id} className="space-y-4">
                          <button
                            onClick={() => setActiveProgram(isProgramActive ? null : program.id)}
                            className={`w-full flex items-center justify-between p-5 rounded-xl border transition-all duration-300 ${
                              isProgramActive 
                                ? 'bg-[#D4A847] border-[#D4A847] text-[#0a2a3a]' 
                                : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                isProgramActive ? 'bg-white/20' : 'bg-[#D4A847]/20'
                              }`}>
                                <Icon className={`w-5 h-5 ${isProgramActive ? 'text-white' : 'text-[#D4A847]'}`} />
                              </div>
                              <span className="text-lg font-medium">{program.name}</span>
                            </div>
                            <ArrowIcon className={`w-5 h-5 transition-transform duration-300 ${isProgramActive ? (isRTL ? '-rotate-90' : 'rotate-90') : ''}`} />
                          </button>

                          <AnimatePresence>
                            {isProgramActive && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="p-6 rounded-xl bg-white/5 border border-white/10 mt-2 space-y-6">
                                  <div>
                                    <h4 className="text-[#D4A847] text-sm uppercase tracking-wider mb-2 font-semibold">
                                      {program.tagline}
                                    </h4>
                                    <p className="text-white/80 leading-relaxed">
                                      {program.details}
                                    </p>
                                  </div>
                                  
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <ul className="space-y-2">
                                      {program.achievements.map((ach: string, i: number) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4A847] mt-1.5 shrink-0" />
                                          {ach}
                                        </li>
                                      ))}
                                    </ul>
                                    <div className="flex items-end justify-end">
                                      <a href="#get-involved" className="w-full sm:w-auto">
                                        <Button className="w-full sm:w-auto bg-[#D4A847] text-[#0a2a3a] hover:bg-[#c49a3d]">
                                          {language === 'ar' ? 'سجّل الآن' : 'Register Now'}
                                        </Button>
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
