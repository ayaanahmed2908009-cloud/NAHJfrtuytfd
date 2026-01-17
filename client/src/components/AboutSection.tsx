import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

import aboutImage from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";
import sectionBg from "@assets/IMG_1007_1768311260426.jpg";

export function AboutSection() {
  const { content, isRTL } = useLanguage();
  const { about } = content;

  return (
    <section 
      id="about" 
      className="relative py-20 sm:py-28 lg:py-36 overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: "'Noto Sans Arabic', sans-serif" }}
      data-testid="about-section"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-[#0a2a3a]/75" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <Card className="overflow-hidden border-white/20 shadow-lg bg-white/10 backdrop-blur-sm" data-testid="about-image-card">
                <div className="aspect-[4/3] relative">
                  <img 
                    src={aboutImage} 
                    alt={about.imageCaption}
                    className="w-full h-full object-cover"
                    data-testid="about-image"
                  />
                </div>
                <div className="p-4 sm:p-5 bg-white/10 backdrop-blur-sm border-t border-white/10">
                  <p className="text-sm sm:text-base text-white/80" data-testid="about-image-caption">
                    {about.imageCaption}
                  </p>
                </div>
              </Card>
              
              <div className={`absolute -bottom-6 ${isRTL ? '-left-4 sm:-left-6' : '-right-4 sm:-right-6'} w-24 h-24 sm:w-32 sm:h-32 bg-[#5BA4D9]/20 rounded-2xl -z-10`} />
            </div>

            {about.quote && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-10 sm:mt-12"
              >
                <Card className="p-6 sm:p-8 bg-white/10 backdrop-blur-sm border-white/20" data-testid="about-quote-card">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#5BA4D9]/30 flex items-center justify-center shrink-0">
                      <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#5BA4D9]" />
                    </div>
                    <div>
                      <p className="text-base sm:text-lg text-white leading-[2.0] mb-3" data-testid="about-quote-text">
                        "{about.quote.text}"
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-0.5 bg-[#D4A847]" />
                        <span className="text-sm text-white/70 font-medium" data-testid="about-quote-attribution">
                          {about.quote.attribution}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isRTL ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-1 lg:order-2"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-2 rounded-full bg-[#5BA4D9]/20 text-[#5BA4D9] text-sm font-semibold mb-6 border border-[#5BA4D9]/30"
              data-testid="about-kicker"
            >
              {about.kicker}
            </motion.span>

            <h2 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white leading-[1.4] mb-8"
              data-testid="about-title"
            >
              {about.title}
            </h2>

            <div className="w-20 h-1 bg-[#D4A847] rounded-full mb-8" data-testid="about-divider" />

            <p 
              className="text-lg sm:text-xl text-white leading-[2.1] mb-6"
              style={{ maxWidth: '580px' }}
              data-testid="about-mission"
            >
              {about.mission}
            </p>

            <p 
              className="text-lg sm:text-xl text-white/70 leading-[2.1]"
              style={{ maxWidth: '580px' }}
              data-testid="about-vision"
            >
              {about.vision}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
