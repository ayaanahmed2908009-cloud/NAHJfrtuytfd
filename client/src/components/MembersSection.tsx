import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

function getInitials(name: string) {
  const parts = name.trim().split(" ");
  if (parts.length >= 2) {
    return parts[0][0] + parts[1][0];
  }
  return parts[0][0];
}

const avatarColors = [
  "from-[#D4A847] to-[#b8922e]",
  "from-[#2BB9D6] to-[#1a8fa8]",
  "from-[#5BA4D9] to-[#3d7db8]",
  "from-[#D4A847] to-[#b8922e]",
  "from-[#2BB9D6] to-[#1a8fa8]",
  "from-[#5BA4D9] to-[#3d7db8]",
  "from-[#D4A847] to-[#b8922e]",
  "from-[#2BB9D6] to-[#1a8fa8]",
];

function MemberCard({ member, index }: { member: { name: string; role: string }; index: number }) {
  const initials = getInitials(member.name);
  const colorClass = avatarColors[index % avatarColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
      data-testid={`member-card-${index}`}
    >
      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center shadow-lg`}>
        <span className="text-white font-bold text-lg">{initials}</span>
      </div>
      <div>
        <p className="text-white font-semibold text-base leading-snug">{member.name}</p>
        {member.role && (
          <span className="inline-block mt-2 text-xs font-medium text-[#D4A847] bg-[#D4A847]/10 border border-[#D4A847]/25 px-3 py-1 rounded-full">
            {member.role}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function MembersSection() {
  const [activeTab, setActiveTab] = useState<"board" | "general">("board");
  const members = activeTab === "board" ? boardMembers : generalMembers;

  return (
    <section
      id="members"
      className="relative py-20 sm:py-28 lg:py-36 bg-[#0a2a3a] overflow-hidden"
      dir="rtl"
      data-testid="members-section"
    >
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 30% 50%, #D4A847 0%, transparent 60%), radial-gradient(circle at 70% 50%, #2BB9D6 0%, transparent 60%)"
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            فريق نهج
          </h2>
          <div className="w-20 h-1 bg-[#D4A847] rounded-full mx-auto mb-6" />
          <p className="text-white/50 text-lg">
            الأشخاص الذين يقودون مسيرة نهج
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex bg-white/5 border border-white/10 rounded-full p-1.5 gap-1">
            <button
              onClick={() => setActiveTab("board")}
              data-testid="tab-board"
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === "board"
                  ? "bg-[#D4A847] text-[#0a2a3a] shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              مجلس الإدارة
            </button>
            <button
              onClick={() => setActiveTab("general")}
              data-testid="tab-general"
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === "general"
                  ? "bg-[#D4A847] text-[#0a2a3a] shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              الجمعية العمومية
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            data-testid="members-grid"
          >
            {members.map((member, index) => (
              <MemberCard key={member.name} member={member} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center text-white/30 text-sm"
        >
          {activeTab === "board"
            ? `${boardMembers.length} أعضاء`
            : `${generalMembers.length} أعضاء`}
        </motion.div>
      </div>
    </section>
  );
}
