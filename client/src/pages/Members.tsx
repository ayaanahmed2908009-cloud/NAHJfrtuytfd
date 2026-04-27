import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import photoBader from "@assets/PHOTO-2026-03-31-14-52-37_1775069619028.jpg";
import photoTuba from "@assets/PHOTO-2026-03-31-14-53-04_1775069653624.jpg";
import photoMajed from "@assets/PHOTO-2026-03-31-14-54-07_1775069715598.jpg";
import photoTurki from "@assets/PHOTO-2026-03-31-15-03-36_1775069766484.jpg";
import photoRazan from "@assets/PHOTO-2026-03-31-15-06-30_1775069777176.jpg";
import photoAbdulrahman from "@assets/PHOTO-2026-03-31-15-08-11_1775069804404.jpg";
import photoSara from "@assets/62e9bca9-b599-4591-a249-2abd0b2f21bb_1775123586245.jpeg";
import photoLama from "@assets/08338603-0a4d-4e8f-9839-7755a7771cbb_1775123586245.jpeg";
import photoOthman from "@assets/f5346d8f-a517-4db7-8a8c-ceb5a4d57d66_1775123586245.jpeg";
import photoRakan from "@assets/B78A1104_copy_1775407948911.jpg";
import photoAbdullah from "@assets/PHOTO-2026-03-31-15-00-11_1775408019139.jpg";

const boardMembers = [
  { nameAr: "عثمان ناصر عبدالحميد المعمر", nameEn: "Othman Nasser Al-Muammar", roleAr: "رئيس المجلس", roleEn: "Board Chairman", photo: photoOthman as string | undefined },
  { nameAr: "راكان بدر صقر العتيبي", nameEn: "Rakan Badr Al-Otaibi", roleAr: "نائب رئيس مجلس الإدارة", roleEn: "Vice Chairman", photo: photoRakan as string | undefined },
  { nameAr: "لولو طارق عبدالرحمن القرعاوي", nameEn: "Lolo Algarawi", roleAr: "", roleEn: "", photo: undefined as string | undefined },
  { nameAr: "سارة المشاري", nameEn: "Sara Almeshari", roleAr: "", roleEn: "", photo: photoSara as string | undefined },
  { nameAr: "سديم محمد بن حسن الهزاني", nameEn: "Sadeem Alhazzani", roleAr: "", roleEn: "", photo: undefined as string | undefined },
  { nameAr: "لمى نبيل محمد الكادي", nameEn: "Lama Nabil Al-Kadi", roleAr: "", roleEn: "", photo: photoLama as string | undefined },
];

const generalMembers = [
  { nameAr: "ماجد إبراهيم محمد الدبيكل", nameEn: "Majed Ibrahim Al-Dubaikil", roleAr: "", roleEn: "", photo: photoMajed as string | undefined },
  { nameAr: "بدر صقر مسعود العتيبي", nameEn: "Badr Saqr Al-Otaibi", roleAr: "", roleEn: "", photo: photoBader as string | undefined },
  { nameAr: "عبدالله عبدالرحمن صالح حبودل", nameEn: "Abdullah Haboudal", roleAr: "", roleEn: "", photo: photoAbdullah as string | undefined },
  { nameAr: "رزان رفيق علي البنوي", nameEn: "Razan Rafiq Al-Banawi", roleAr: "", roleEn: "", photo: photoRazan as string | undefined },
  { nameAr: "نوف عبدالرحمن ناصر الربيعه", nameEn: "Nouf Abdulrahman Al-Rubaie", roleAr: "", roleEn: "", photo: undefined as string | undefined },
  { nameAr: "عبدالرحمن علي بن صالح الغامدي", nameEn: "Abdulrahman Ali Al-Ghamdi", roleAr: "", roleEn: "", photo: photoAbdulrahman as string | undefined },
  { nameAr: "تركي عبدالرحمن احمد السجان", nameEn: "Turki Abdulrahman Al-Sajjan", roleAr: "", roleEn: "", photo: photoTurki as string | undefined },
  { nameAr: "طوبا أوزلم تونجاي خليل تركلي", nameEn: "Tuba Özlem Tuncay Khalil Turkeli", roleAr: "", roleEn: "", photo: photoTuba as string | undefined },
];

function toArabicNumeral(n: number): string {
  return n.toString().replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.02 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 as const } },
};

const rowVariants = {
  hidden: { opacity: 0, x: 24, scale: 0.98 },
  visible: {
    opacity: 1, x: 0, scale: 1,
    transition: { type: "spring" as const, stiffness: 90, damping: 18, mass: 0.8 },
  },
  exit: { opacity: 0, x: -12, transition: { duration: 0.18 } },
};

