import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Clock, Users, Heart, Mic, Award, Briefcase, Compass, BookOpen, HandHeart } from "lucide-react";

import sectionBg from "@assets/Screenshot_1447-10-11_at_3.44.57_pm_1774874770473.png";

const programs = [
  {
    id: "badir",
    nameAr: "بادر",
    nameEn: "Badir",
    taglineAr: "التطوع المجتمعي",
    taglineEn: "Community Volunteering",
    color: "#2BB9D6",
    HeaderIcon: HandHeart,
    metrics: [
      { value: "15,000+", labelEn: "Hours of Volunteering",  labelAr: "ساعة تطوع",   Icon: Clock    },
      { value: "800+",    labelEn: "Volunteers",             labelAr: "متطوع",        Icon: Users    },
      { value: "5,000+",  labelEn: "Beneficiaries",         labelAr: "مستفيد",       Icon: Heart    },
    ],
  },
  {
    id: "resaleh",
    nameAr: "رسالة",
    nameEn: "Resaleh",
    taglineAr: "الإلهام المهني",
    taglineEn: "Professional Inspiration",
    color: "#D4A847",
    HeaderIcon: Mic,
    metrics: [
      { value: "400+",   labelEn: "Attendees",       labelAr: "حاضر",       Icon: Users    },
      { value: "20+",    labelEn: "Speakers",        labelAr: "متحدث",      Icon: Mic      },
      { value: "1,500+", labelEn: "Hours of Panels", labelAr: "ساعة نقاش", Icon: BookOpen },
    ],
  },
  {
    id: "nommakin",
    nameAr: "نُمكّن",
    nameEn: "Nommakin",
    taglineAr: "التمكين المهني",
    taglineEn: "Career Empowerment",
    color: "#6BBF8E",
    HeaderIcon: Briefcase,
    metrics: [
      { value: "200+",    labelEn: "Internships",          labelAr: "تدريب",         Icon: Briefcase },
      { value: "250+",    labelEn: "Certifications Given", labelAr: "شهادة ممنوحة", Icon: Award     },
      { value: "10,000+", labelEn: "Hours of Exploration", labelAr: "ساعة استكشاف", Icon: Compass   },
    ],
  },
];

export function ImpactSection() {
  const { content, language, isRTL } = useLanguage();
  const { impact } = content;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="impact"
      className="relative py-24 sm:py-32 overflow-hidden"
      data-testid="impact-section"
    >
      {/* Background — very darkened so it's barely felt */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.07]"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-[#060e14]" style={{ mixBlendMode: "multiply" }} />
      <div className="absolute inset-0 bg-[#060e14]/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className={`mb-16 ${isRTL ? "text-right" : "text-left"}`}>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={shouldReduceMotion ? { duration: 0.01 } : { duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-[#D4A847]/12 text-[#D4A847] text-xs font-semibold tracking-widest uppercase mb-5 border border-[#D4A847]/20"
          >
            {impact.title}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={shouldReduceMotion ? { duration: 0.01 } : { duration: 0.55, delay: 0.07 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
          >
            {impact.subtitle}
          </motion.h2>
          <div className="w-12 h-[3px] bg-[#D4A847] rounded-full mt-4" />
        </div>

        {/* Program cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]">
          {programs.map((program, cardIdx) => {
            const HIcon = program.HeaderIcon;
            return (
              <motion.div
                key={program.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 32 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={shouldReduceMotion ? { duration: 0.01 } : { duration: 0.55, delay: cardIdx * 0.12 }}
                data-testid={`impact-program-${program.id}`}
                className="bg-[#0a1a24] p-8 sm:p-10"
              >
                {/* Program label */}
                <div className={`flex items-center gap-3 mb-10 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <HIcon
                    className="w-6 h-6 shrink-0"
                    style={{ color: program.color }}
                    strokeWidth={2.5}
                  />
                  <div className={isRTL ? "text-right" : "text-left"}>
                    <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/35 leading-none mb-1">
                      {language === "ar" ? program.taglineAr : program.taglineEn}
                    </p>
                    <h3
                      className="text-xl font-bold leading-none"
                      style={{ color: program.color }}
                    >
                      {language === "ar" ? program.nameAr : program.nameEn}
                    </h3>
                  </div>
                </div>

                {/* Metrics */}
                <div className="flex flex-col gap-0 divide-y divide-white/[0.06]">
                  {program.metrics.map((metric, metricIdx) => {
                    const Icon = metric.Icon;
                    return (
                      <motion.div
                        key={metricIdx}
                        initial={shouldReduceMotion ? undefined : { opacity: 0 }}
                        whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
                        viewport={{ once: true }}
                        transition={shouldReduceMotion ? { duration: 0.01 } : { duration: 0.4, delay: 0.2 + cardIdx * 0.12 + metricIdx * 0.08 }}
                        data-testid={`impact-metric-${program.id}-${metricIdx}`}
                        className={`py-6 flex items-center gap-5 ${isRTL ? "flex-row-reverse" : ""}`}
                      >
                        {/* Icon — bold, no container */}
                        <Icon
                          className="w-6 h-6 shrink-0 opacity-80"
                          style={{ color: program.color }}
                          strokeWidth={2.5}
                        />

                        {/* Text */}
                        <div className={isRTL ? "text-right" : "text-left"}>
                          <div className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-none">
                            {metric.value}
                          </div>
                          <div className="text-sm text-white/45 font-medium mt-1.5 leading-tight">
                            {language === "ar" ? metric.labelAr : metric.labelEn}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
