import { motion, useReducedMotion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ExternalLink, ArrowLeft, ArrowRight, Newspaper } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import type { Publication } from "@shared/schema";

export function PublicationsPreview() {
  const { language, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const { data: publications = [], isLoading } = useQuery<Publication[]>({
    queryKey: ["/api/publications"],
  });

  const preview = publications.slice(0, 3);

  if (!isLoading && publications.length === 0) return null;

  return (
    <section className="py-20 sm:py-24 bg-white" id="publications-preview">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className={`flex items-end justify-between mb-12 ${isRTL ? "flex-row-reverse" : ""}`}>
          <div className={isRTL ? "text-right" : "text-left"}>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a2a3a]/6 text-[#0a2a3a]/60 text-xs font-semibold tracking-widest uppercase mb-4 border border-[#0a2a3a]/10"
            >
              <Newspaper className="w-3.5 h-3.5" />
              {language === "ar" ? "في الأخبار" : "In the News"}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="text-3xl sm:text-4xl font-bold text-[#0a2a3a]"
            >
              {language === "ar" ? "تغطيات وإنجازات" : "Coverage & Recognition"}
            </motion.h2>
            <div className="w-10 h-[3px] bg-[#D4A847] rounded-full mt-3" />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Link
              href="/publications"
              className={`hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#0a2a3a]/60 hover:text-[#0a2a3a] transition-colors duration-200 group ${isRTL ? "flex-row-reverse" : ""}`}
              data-testid="publications-preview-view-all"
            >
              {language === "ar" ? "عرض الكل" : "View all"}
              <ArrowIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>

        {/* Cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-52 rounded-2xl bg-[#0a2a3a]/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {preview.map((pub, idx) => (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative flex flex-col rounded-2xl border border-[#0a2a3a]/8 bg-[#0a2a3a]/[0.03] hover:bg-[#0a2a3a]/[0.06] hover:border-[#D4A847]/30 transition-all duration-300 overflow-hidden"
                data-testid={`pub-preview-${pub.id}`}
              >
                {/* Gold top accent */}
                <div className="h-[3px] bg-gradient-to-r from-[#D4A847] to-[#D4A847]/30 w-0 group-hover:w-full transition-all duration-500" />

                <div className={`flex flex-col flex-1 p-6 ${isRTL ? "text-right" : "text-left"}`}>
                  {/* Year badge */}
                  <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#D4A847] mb-3">
                    {pub.date}
                  </span>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#0a2a3a] leading-snug mb-2 line-clamp-2">
                    {language === "ar" ? pub.titleAr : pub.titleEn}
                  </h3>

                  {/* Description */}
                  {(language === "ar" ? pub.descriptionAr : pub.descriptionEn) && (
                    <p className="text-sm text-[#0a2a3a]/55 leading-relaxed line-clamp-3 flex-1 mb-5">
                      {language === "ar" ? pub.descriptionAr : pub.descriptionEn}
                    </p>
                  )}

                  {/* Link */}
                  <div className="mt-auto">
                    {pub.link && pub.link !== "#" ? (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a2a3a]/50 group-hover:text-[#D4A847] transition-colors duration-200 ${isRTL ? "flex-row-reverse" : ""}`}
                        data-testid={`pub-preview-link-${pub.id}`}
                      >
                        {language === "ar" ? "اقرأ المنشور" : "Read article"}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-sm text-[#0a2a3a]/30 font-medium">
                        {language === "ar" ? "قريبًا" : "Coming soon"}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Mobile "view all" */}
        <div className={`mt-8 flex sm:hidden ${isRTL ? "justify-start" : "justify-end"}`}>
          <Link
            href="/publications"
            className={`inline-flex items-center gap-2 text-sm font-semibold text-[#0a2a3a]/60 hover:text-[#0a2a3a] transition-colors duration-200 group ${isRTL ? "flex-row-reverse" : ""}`}
          >
            {language === "ar" ? "عرض الكل" : "View all publications"}
            <ArrowIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
}