export default function Members() {
  const { language, isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState<"board" | "general">("board");
  const [direction, setDirection] = useState(1);
  const members = activeTab === "board" ? boardMembers : generalMembers;
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleTabChange = (tab: "board" | "general") => {
    setDirection(tab === "general" ? 1 : -1);
    setActiveTab(tab);
  };

  const springEntry = { type: "spring" as const, stiffness: 90, damping: 18, mass: 0.8 };

  const t = {
    kicker: language === "ar" ? "— نهج —" : "— Nahj —",
    title: language === "ar" ? "أعضاء الجمعية" : "Association Members",
    subtitle: language === "ar"
      ? "القائمون على تحقيق رسالة نهج وصون قيمها"
      : "Those who uphold Nahj's mission and values",
    board: language === "ar" ? "مجلس الإدارة" : "Board of Directors",
    general: language === "ar" ? "الجمعية العمومية" : "General Assembly",
    memberCount: (n: number) =>
      language === "ar"
        ? `${toArabicNumeral(n)} عضو`
        : `${n} member${n !== 1 ? "s" : ""}`,
  };

  return (
    <div className="min-h-screen bg-white" dir={isRTL ? "rtl" : "ltr"} data-testid="members-page">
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
              transition={shouldReduceMotion ? { duration: 0.01 } : { ...springEntry, delay: 0 }}
              className="text-[#D4A847] text-sm tracking-[0.3em] uppercase font-medium mb-6"
            >
              {t.kicker}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : { ...springEntry, delay: 0.08 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#0a2a3a] mb-6 leading-[1.2]"
              data-testid="members-title"
            >
              {t.title}
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { type: "spring", stiffness: 100, damping: 20, delay: 0.2 }
              }
              className="w-24 h-px bg-[#D4A847] mx-auto mb-8 origin-center"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : { ...springEntry, delay: 0.28 }}
              className="text-[#0a2a3a]/40 text-lg"
              data-testid="members-subtitle"
            >
              {t.subtitle}
            </motion.p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0.01 } : { ...springEntry, delay: 0.35 }}
            className="flex gap-0 border-b border-[#0a2a3a]/10"
          >
            <button
              onClick={() => handleTabChange("board")}
              data-testid="tab-board"
              className={`relative pb-4 px-2 ${isRTL ? 'ml-10' : 'mr-10'} text-base font-semibold transition-colors duration-300 ${
                activeTab === "board" ? "text-[#D4A847]" : "text-[#0a2a3a]/30 hover:text-[#0a2a3a]/60"
              }`}
            >
              {t.board}
              {activeTab === "board" && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4A847]"
                  transition={shouldReduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => handleTabChange("general")}
              data-testid="tab-general"
              className={`relative pb-4 px-2 text-base font-semibold transition-colors duration-300 ${
                activeTab === "general" ? "text-[#D4A847]" : "text-[#0a2a3a]/30 hover:text-[#0a2a3a]/60"
              }`}
            >
              {t.general}
              {activeTab === "general" && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4A847]"
                  transition={shouldReduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          </motion.div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pt-2 pb-32" style={{ overflow: "hidden" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: shouldReduceMotion ? 0 : -direction * 20 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 90, damping: 20 }}
            >
              <motion.div
                variants={shouldReduceMotion ? undefined : containerVariants}
                initial={shouldReduceMotion ? undefined : "hidden"}
                animate={shouldReduceMotion ? undefined : "visible"}
              >
                {members.map((member, index) => (
                  <motion.div
                    key={member.nameAr}
                    variants={shouldReduceMotion ? undefined : rowVariants}
                    data-testid={`member-row-${index}`}
                    className="group flex items-center justify-between py-7 border-b border-[#0a2a3a]/[0.07] hover:border-[#D4A847]/40 transition-all duration-500 cursor-default"
                  >
                    <div className={`flex items-center gap-6 ${isRTL ? '' : 'flex-row'}`}>
                      <span className="text-[#D4A847]/50 text-sm font-mono w-8 text-left select-none group-hover:text-[#D4A847] transition-colors duration-300">
                        {isRTL ? toArabicNumeral(index + 1) : index + 1}
                      </span>

                      {'photo' in member && (
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#D4A847]/20 group-hover:border-[#D4A847]/50 transition-colors duration-300 shrink-0 bg-[#0a2a3a]/5">
                          {(member as typeof boardMembers[0]).photo ? (
                            <img
                              src={(member as typeof boardMembers[0]).photo}
                              alt={language === "ar" ? member.nameAr : member.nameEn}
                              className="w-full h-full object-cover"
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#0a2a3a]/5 group-hover:bg-[#D4A847]/10 transition-colors duration-300">
                              <span className="text-[#0a2a3a]/40 group-hover:text-[#D4A847] text-sm font-semibold transition-colors duration-300 select-none">
                                {member.nameAr.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      <div>
                        <p className="text-[#0a2a3a]/70 text-xl font-medium group-hover:text-[#0a2a3a] transition-colors duration-300 leading-snug">
                          {language === "ar" ? member.nameAr : member.nameEn}
                        </p>
                        {(language === "ar" ? member.roleAr : member.roleEn) && (
                          <p className="text-[#D4A847] text-sm mt-1">
                            {language === "ar" ? member.roleAr : member.roleEn}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="w-6 h-px bg-[#0a2a3a]/10 group-hover:bg-[#D4A847]/50 group-hover:w-12 transition-all duration-500" />
                  </motion.div>
                ))}
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : { delay: members.length * 0.055 + 0.15, duration: 0.5 }
                }
                className={`text-[#0a2a3a]/20 text-sm mt-10 ${isRTL ? 'text-right' : 'text-left'}`}
                data-testid="members-count"
              >
                {t.memberCount(members.length)}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <Footer />
    </div>
  );
}
