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

      <div className="absolute inset-0 bg-[#0a2a3a]/70" />

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          
          <div className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center`}>
            
            <div className={`${isRTL ? 'lg:order-2' : 'lg:order-1'} flex justify-center`}>
              <motion.div
                initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative w-[420px] h-[480px]"
                data-testid="about-stats-container"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0 }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-[160px] h-[160px] rounded-2xl bg-[#D4A847]/20 backdrop-blur-md border border-[#D4A847]/40 flex flex-col items-center justify-center p-4"
                  data-testid="about-stat-0"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#D4A847]/30 flex items-center justify-center mb-3">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-[#7DD3FC]" data-testid="stat-value-0">
                    {about.stats?.[0]?.value || "10,000+"}
                  </div>
                  <div className="text-sm text-white/80 font-medium text-center" data-testid="stat-label-0">
                    {about.stats?.[0]?.label || "مستفيد"}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="absolute top-[200px] left-0 w-[160px] h-[160px] rounded-2xl bg-[#D4A847]/20 backdrop-blur-md border border-[#D4A847]/40 flex flex-col items-center justify-center p-4"
                  data-testid="about-stat-1"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#D4A847]/30 flex items-center justify-center mb-3">
                    <Calendar className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-[#7DD3FC]" data-testid="stat-value-1">
                    {about.stats?.[1]?.value || "2+"}
                  </div>
                  <div className="text-sm text-white/80 font-medium text-center" data-testid="stat-label-1">
                    {about.stats?.[1]?.label || "سنوات من العطاء"}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute top-[200px] right-0 w-[160px] h-[160px] rounded-2xl bg-[#D4A847]/20 backdrop-blur-md border border-[#D4A847]/40 flex flex-col items-center justify-center p-4"
                  data-testid="about-stat-2"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#D4A847]/30 flex items-center justify-center mb-3">
                    <Compass className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-[#7DD3FC]" data-testid="stat-value-2">
                    {about.stats?.[2]?.value || "+25"}
                  </div>
                  <div className="text-sm text-white/80 font-medium text-center" data-testid="stat-label-2">
                    {about.stats?.[2]?.label || "مسار مهني"}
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
