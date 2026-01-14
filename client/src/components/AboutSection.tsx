import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Users, Calendar, Compass } from "lucide-react";

import aboutImage from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";

const statIcons = [Users, Calendar, Compass];

export function AboutSection() {
  const { content, isRTL } = useLanguage();
  const { about } = content;

  return (
    <section 
      id="about" 
      className="relative min-h-screen overflow-hidden"
      data-testid="about-section"
    >
      <div className="absolute inset-0">
        <img 
          src={aboutImage} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-[#0a2a3a]/60" />

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          
          <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${isRTL ? '' : ''}`}>
            
            <div className={`${isRTL ? 'lg:order-2' : 'lg:order-1'}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`${isRTL ? 'text-right' : 'text-left'}`}
              >
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="inline-block px-4 py-2 rounded-full bg-[#D4A847]/20 text-[#D4A847] text-xs font-semibold tracking-wide uppercase mb-6"
                >
                  {about.kicker}
                </motion.span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mb-6 sm:mb-8 ${isRTL ? 'text-right' : 'text-left'}`}
              >
                {about.title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className={`text-base sm:text-lg md:text-xl text-white/90 leading-[1.8] mb-4 sm:mb-6 ${isRTL ? 'text-right' : 'text-left'}`}
              >
                {about.mission}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className={`text-base sm:text-lg text-white/70 leading-[1.8] ${isRTL ? 'text-right' : 'text-left'}`}
              >
                {about.vision}
              </motion.p>
            </div>

            <div className={`${isRTL ? 'lg:order-1' : 'lg:order-2'}`}>
              <motion.div
                initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
                data-testid="about-stats-container"
              >
                {about.stats?.map((stat, idx) => {
                  const IconComponent = statIcons[idx] || Users;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 * idx }}
                      className={`p-6 sm:p-8 rounded-xl bg-[#D4A847]/20 backdrop-blur-sm border border-[#D4A847]/30 ${isRTL ? 'text-right' : 'text-left'}`}
                      data-testid={`about-stat-${idx}`}
                    >
                      <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                        <div className="w-12 h-12 rounded-lg bg-[#D4A847]/30 flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-6 h-6 text-[#D4A847]" />
                        </div>
                        <div>
                          <div className="text-3xl sm:text-4xl font-bold text-[#0a2a3a] mb-1" data-testid={`stat-value-${idx}`}>
                            {stat.value}
                          </div>
                          <div className="text-sm text-white/80 font-medium" data-testid={`stat-label-${idx}`}>
                            {stat.label}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
