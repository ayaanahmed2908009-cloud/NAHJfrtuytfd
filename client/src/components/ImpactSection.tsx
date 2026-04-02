import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Clock, Users, Heart, Mic, Award, Briefcase, Compass, Star, BookOpen } from "lucide-react";

import sectionBg from "@assets/Screenshot_1447-10-11_at_3.44.57_pm_1774874770473.png";

const programs = [
  {
    id: "badir",
    nameAr: "بادر",
    nameEn: "Badir",
    taglineAr: "التطوع المجتمعي",
    taglineEn: "Community Volunteering",
    color: "#2BB9D6",
    metrics: [
      { value: "15,000+", labelEn: "Hours of Volunteering", labelAr: "ساعة تطوع", Icon: Clock },
      { value: "800+",    labelEn: "Volunteers",            labelAr: "متطوع",      Icon: Users },
      { value: "5,000+",  labelEn: "Beneficiaries",        labelAr: "مستفيد",     Icon: Heart },
    ],
  },
  {
    id: "resaleh",
    nameAr: "رسالة",
    nameEn: "Resaleh",
    taglineAr: "الإلهام المهني",
    taglineEn: "Professional Inspiration",
    color: "#D4A847",
    metrics: [
      { value: "400+",   labelEn: "Attendees",        labelAr: "حاضر",         Icon: Users },
      { value: "20+",    labelEn: "Speakers",         labelAr: "متحدث",        Icon: Mic },
      { value: "1,500+", labelEn: "Hours of Panels",  labelAr: "ساعة نقاش",   Icon: BookOpen },
    ],
  },
  {
    id: "nommakin",
    nameAr: "نُمكّن",
    nameEn: "Nommakin",
    taglineAr: "التمكين المهني",
    taglineEn: "Career Empowerment",
    color: "#7C9E6B",
    metrics: [
      { value: "200+",    labelEn: "Internships",          labelAr: "تدريب",         Icon: Briefcase },
      { value: "250+",    labelEn: "Certifications Given",  labelAr: "شهادة ممنوحة", Icon: Award },
      { value: "10,000+", labelEn: "Hours of Exploration", labelAr: "ساعة استكشاف", Icon: Compass },
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 70, damping: 18, delay: i * 0.15 },
  }),
};

const metricVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 90, damping: 18, delay: 0.1 + i * 0.08 },
  }),
};

export function ImpactSection() {
  const { content, language, isRTL } = useLanguage();
  const { impact } = content;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="impact"
      className="relative py-20 sm:py-28 lg:py-36 overflow-hidden"
      data-testid="impact-section"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-[#0a2a3a]/92" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={`mb-14 sm:mb-18 lg:mb-20 ${isRTL ? "text-right" : "text-left"}`}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={shouldReduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 90, damping: 18 }}
            className="inline-block px-4 py-2 rounded-full bg-[#D4A847]/15 text-[#D4A847] text-sm font-semibold mb-5 border border-[#D4A847]/25"
          >
            {impact.title}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={shouldReduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 75, damping: 18, delay: 0.08 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            {impact.subtitle}
          </motion.h2>

          <div className="w-16 h-1 bg-[#D4A847] rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program, cardIdx) => (
            <motion.div
              key={program.id}
              custom={cardIdx}
              variants={shouldReduceMotion ? undefined : cardVariants}
              initial={shouldReduceMotion ? undefined : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{ once: true, margin: "-60px" }}
              data-testid={`impact-program-${program.id}`}
              className="group relative rounded-2xl overflow-hidden border border-white/8 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-500 hover:border-white/15"
            >
              <div
                className="absolute inset-x-0 top-0 h-1 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${program.color}, ${program.color}88)` }}
              />

              <div className={`p-7 sm:p-8 ${isRTL ? "text-right" : "text-left"}`}>
                <div className={`flex items-center gap-3 mb-8 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${program.color}22`, border: `1px solid ${program.color}44` }}
                  >
                    <Star className="w-5 h-5" style={{ color: program.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                      {language === "ar" ? program.nameAr : program.nameEn}
                    </h3>
                    <p className="text-xs font-medium mt-0.5" style={{ color: `${program.color}cc` }}>
                      {language === "ar" ? program.taglineAr : program.taglineEn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-5">
                  {program.metrics.map((metric, metricIdx) => {
                    const Icon = metric.Icon;
                    return (
                      <motion.div
                        key={metricIdx}
                        custom={metricIdx}
                        variants={shouldReduceMotion ? undefined : metricVariants}
                        initial={shouldReduceMotion ? undefined : "hidden"}
                        whileInView={shouldReduceMotion ? undefined : "visible"}
                        viewport={{ once: true, margin: "-40px" }}
                        data-testid={`impact-metric-${program.id}-${metricIdx}`}
                        className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}
                      >
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${program.color}18` }}
                        >
                          <Icon className="w-4 h-4" style={{ color: program.color }} />
                        </div>
                        <div className={isRTL ? "text-right" : "text-left"}>
                          <div className="text-2xl sm:text-3xl font-bold text-white leading-none mb-0.5">
                            {metric.value}
                          </div>
                          <div className="text-xs sm:text-sm text-white/50 font-medium">
                            {language === "ar" ? metric.labelAr : metric.labelEn}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div
                  className="mt-8 h-px w-full opacity-20 rounded-full"
                  style={{ background: `linear-gradient(90deg, transparent, ${program.color}, transparent)` }}
                />

                <div className="mt-5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {[0, 1, 2].map((dot) => (
                    <div
                      key={dot}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: program.color,
                        opacity: dot === 0 ? 1 : dot === 1 ? 0.6 : 0.3,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
