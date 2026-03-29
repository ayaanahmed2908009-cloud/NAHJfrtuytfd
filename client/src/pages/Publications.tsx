import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import { ExternalLink } from "lucide-react";

const publications = [
  {
    id: 1,
    titleAr: "استكشاف مسارات الشباب المهنية في المملكة",
    titleEn: "Exploring Career Paths for Youth in Saudi Arabia",
    descriptionAr: "دراسة شاملة عن احتياجات الشباب السعودي في مجال توجيه المسارات المهنية",
    descriptionEn: "A comprehensive study on the needs of Saudi youth in career guidance and exploration",
    date: "2024",
    link: "https://example.com/publication1",
  },
  {
    id: 2,
    titleAr: "تقرير الأثر السنوي 2024",
    titleEn: "2024 Annual Impact Report",
    descriptionAr: "تقرير مفصل عن الإنجازات والأثر الذي حققته نهج خلال العام الماضي",
    descriptionEn: "Detailed report on achievements and impact Nahj made during the past year",
    date: "2024",
    link: "https://example.com/publication2",
  },
  {
    id: 3,
    titleAr: "منهجية برامج نهج التعليمية",
    titleEn: "Nahj Educational Programs Methodology",
    descriptionAr: "شرح مفصل للمنهجية والمحتوى التعليمي المستخدم في برامج نهج",
    descriptionEn: "Detailed explanation of the methodology and educational content used in Nahj programs",
    date: "2023",
    link: "https://example.com/publication3",
  },
];

export default function Publications() {
  const { content, isRTL, language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMounted(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-white" dir={isRTL ? "rtl" : "ltr"} data-testid="publications-page">
      <Header />

      <main>
        {/* Hero */}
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
              backgroundImage: "repeating-linear-gradient(0deg, #D4A847, #D4A847 1px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, #D4A847, #D4A847 1px, transparent 1px, transparent 80px)",
            }}
          />

          <div className="relative max-w-5xl mx-auto px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold text-[#D4A847] mb-6 uppercase tracking-widest"
              data-testid="publications-kicker"
            >
              {language === "ar" ? "مشاركة المعرفة" : "Knowledge Sharing"}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold text-black mb-6 leading-tight"
              data-testid="publications-title"
            >
              {language === "ar" ? "منشورات نهج" : "Nahj Publications"}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl text-black/60 max-w-3xl mx-auto"
              data-testid="publications-subtitle"
            >
              {language === "ar"
                ? "استكشف أبحاثنا والتقارير والمنشورات التي تساهم في فهم أعمق لمسيرة تطور الشباب والمسارات المهنية"
                : "Explore our research, reports, and publications that contribute to a deeper understanding of youth development and career paths"}
            </motion.p>
          </div>
        </section>

        {/* Publications Grid */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={mounted ? "visible" : "hidden"}
              className="grid gap-8"
            >
              {publications.map((pub) => (
                <motion.article
                  key={pub.id}
                  variants={itemVariants}
                  className="group p-8 border border-black/10 rounded-lg hover:border-[#D4A847] transition-all duration-300 hover:shadow-lg"
                  data-testid={`publication-card-${pub.id}`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <h2
                        className="text-2xl md:text-3xl font-bold text-black mb-3 group-hover:text-[#D4A847] transition-colors"
                        data-testid={`publication-title-${pub.id}`}
                      >
                        {language === "ar" ? pub.titleAr : pub.titleEn}
                      </h2>

                      <p className="text-black/60 text-lg mb-4" data-testid={`publication-desc-${pub.id}`}>
                        {language === "ar" ? pub.descriptionAr : pub.descriptionEn}
                      </p>

                      <p className="text-sm text-black/40 mb-6" data-testid={`publication-date-${pub.id}`}>
                        {pub.date}
                      </p>

                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4A847] text-white font-semibold rounded-lg hover:bg-[#c1941e] transition-colors duration-300"
                        data-testid={`publication-link-${pub.id}`}
                      >
                        {language === "ar" ? "اقرأ المنشور" : "Read Publication"}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
