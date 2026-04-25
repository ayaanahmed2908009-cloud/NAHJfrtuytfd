import { motion } from "framer-motion";
import { Users, Star, Globe, Award, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const GOOGLE_FORM_URL = "https://forms.gle/PLACEHOLDER";

const benefits = {
  ar: [
    {
      icon: Users,
      title: "شبكة علاقات حصرية",
      description: "تواصل مع شباب طموح ومحترفين من مختلف القطاعات",
    },
    {
      icon: Star,
      title: "وصول مبكر للبرامج",
      description: "كن من أوائل المستفيدين من برامج نهجك ورسالة وبادر",
    },
    {
      icon: Globe,
      title: "تمثيل محلي وعالمي",
      description: "مثّل نهج في الفعاليات الإقليمية والدولية",
    },
    {
      icon: Award,
      title: "شهادات وتكريم",
      description: "احصل على شهادات عضوية وتكريم من الجمعية والشركاء",
    },
  ],
  en: [
    {
      icon: Users,
      title: "Exclusive Network",
      description: "Connect with ambitious youth and professionals across all sectors",
    },
    {
      icon: Star,
      title: "Early Program Access",
      description: "Be among the first to benefit from Nahjak, Resala, and Badir programs",
    },
    {
      icon: Globe,
      title: "Local & Global Representation",
      description: "Represent Nahj at regional and international events",
    },
    {
      icon: Award,
      title: "Certifications & Recognition",
      description: "Receive membership certificates and recognition from Nahj and partners",
    },
  ],
};

export function BecomeMemberSection() {
  const { isRTL, language } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const list = benefits[language === "ar" ? "ar" : "en"];

  return (
    <section
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ background: "#0a2a3a" }}
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #D4A847 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Gold glow top-right */}
      <div
        className={`absolute top-0 ${isRTL ? "left-0" : "right-0"} w-[40vw] h-[40vw] rounded-full pointer-events-none`}
        style={{
          background: "radial-gradient(circle, rgba(212,168,71,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className={`flex flex-col lg:flex-row gap-16 items-center ${isRTL ? "lg:flex-row-reverse" : ""}`}>

          {/* ── LEFT: Copy ── */}
          <div className={`flex-1 ${isRTL ? "text-right" : "text-left"}`}>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#D4A847] mb-5"
            >
              {language === "ar" ? "الانتساب" : "Membership"}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
            >
              {language === "ar" ? (
                <>
                  كن جزءًا من{" "}
                  <span style={{ color: "#D4A847" }}>نهج</span>
                </>
              ) : (
                <>
                  Become Part of{" "}
                  <span style={{ color: "#D4A847" }}>Nahj</span>
                </>
              )}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="text-white/55 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg"
            >
              {language === "ar"
                ? "العضوية في نهج ليست مجرد لقب — إنها فرصة لتكون جزءًا من حركة تمكين حقيقية تصنع فارقًا في حياة الشباب."
                : "Membership in Nahj is more than a title — it's an opportunity to be part of a real empowerment movement that makes a difference in the lives of youth."}
            </motion.p>

            <motion.a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${isRTL ? "flex-row-reverse" : ""}`}
              style={{
                background: "#D4A847",
                color: "#0a2a3a",
                boxShadow: "0 0 40px rgba(212,168,71,0.35)",
              }}
              data-testid="become-member-cta"
            >
              {language === "ar" ? "سجّل كعضو الآن" : "Register as a Member"}
              <ArrowIcon className="w-5 h-5" />
            </motion.a>
          </div>

          {/* ── RIGHT: Benefits cards ── */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {list.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.5, delay: idx * 0.09 }}
                  className={`rounded-2xl p-6 ${isRTL ? "text-right" : "text-left"}`}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(212,168,71,0.18)",
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "rgba(212,168,71,0.12)", border: "1px solid rgba(212,168,71,0.3)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "#D4A847" }} />
                  </div>
                  <h3 className="text-white font-bold text-base mb-1.5">{benefit.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
