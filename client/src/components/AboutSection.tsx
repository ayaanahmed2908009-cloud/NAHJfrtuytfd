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

      <div className="relative z-10 h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className={`flex ${isRTL ? 'justify-start' : 'justify-end'}`}>
            <div className={`w-full lg:w-1/2 ${isRTL ? 'lg:pr-12' : 'lg:pl-6'}`}>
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
