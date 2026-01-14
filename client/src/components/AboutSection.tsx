import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Users, Calendar, Compass, Award, Eye } from "lucide-react";

import aboutImg1 from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";
import aboutImg2 from "@assets/IMG_1007_1768311260426.jpg";
import aboutImg3 from "@assets/PHOTO-2024-07-16-20-34-01_1768311229203.jpg";
import aboutImg4 from "@assets/0d0718bf-09a9-4f7f-ba3b-1f93cb98fff9_1768311313856.jpg";
import aboutImg5 from "@assets/IMG_6100_1768312217786.jpg";
import aboutImg6 from "@assets/7b4af8d9-1011-4056-92b3-26abc4241f13_1768297014529.jpg";

const statIcons = [Users, Calendar, Compass];

export function AboutSection() {
  const { content, isRTL } = useLanguage();
  const { about } = content;

  return (
    <section 
      id="about" 
      className="relative min-h-screen overflow-hidden bg-[#0a2a3a]"
      data-testid="about-section"
    >
      <div className="absolute inset-0">
        <div className="grid grid-cols-3 md:grid-cols-4 grid-rows-3 h-full w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0 }}
            className="col-span-1 row-span-2 relative overflow-hidden"
          >
            <img src={aboutImg1} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={aboutImg2} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={aboutImg3} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="col-span-1 row-span-2 relative overflow-hidden hidden md:block"
          >
            <img src={aboutImg4} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.25 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={aboutImg5} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={aboutImg6} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.35 }}
            className="col-span-2 md:col-span-2 row-span-1 relative overflow-hidden"
          >
            <img src={aboutImg2} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="col-span-1 row-span-1 relative overflow-hidden"
          >
            <img src={aboutImg3} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.45 }}
            className="col-span-1 row-span-1 relative overflow-hidden hidden md:block"
          >
            <img src={aboutImg1} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-0 bg-[#0a2a3a]/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a2a3a]/40 via-transparent to-[#0a2a3a]/60" />

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          
          <div className={`grid lg:grid-cols-12 gap-8 lg:gap-12 items-center ${isRTL ? '' : ''}`}>
            
            <div className={`lg:col-span-4 ${isRTL ? 'lg:order-2' : 'lg:order-1'}`}>
              <motion.div
                initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="grid grid-cols-2 gap-3 sm:gap-4"
                data-testid="about-stats-container"
              >
                {about.stats?.map((stat, idx) => {
                  const IconComponent = statIcons[idx] || Award;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 * idx }}
                      className={`p-4 sm:p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 ${isRTL ? 'text-right' : 'text-left'}`}
                      data-testid={`about-stat-${idx}`}
                    >
                      <div className={`flex items-center gap-2 mb-2 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                        <IconComponent className="w-4 h-4 text-[#D4A847]" />
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-white mb-1" data-testid={`stat-value-${idx}`}>
                        {stat.value}
                      </div>
                      <div className="text-xs sm:text-sm text-white/70 font-medium" data-testid={`stat-label-${idx}`}>
                        {stat.label}
                      </div>
                    </motion.div>
                  );
                })}
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className={`col-span-2 p-4 sm:p-5 rounded-xl bg-[#D4A847]/20 backdrop-blur-md border border-[#D4A847]/30 ${isRTL ? 'text-right' : 'text-left'}`}
                >
                  <div className={`flex items-center gap-2 mb-2 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                    <Eye className="w-4 h-4 text-[#D4A847]" />
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed italic">
                    "{about.quote?.text}"
                  </p>
                  <p className="text-xs text-[#D4A847] mt-2 font-medium">
                    — {about.quote?.attribution}
                  </p>
                </motion.div>
              </motion.div>
            </div>

            <div className={`lg:col-span-8 ${isRTL ? 'lg:order-1' : 'lg:order-2'}`}>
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
                className={`text-base sm:text-lg md:text-xl text-white/80 leading-[1.8] mb-4 sm:mb-6 ${isRTL ? 'text-right' : 'text-left'}`}
              >
                {about.mission}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className={`text-base sm:text-lg text-white/60 leading-[1.8] ${isRTL ? 'text-right' : 'text-left'}`}
              >
                {about.vision}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className={`mt-8 flex items-center gap-3 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}
              >
                <div className="w-12 h-[2px] bg-[#D4A847]" />
                <p className="text-sm text-white/50" data-testid="about-image-caption">
                  {about.imageCaption}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
