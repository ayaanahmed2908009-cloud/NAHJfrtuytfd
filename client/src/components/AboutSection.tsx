import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Compass, Lightbulb, Rocket } from "lucide-react";

import aboutImage from "@assets/IMG_4375_1768312127532.jpeg";

const iconMap: Record<string, any> = {
  compass: Compass,
  lightbulb: Lightbulb,
  rocket: Rocket,
};

export function AboutSection() {
  const { content, isRTL } = useLanguage();
  const { about } = content;

  return (
    <section 
      id="about" 
      className="relative py-24 md:py-40 bg-[#0a2a3a] overflow-hidden"
      data-testid="about-section"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4A847]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#D4A847]/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className={`grid lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`lg:col-span-5 relative ${isRTL ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="relative">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className={`absolute ${isRTL ? '-right-4 -top-4' : '-left-4 -top-4'} w-full h-full border-2 border-[#D4A847]/40 rounded-2xl`} 
              />
              
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className={`absolute ${isRTL ? '-right-8 -top-8' : '-left-8 -top-8'} w-full h-full border border-[#D4A847]/20 rounded-2xl`} 
              />
              
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src={aboutImage} 
                  alt="Nahj youth program" 
                  className="w-full h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a] via-[#0a2a3a]/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a2a3a]/30 to-transparent" />
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5, type: "spring", stiffness: 100 }}
                className={`absolute -bottom-8 ${isRTL ? 'left-8' : 'right-8'} z-10`}
              >
                <div className="bg-gradient-to-br from-[#D4A847] to-[#b8923d] text-[#0a2a3a] px-8 py-5 rounded-xl shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0a2a3a]/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                      </svg>
                    </div>
                    <span className="text-sm font-bold">{about.miskBadge}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className={`lg:col-span-7 ${isRTL ? 'text-right lg:order-1 lg:pr-8' : 'text-left lg:order-2 lg:pl-8'}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-4"
            >
              <span className="inline-block w-16 h-1 bg-[#D4A847] rounded-full mb-6" />
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-8 leading-[1.1]"
            >
              {about.title}
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg sm:text-xl text-white/70 leading-relaxed mb-14 max-w-xl"
            >
              {about.description}
            </motion.p>

            <div className="grid sm:grid-cols-3 gap-6">
              {about.pillars?.map((pillar, idx) => {
                const Icon = iconMap[pillar.icon] || Compass;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                    className={`group ${isRTL ? 'text-right' : 'text-left'}`}
                  >
                    <div className={`p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D4A847]/30 transition-all duration-300 hover:bg-white/[0.07] h-full`}>
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-[#D4A847]/20 to-[#D4A847]/5 border border-[#D4A847]/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 ${isRTL ? 'mr-auto' : 'ml-0'}`}>
                        <Icon className="w-7 h-7 text-[#D4A847]" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
