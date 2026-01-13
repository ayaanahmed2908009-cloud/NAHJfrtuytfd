import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";

import aboutImage from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";

export function AboutSection() {
  const { content, isRTL } = useLanguage();
  const { about } = content;

  return (
    <section 
      id="about" 
      className="relative py-20 sm:py-28 md:py-36 lg:py-44 bg-white overflow-hidden"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <div className={`grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-20 ${isRTL ? '' : ''}`}>
          
          <div className={`lg:col-span-6 ${isRTL ? 'lg:order-2' : 'lg:order-1'}`}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`${isRTL ? 'text-right' : 'text-left'}`}
            >
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#D4A847] mb-6">
                {about.kicker}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a2a3a] leading-[1.2] mb-6 sm:mb-8 md:mb-10 ${isRTL ? 'text-right' : 'text-left'}`}
            >
              {about.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className={`text-base sm:text-lg text-gray-600 leading-[1.75] mb-4 sm:mb-6 ${isRTL ? 'text-right' : 'text-left'}`}
            >
              {about.mission}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className={`text-base sm:text-lg text-gray-500 leading-[1.75] mb-8 sm:mb-10 md:mb-12 ${isRTL ? 'text-right' : 'text-left'}`}
            >
              {about.vision}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className={`flex flex-wrap gap-6 sm:gap-8 md:gap-12 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}
              data-testid="about-stats-container"
            >
              {about.stats?.map((stat, idx) => (
                <div key={idx} className={`${isRTL ? 'text-right' : 'text-left'}`} data-testid={`about-stat-${idx}`}>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a2a3a] mb-1" data-testid={`stat-value-${idx}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500 font-medium" data-testid={`stat-label-${idx}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className={`lg:col-span-6 ${isRTL ? 'lg:order-1' : 'lg:order-2'}`}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              <div className={`absolute ${isRTL ? 'right-6 left-0' : 'left-6 right-0'} top-6 bottom-0 border border-[#D4A847]/40 rounded-sm`} />
              
              <div className="relative bg-[#0a2a3a] rounded-sm overflow-hidden shadow-2xl">
                <img 
                  src={aboutImage} 
                  alt={about.imageCaption}
                  className="w-full h-[320px] sm:h-[400px] md:h-[480px] lg:h-[560px] object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a] via-transparent to-transparent opacity-60" />
                
                <div className={`absolute bottom-0 left-0 right-0 p-8 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-[2px] bg-[#D4A847]" />
                  </div>
                  <p className="text-white/80 text-sm" data-testid="about-image-caption">
                    {about.imageCaption}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="mt-16 sm:mt-20 md:mt-28 lg:mt-32"
        >
          <div className={`max-w-3xl ${isRTL ? 'mr-0 ml-auto text-right' : 'ml-0 mr-auto text-left'}`}>
            <div className={`flex items-start gap-4 sm:gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-1 bg-[#D4A847] rounded-full flex-shrink-0 self-stretch" />
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl text-[#0a2a3a] font-light leading-relaxed italic mb-3 sm:mb-4" data-testid="about-quote-text">
                  "{about.quote?.text}"
                </p>
                <p className="text-xs sm:text-sm text-gray-500 font-medium tracking-wide" data-testid="about-quote-attribution">
                  — {about.quote?.attribution}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
