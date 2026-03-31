import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const boardMembers = [
  { name: "عثمان ناصر عبدالحميد المعمر", role: "رئيس المجلس" },
  { name: "راكان بدر صقر العتيبي", role: "نائب رئيس مجلس الإدارة" },
  { name: "لولو طارق عبدالرحمن القرعاوي", role: "" },
  { name: "ساره فهد عيسى المشاري", role: "" },
  { name: "سديم محمد بن حسن الهزاني", role: "" },
  { name: "لمى نبيل محمد القاضي", role: "" },
];

const generalMembers = [
  { name: "ماجد إبراهيم محمد الدبيكل", role: "" },
  { name: "بدر صقر مسعود العتيبي", role: "" },
  { name: "عبدالله عبدالرحمن صالح جبدل", role: "" },
  { name: "رزان رفيق علي البنوي", role: "" },
  { name: "نوف عبدالرحمن ناصر الربيعه", role: "" },
  { name: "عبدالرحمن علي بن صالح الغامدي", role: "" },
  { name: "تركي عبدالرحمن احمد السجان", role: "" },
  { name: "طوبي اوزلم تونجاي خليل تركلي", role: "" },
];

function toArabicNumeral(n: number): string {
  return n.toString().replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.02,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 90,
      damping: 18,
      mass: 0.8,
    },
  },
  exit: {
    opacity: 0,
    x: -12,
    transition: { duration: 0.18 },
  },
};

export default function Members() {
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
  const transition = shouldReduceMotion ? { duration: 0.01 } : springEntry;

  return (
    <div className="min-h-screen bg-white" dir="rtl" data-testid="members-page">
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
              — نهج —
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : { ...springEntry, delay: 0.08 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#0a2a3a] mb-6 leading-[1.2]"
            >
              أعضاء الجمعية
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
            >
              القائمون على تحقيق رسالة نهج وصون قيمها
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
              className={`relative pb-4 px-2 ml-10 text-base font-semibold transition-colors duration-300 ${
                activeTab === "board" ? "text-[#D4A847]" : "text-[#0a2a3a]/30 hover:text-[#0a2a3a]/60"
              }`}
            >
              مجلس الإدارة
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
              الجمعية العمومية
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
                    key={member.name}
                    variants={shouldReduceMotion ? undefined : rowVariants}
                    data-testid={`member-row-${index}`}
                    className="group flex items-center justify-between py-7 border-b border-[#0a2a3a]/[0.07] hover:border-[#D4A847]/40 transition-all duration-500 cursor-default"
                  >
                    <div className="flex items-center gap-8">
                      <span className="text-[#D4A847]/50 text-sm font-mono w-8 text-left select-none group-hover:text-[#D4A847] transition-colors duration-300">
                        {toArabicNumeral(index + 1)}
                      </span>
                      <div>
                        <p className="text-[#0a2a3a]/70 text-xl font-medium group-hover:text-[#0a2a3a] transition-colors duration-300 leading-snug">
                          {member.name}
                        </p>
                        {member.role && (
                          <p className="text-[#D4A847] text-sm mt-1">{member.role}</p>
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
                className="text-[#0a2a3a]/20 text-sm mt-10 text-left"
              >
                {toArabicNumeral(members.length)} عضو
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <Footer />
    </div>
  );
}
