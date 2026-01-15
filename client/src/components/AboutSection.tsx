import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Users, Calendar, Compass } from "lucide-react";

import aboutImage from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";

export function AboutSection() {
  const { content, isRTL } = useLanguage();
  const { about } = content;

  return (
    <section 
      id="about" 
      className="relative h-screen min-h-[700px] overflow-hidden"
      data-testid="about-section"
    >
      <div className="absolute inset-0">
        <img 
          src={aboutImage} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-[#0a2a3a]/75" />

      <div className="absolute top-0 left-0 w-[45%] h-full z-20 pointer-events-none hidden lg:block">
        <div className="relative w-full h-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="absolute pointer-events-auto w-[240px] h-[170px] rounded-2xl backdrop-blur-md bg-white/15 border border-white/25 shadow-2xl flex flex-col items-center justify-center p-5"
            style={{ top: '16%', left: '42%' }}
            data-testid="about-stat-0"
          >
            <div className="w-14 h-14 rounded-xl bg-[#D4A847]/40 flex items-center justify-center mb-3">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div className="text-3xl font-bold text-[#7DD3FC] mb-1" data-testid="stat-value-0">
              {about.stats?.[0]?.value || "10,000+"}
            </div>
            <div className="text-sm text-white/90 font-medium text-center" data-testid="stat-label-0">
              {about.stats?.[0]?.label || "مستفيد"}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="absolute pointer-events-auto w-[240px] h-[170px] rounded-2xl backdrop-blur-md bg-white/15 border border-white/25 shadow-2xl flex flex-col items-center justify-center p-5"
            style={{ top: '43%', left: '18%' }}
            data-testid="about-stat-1"
          >
            <div className="w-14 h-14 rounded-xl bg-[#D4A847]/40 flex items-center justify-center mb-3">
              <Calendar className="w-7 h-7 text-white" />
            </div>
            <div className="text-3xl font-bold text-[#7DD3FC] mb-1" data-testid="stat-value-1">
              {about.stats?.[1]?.value || "2+"}
            </div>
            <div className="text-sm text-white/90 font-medium text-center" data-testid="stat-label-1">
              {about.stats?.[1]?.label || "سنوات من العطاء"}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute pointer-events-auto w-[240px] h-[170px] rounded-2xl backdrop-blur-md bg-white/15 border border-white/25 shadow-2xl flex flex-col items-center justify-center p-5"
            style={{ top: '64%', left: '36%' }}
            data-testid="about-stat-2"
          >
            <div className="w-14 h-14 rounded-xl bg-[#D4A847]/40 flex items-center justify-center mb-3">
              <Compass className="w-7 h-7 text-white" />
            </div>
            <div className="text-3xl font-bold text-[#7DD3FC] mb-1" data-testid="stat-value-2">
              {about.stats?.[2]?.value || "+25"}
            </div>
            <div className="text-sm text-white/90 font-medium text-center" data-testid="stat-label-2">
              {about.stats?.[2]?.label || "مسار مهني"}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          
          <div className="lg:hidden flex flex-wrap justify-center gap-4 mb-10">
            {about.stats?.map((stat, idx) => {
              const icons = [Users, Calendar, Compass];
              const Icon = icons[idx];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="w-[140px] h-[140px] rounded-xl backdrop-blur-md bg-white/15 border border-white/25 shadow-lg flex flex-col items-center justify-center p-4"
                  data-testid={`about-stat-mobile-${idx}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-[#D4A847]/40 flex items-center justify-center mb-2">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-[#7DD3FC]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/90 font-medium text-center">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <div className="w-full lg:w-1/2 lg:pl-6">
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
                  className="inline-block px-5 py-2.5 rounded-full bg-[#D4A847] text-[#0a2a3a] text-sm font-semibold tracking-wide mb-8"
                >
                  {about.kicker}
                </motion.span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.2] mb-8 ${isRTL ? 'text-right' : 'text-left'}`}
              >
                {about.title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className={`text-lg sm:text-xl text-white/95 leading-[1.9] mb-6 ${isRTL ? 'text-right' : 'text-left'}`}
              >
                {about.mission}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className={`text-lg sm:text-xl text-white/80 leading-[1.9] ${isRTL ? 'text-right' : 'text-left'}`}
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
