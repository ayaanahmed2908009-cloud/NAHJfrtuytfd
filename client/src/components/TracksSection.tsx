import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Heart, Briefcase, Users, X } from "lucide-react";

import programBg1 from "@assets/IMG_1007_1768311260426.jpg";
import programBg2 from "@assets/IMG_0241_1768312222850.jpg";
import programBg3 from "@assets/IMG_6100_1768312217786.jpg";

const programImages = [programBg1, programBg2, programBg3];

const programColors = [
  { bg: "#0a2a3a", hover: "#0d3347" },  // Dark teal for Nomakkin
  { bg: "#1a5f4a", hover: "#1f7058" },  // Green for Resala
  { bg: "#8B2635", hover: "#a12d3f" },  // Deep red for Badir
];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  briefcase: Briefcase,
  users: Users,
};

export function TracksSection() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;
  const [activeProgram, setActiveProgram] = useState<string | null>(null);
  
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const handleProgramClick = (programId: string) => {
    setActiveProgram(activeProgram === programId ? null : programId);
  };

  return (
    <section 
      id="tracks" 
      className="relative py-16 sm:py-20 md:py-28 overflow-hidden bg-white"
      data-testid="tracks-section"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={`mb-10 sm:mb-14 ${isRTL ? 'text-right' : 'text-left'}`}>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0a2a3a] mb-4"
            data-testid="tracks-title"
          >
            {tracks.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-lg sm:text-xl text-[#D4A847] leading-relaxed max-w-3xl"
            data-testid="tracks-subtitle"
          >
            {tracks.subtitle}
          </motion.p>
        </div>

        {/* Horizontal Program Tracks - Misk Style */}
        <motion.div 
          className={`flex flex-col lg:flex-row ${isRTL ? 'lg:flex-row-reverse' : ''} min-h-[100vh] lg:min-h-[80vh]`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {tracks.items.map((program, index) => {
            const Icon = iconMap[program.icon] || Heart;
            const isActive = activeProgram === program.id;
            const colors = programColors[index];
            
            return (
              <motion.div
                key={program.id}
                layout
                initial={false}
                animate={{
                  flex: isActive ? 3 : 1,
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`relative overflow-hidden min-h-[280px] lg:min-h-full cursor-pointer ${
                  index < tracks.items.length - 1 ? 'border-b-4 lg:border-b-0 lg:border-r-4' : ''
                } ${isRTL && index < tracks.items.length - 1 ? 'lg:border-r-0 lg:border-l-4' : ''} border-white`}
                style={{ backgroundColor: colors.bg }}
                onClick={() => handleProgramClick(program.id)}
                data-testid={`program-card-${program.id}`}
              >
                {/* Background Image */}
                <motion.div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-300"
                  style={{ backgroundImage: `url(${programImages[index]})` }}
                  animate={{
                    filter: isActive ? 'blur(8px) brightness(0.4)' : 'blur(0px) brightness(0.7)',
                  }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Content Container */}
                <div className={`relative z-10 h-full flex flex-col p-6 sm:p-8 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {/* Header - Always visible */}
                  <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#D4A847]" />
                      </div>
                      <AnimatePresence mode="wait">
                        {(isActive || !activeProgram) && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <h3 className="text-xl sm:text-2xl font-bold text-white">
                              {program.name}
                            </h3>
                            <span className="text-sm text-[#D4A847]">
                              {program.tagline}
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    
                    {/* Arrow / Close Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProgramClick(program.id);
                      }}
                      className="w-10 h-10 rounded-full bg-white/10"
                      aria-expanded={isActive}
                      aria-label={isActive ? (language === 'ar' ? 'إغلاق' : 'Close') : (language === 'ar' ? 'فتح' : 'Open')}
                      data-testid={`program-toggle-${program.id}`}
                    >
                      {isActive ? (
                        <X className="w-5 h-5 text-white" />
                      ) : (
                        <ArrowIcon className="w-5 h-5 text-white" />
                      )}
                    </Button>
                  </div>

                  {/* Collapsed Description */}
                  <AnimatePresence mode="wait">
                    {!isActive && !activeProgram && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed line-clamp-3"
                      >
                        {program.description}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Expanded Content */}
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="flex-1 mt-6 overflow-y-auto"
                      >
                        <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-6">
                          {program.description}
                        </p>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-lg font-bold text-white mb-3">
                              {language === 'ar' ? 'عن البرنامج' : 'About the Program'}
                            </h4>
                            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                              {program.details}
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="text-lg font-bold text-white mb-3">
                              {language === 'ar' ? 'الإنجازات' : 'Achievements'}
                            </h4>
                            <ul className="space-y-2">
                              {program.achievements?.map((achievement, idx) => (
                                <li
                                  key={idx}
                                  className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                                >
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4A847]" />
                                  <span className="text-sm text-white/90">
                                    {achievement}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        
                        <div className={`mt-6 pt-4 border-t border-white/20 flex ${isRTL ? 'justify-start' : 'justify-end'}`}>
                          <a href="#get-involved">
                            <Button
                              size="lg"
                              data-testid={`program-cta-${program.id}`}
                            >
                              <span className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                {language === 'ar' ? 'انضم للبرنامج' : 'Join Program'}
                                <ArrowIcon className="w-4 h-4" />
                              </span>
                            </Button>
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
