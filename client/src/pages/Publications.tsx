import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import { ExternalLink, ImageOff } from "lucide-react";
import type { Publication } from "@shared/schema";

const SPRING = { type: "spring" as const, stiffness: 85, damping: 18, mass: 0.9 };

export default function Publications() {
  const { isRTL, language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const { data: publications = [], isLoading } = useQuery<Publication[]>({
    queryKey: ["/api/publications"],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: SPRING,
    },
  };

  const heroSpring = { ...SPRING, stiffness: 90 };

  return (
    <div className="min-h-screen bg-white" dir={isRTL ? "rtl" : "ltr"} data-testid="publications-page">
      <Header />

      <main>
        <section className="relative pt-48 pb-24 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,168,71,0.06) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, #D4A847, #D4A847 1px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, #D4A847, #D4A847 1px, transparent 1px, transparent 80px)",
            }}
          />

          <div className="relative max-w-5xl mx-auto px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : { ...heroSpring, delay: 0 }}
              className="text-sm font-semibold text-[#D4A847] mb-6 uppercase tracking-widest"
              data-testid="publications-kicker"
            >
              {language === "ar" ? "مشاركة المعرفة" : "Knowledge Sharing"}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : { ...heroSpring, delay: 0.08 }}
              className="text-5xl md:text-6xl font-bold text-black mb-6 leading-tight"
              data-testid="publications-title"
            >
              {language === "ar" ? "منشورات نهج" : "Nahj Publications"}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : { ...heroSpring, delay: 0.16 }}
              className="text-xl text-black/60 max-w-3xl mx-auto"
              data-testid="publications-subtitle"
            >
              {language === "ar"
                ? "استكشف أبحاثنا والتقارير والمنشورات التي تساهم في فهم أعمق لمسيرة تطور الشباب والمسارات المهنية"
                : "Explore our research, reports, and publications that contribute to a deeper understanding of youth development and career paths"}
            </motion.p>
          </div>
        </section>

        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            {isLoading ? (
              <div className="grid gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-8 border border-black/10 rounded-lg animate-pulse">
                    <div className="h-7 bg-gray-200 rounded w-2/3 mb-3" />
                    <div className="h-4 bg-gray-100 rounded w-full mb-2" />
                    <div className="h-4 bg-gray-100 rounded w-3/4 mb-4" />
                    <div className="h-10 bg-gray-200 rounded w-36" />
                  </div>
                ))}
              </div>
            ) : publications.length === 0 ? (
              <div className="text-center py-24 text-black/40">
                <ExternalLink className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p className="text-lg">
                  {language === "ar" ? "لا توجد منشورات حتى الآن" : "No publications yet. Check back soon."}
                </p>
              </div>
            ) : (
              <motion.div
                variants={shouldReduceMotion ? undefined : containerVariants}
                initial={shouldReduceMotion ? undefined : "hidden"}
                animate={shouldReduceMotion ? undefined : "visible"}
                className="grid gap-8"
              >
                {publications.map((pub) => (
                  <motion.article
                    key={pub.id}
                    variants={shouldReduceMotion ? undefined : itemVariants}
                    whileHover={
                      !shouldReduceMotion
                        ? {
                            y: -4,
                            boxShadow: "0 16px 40px -12px rgba(0,0,0,0.12)",
                            transition: { type: "spring", stiffness: 280, damping: 22 },
                          }
                        : undefined
                    }
                    className="group overflow-hidden border border-black/10 rounded-2xl hover:border-[#D4A847]/60 transition-all duration-300"
                    data-testid={`publication-card-${pub.id}`}
                  >
                    <div className={`flex flex-col sm:flex-row ${isRTL ? "sm:flex-row-reverse" : ""}`}>
                      {/* Photo */}
                      <div className="sm:w-56 lg:w-72 shrink-0">
                        {pub.imageUrl ? (
                          <div className="h-52 sm:h-full min-h-[200px] overflow-hidden">
                            <img
                              src={pub.imageUrl}
                              alt={language === "ar" ? pub.titleAr : pub.titleEn}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                        ) : (
                          <div className="h-52 sm:h-full min-h-[200px] bg-gradient-to-br from-[#0a2a3a]/5 to-[#D4A847]/5 flex items-center justify-center">
                            <ImageOff className="w-10 h-10 text-[#0a2a3a]/15" />
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className={`flex-1 p-7 sm:p-8 flex flex-col justify-between ${isRTL ? "text-right" : "text-left"}`}>
                        <div>
                          <p className="text-xs font-bold tracking-widest uppercase text-[#D4A847] mb-3" data-testid={`publication-date-${pub.id}`}>
                            {pub.date}
                          </p>
                          <h2
                            className="text-2xl md:text-3xl font-bold text-black mb-3 group-hover:text-[#D4A847] transition-colors leading-snug"
                            data-testid={`publication-title-${pub.id}`}
                          >
                            {language === "ar" ? pub.titleAr : pub.titleEn}
                          </h2>

                          {(language === "ar" ? pub.descriptionAr : pub.descriptionEn) && (
                            <p className="text-black/60 text-base mb-6" data-testid={`publication-desc-${pub.id}`}>
                              {language === "ar" ? pub.descriptionAr : pub.descriptionEn}
                            </p>
                          )}
                        </div>

                        <div>
                          {pub.link && pub.link !== "#" ? (
                            <a
                              href={pub.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4A847] text-white font-semibold rounded-xl hover:bg-[#c1941e] transition-colors duration-300"
                              data-testid={`publication-link-${pub.id}`}
                            >
                              {language === "ar" ? "اقرأ المنشور" : "Read Publication"}
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          ) : (
                            <span
                              className="inline-flex items-center gap-2 px-6 py-3 bg-black/10 text-black/40 font-semibold rounded-xl cursor-default select-none"
                              data-testid={`publication-link-${pub.id}`}
                            >
                              {language === "ar" ? "قريبًا" : "Coming Soon"}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
