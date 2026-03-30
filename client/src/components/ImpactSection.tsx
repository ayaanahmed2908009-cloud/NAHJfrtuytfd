import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Users, Clock, Compass, Briefcase, BookOpen } from "lucide-react";

import sectionBg from "@assets/Screenshot_1447-10-11_at_3.44.57_pm_1774874770473.png";

export function ImpactSection() {
  const { content, isRTL } = useLanguage();
  const { impact } = content;

  const icons = [Users, Clock, Compass, Briefcase, BookOpen];

  return (
    <section 
      id="impact" 
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden"
      data-testid="impact-section"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-white/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={`mb-14 sm:mb-16 lg:mb-20 ${isRTL ? 'text-right' : 'text-left'}`}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-[#5BA4D9]/10 text-[#5BA4D9] text-sm font-semibold mb-5 border border-[#5BA4D9]/20"
          >
            {impact.title}
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0a2a3a] mb-4"
          >
            {impact.subtitle}
          </motion.h2>
          
          <div className="w-16 h-1 bg-[#D4A847] rounded-full" />
        </div>

        <div className="flex flex-col gap-12 sm:gap-16">
          {impact.items.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: "easeOut" }}
                className={`${isRTL ? 'text-right' : 'text-left'}`}
                data-testid={`impact-item-${idx}`}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#5BA4D9]/15 flex items-center justify-center shrink-0">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#5BA4D9]" />
                  </div>

                  <div className="flex-1">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + idx * 0.12, type: "spring", stiffness: 120 }}
                      className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#0a2a3a] mb-2"
                    >
                      {item.value}
                    </motion.div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-0.5 bg-[#D4A847]" />
                      <span className="text-xl sm:text-2xl font-bold text-[#0a2a3a]">
                        {item.label}
                      </span>
                    </div>
                    
                    <p className="text-lg sm:text-xl text-[#0a2a3a]/70 leading-relaxed max-w-3xl">
                      {item.description}
                    </p>
                  </div>
                </div>
                {idx < impact.items.length - 1 && (
                  <div className="mt-12 sm:mt-16 w-full h-px bg-[#0a2a3a]/10" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
