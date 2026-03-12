import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLocation } from "wouter";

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

export default function Members() {
  const [activeTab, setActiveTab] = useState<"board" | "general">("board");
  const members = activeTab === "board" ? boardMembers : generalMembers;

  return (
    <div className="min-h-screen bg-[#060f14]" dir="rtl" data-testid="members-page">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative pt-48 pb-24 overflow-hidden">
          {/* Background texture */}
          <div className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,168,71,0.08) 0%, transparent 70%)"
            }}
          />
          {/* Decorative line pattern */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, #D4A847, #D4A847 1px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, #D4A847, #D4A847 1px, transparent 1px, transparent 80px)"
            }}
          />

          <div className="relative max-w-5xl mx-auto px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[#D4A847] text-sm tracking-[0.3em] uppercase font-medium mb-6"
            >
              — نهج —
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-[1.2]"
            >
              أعضاء الجمعية
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-24 h-px bg-[#D4A847] mx-auto mb-8 origin-center"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white/40 text-lg"
            >
              القائمون على تحقيق رسالة نهج وصون قيمها
            </motion.p>
          </div>
        </section>

        {/* Tab switcher */}
        <section className="max-w-5xl mx-auto px-6 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex gap-0 border-b border-white/10"
          >
            <button
              onClick={() => setActiveTab("board")}
              data-testid="tab-board"
              className={`relative pb-4 px-2 ml-10 text-base font-semibold transition-colors duration-300 ${
                activeTab === "board" ? "text-[#D4A847]" : "text-white/30 hover:text-white/60"
              }`}
            >
              مجلس الإدارة
              {activeTab === "board" && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4A847]"
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab("general")}
              data-testid="tab-general"
              className={`relative pb-4 px-2 text-base font-semibold transition-colors duration-300 ${
                activeTab === "general" ? "text-[#D4A847]" : "text-white/30 hover:text-white/60"
              }`}
            >
              الجمعية العمومية
              {activeTab === "general" && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4A847]"
                />
              )}
            </button>
          </motion.div>
        </section>

        {/* Members list */}
        <section className="max-w-5xl mx-auto px-6 pt-2 pb-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {members.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  data-testid={`member-row-${index}`}
                  className="group flex items-center justify-between py-7 border-b border-white/[0.07] hover:border-[#D4A847]/30 transition-all duration-500 cursor-default"
                >
                  <div className="flex items-center gap-8">
                    <span className="text-[#D4A847]/40 text-sm font-mono w-8 text-left select-none group-hover:text-[#D4A847]/70 transition-colors duration-300">
                      {toArabicNumeral(index + 1)}
                    </span>
                    <div>
                      <p className="text-white/80 text-xl font-medium group-hover:text-white transition-colors duration-300 leading-snug">
                        {member.name}
                      </p>
                      {member.role && (
                        <p className="text-[#D4A847]/70 text-sm mt-1">{member.role}</p>
                      )}
                    </div>
                  </div>
                  <span className="w-6 h-px bg-white/10 group-hover:bg-[#D4A847]/40 group-hover:w-12 transition-all duration-500" />
                </motion.div>
              ))}

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: members.length * 0.06 + 0.2 }}
                className="text-white/20 text-sm mt-10 text-left"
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
