import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

import aboutImage from "@assets/PHOTO-2024-07-14-22-26-30_1768311274256.jpg";
import sectionBg from "@assets/IMG_1007_1768311260426.jpg";
import miskLogo from "@assets/download_1768744913793.png";

const springConfig = { type: "spring" as const, stiffness: 70, damping: 18, mass: 1 };
const fastSpring = { type: "spring" as const, stiffness: 100, damping: 20, mass: 0.8 };

export function AboutSection() {
  const { content, isRTL } = useLanguage();
  const { about } = content;
  const shouldReduceMotion = useReducedMotion();

  const transition = shouldReduceMotion ? { duration: 0.01 } : springConfig;
  const fastTransition = shouldReduceMotion ? { duration: 0.01 } : fastSpring;

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-36 overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
      data-testid="about-section"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-white/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={transition}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <Card className="overflow-hidden border-gray-200 shadow-xl bg-white" data-testid="about-image-card">
                <div className="aspect-[4/3] relative">
                  <img
                    src={aboutImage}
                    alt={about.imageCaption}
                    className="w-full h-full object-cover"
                    data-testid="about-image"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-100">
                  <p className="text-sm sm:text-base text-gray-600" data-testid="about-image-caption">
                    {about.imageCaption}
                  </p>
                </div>
              </Card>

              <div className={`absolute -bottom-6 ${isRTL ? "-left-4 sm:-left-6" : "-right-4 sm:-right-6"} w-24 h-24 sm:w-32 sm:h-32 bg-[#5BA4D9]/10 rounded-2xl -z-10`} />
            </div>

            {about.quote && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...(shouldReduceMotion ? { duration: 0.01 } : fastSpring), delay: shouldReduceMotion ? 0 : 0.15 }}
                className="mt-10 sm:mt-12"
              >
                <Card className="p-6 sm:p-8 bg-[#0a2a3a]/5 border-[#0a2a3a]/10" data-testid="about-quote-card">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#5BA4D9]/20 flex items-center justify-center shrink-0">
                      <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#5BA4D9]" />
                    </div>
                    <div>
                      <p className="text-base sm:text-lg text-[#0a2a3a] leading-[2.0] mb-3" data-testid="about-quote-text">
                        "{about.quote.text}"
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-0.5 bg-[#D4A847]" />
                        <span className="text-sm text-[#0a2a3a]/70 font-medium" data-testid="about-quote-attribution">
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
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={transition}
            className="order-1 lg:order-2"
          >
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-[#0a2a3a] leading-[1.4] mb-8"
              data-testid="about-title"
            >
              {about.title}
            </h2>

            <div className="w-20 h-1 bg-[#D4A847] rounded-full mb-8" data-testid="about-divider" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...(shouldReduceMotion ? { duration: 0.01 } : fastSpring), delay: shouldReduceMotion ? 0 : 0.1 }}
              className={`inline-flex items-center gap-3 px-4 py-2 bg-white rounded-full shadow-md border border-gray-100 mb-6 ${isRTL ? "flex-row-reverse" : ""}`}
            >
              <img src={miskLogo} alt="Misk Foundation" className="h-8 w-auto" loading="lazy" decoding="async" />
              <span className="text-[#0a2a3a] text-sm font-medium">
                {isRTL ? "مطلقة من مؤسسة مسك" : "Launched by Misk Foundation"}
              </span>
            </motion.div>

            <p
              className="text-lg sm:text-xl text-[#0a2a3a] leading-[2.1] mb-6"
              style={{ maxWidth: "580px" }}
              data-testid="about-mission"
            >
              {about.mission}
            </p>

            <p
              className="text-lg sm:text-xl text-[#0a2a3a]/60 leading-[2.1]"
              style={{ maxWidth: "580px" }}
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
