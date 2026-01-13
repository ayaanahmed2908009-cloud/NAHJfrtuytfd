import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Compass, Lightbulb, Rocket } from "lucide-react";

import aboutImage from "@assets/IMG_0954_1768297026944.JPG";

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
      className="py-20 md:py-32 bg-[#0a2a3a] overflow-hidden"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
          
          <motion.div 
            initial={{ opacity: 0, x: isRTL ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`relative ${isRTL ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#D4A847]/20 to-transparent rounded-3xl blur-2xl" />
              
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src={aboutImage} 
                  alt="Nahj youth program" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a]/60 via-transparent to-transparent" />
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className={`absolute -bottom-6 ${isRTL ? '-left-6' : '-right-6'} bg-[#D4A847] text-[#0a2a3a] px-6 py-4 rounded-xl shadow-2xl`}
              >
                <span className="text-sm font-bold block">{about.miskBadge}</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: isRTL ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`${isRTL ? 'text-right lg:order-1' : 'text-left lg:order-2'}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
                {about.title}
              </h2>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl text-white/70 leading-relaxed mb-12"
            >
              {about.description}
            </motion.p>

            <div className="space-y-6">
              {about.pillars?.map((pillar, idx) => {
                const Icon = iconMap[pillar.icon] || Compass;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                    className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#D4A847]/10 border border-[#D4A847]/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#D4A847]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-white/60">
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
