import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Users, Calendar, Compass, Target } from "lucide-react";

import aboutImage from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";
import programImage from "@assets/IMG_1007_1768311260426.jpg";

const statIcons = [Target, Users, Compass];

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

      <div className="absolute inset-0 bg-[#0a2a3a]/70" />

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          
          <div className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center`}>
            
            <div className={`${isRTL ? 'lg:order-2' : 'lg:order-1'}`}>
              <motion.div
                initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="grid grid-cols-2 gap-5 max-w-lg"
                data-testid="about-stats-container"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0 }}
                  className="col-span-1 row-span-2 rounded-2xl overflow-hidden relative h-[340px]"
                  data-testid="about-program-card"
                >
                  <img 
                    src={programImage} 
                    alt="Training/Volunteering Program" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white/80 text-xs font-medium mb-1">Training/Volunteering</p>
                    <p className="text-white text-lg font-bold">Program</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="col-span-1 h-[160px] rounded-2xl bg-[#D4A847]/15 backdrop-blur-md border border-[#D4A847]/30 flex flex-col items-center justify-center p-4"
                  data-testid="about-stat-0"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4A847]/25 flex items-center justify-center mb-3">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-[#7DD3FC]" data-testid="stat-value-0">
                    {about.stats?.[0]?.value || "10,000+"}
                  </div>
                  <div className="text-xs text-white/70 font-medium" data-testid="stat-label-0">
                    {about.stats?.[0]?.label || "مستفيد"}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="col-span-1 h-[160px] rounded-2xl bg-[#D4A847]/15 backdrop-blur-md border border-[#D4A847]/30 flex flex-col items-center justify-center p-4"
                  data-testid="about-stat-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4A847]/25 flex items-center justify-center mb-3">
                    <Compass className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-[#7DD3FC]" data-testid="stat-value-1">
                    {about.stats?.[2]?.value || "+25"}
                  </div>
                  <div className="text-xs text-white/70 font-medium" data-testid="stat-label-1">
                    {about.stats?.[2]?.label || "مسار مهني"}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="col-span-2 h-[140px] rounded-2xl bg-[#D4A847]/15 backdrop-blur-md border border-[#D4A847]/30 flex flex-col items-center justify-center p-4"
                  data-testid="about-stat-2"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4A847]/25 flex items-center justify-center mb-3">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-[#7DD3FC]" data-testid="stat-value-2">
                    {about.stats?.[1]?.value || "2+"}
                  </div>
                  <div className="text-xs text-white/70 font-medium" data-testid="stat-label-2">
                    {about.stats?.[1]?.label || "سنوات من العطاء"}
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className={`${isRTL ? 'lg:order-1' : 'lg:order-2'}`}>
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
                  className="inline-block px-4 py-2 rounded-full bg-[#D4A847] text-[#0a2a3a] text-xs font-semibold tracking-wide uppercase mb-6"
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
                className={`text-base sm:text-lg text-white/90 leading-[1.8] mb-4 ${isRTL ? 'text-right' : 'text-left'}`}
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
          </div>
        </div>
      </div>
    </section>
  );
}
