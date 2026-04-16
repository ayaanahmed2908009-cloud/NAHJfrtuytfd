import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Heart, Briefcase, Users, ArrowLeft, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  briefcase: Briefcase,
  users: Users,
};

const programStyles: Record<string, {
  primary: string;
  gradientFrom: string;
  gradientTo: string;
  border: string;
  btnBg: string;
  btnText: string;
  glow: string;
}> = {
  nahjak: {
    primary: "#D4A847",
    gradientFrom: "rgba(212,168,71,0.18)",
    gradientTo:   "rgba(212,168,71,0.03)",
    border:       "rgba(212,168,71,0.28)",
    btnBg:        "rgba(212,168,71,0.15)",
    btnText:      "#D4A847",
    glow:         "rgba(212,168,71,0.12)",
  },
  resala: {
    primary: "#2BB9D6",
    gradientFrom: "rgba(43,185,214,0.18)",
    gradientTo:   "rgba(43,185,214,0.03)",
    border:       "rgba(43,185,214,0.28)",
    btnBg:        "rgba(43,185,214,0.15)",
    btnText:      "#2BB9D6",
    glow:         "rgba(43,185,214,0.12)",
  },
  badir: {
    primary: "#a78bfa",
    gradientFrom: "rgba(167,139,250,0.18)",
    gradientTo:   "rgba(167,139,250,0.03)",
    border:       "rgba(167,139,250,0.28)",
    btnBg:        "rgba(167,139,250,0.15)",
    btnText:      "#a78bfa",
    glow:         "rgba(167,139,250,0.12)",
  },
};

const EASE = [0.32, 0.72, 0, 1] as const;

export function TracksSection() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const allPrograms: { program: any; trackName: string }[] = [];
  tracks.items.forEach((track: any) => {
    (track.programs || []).forEach((p: any) => {
      allPrograms.push({ program: p, trackName: track.name });
    });
  });

  return (
    <section
      id="tracks"
      className="relative py-24 sm:py-32"
      style={{ background: "linear-gradient(180deg, #0a2a3a 0%, #071e2c 100%)" }}
      data-testid="tracks-section"
    >
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className={`mb-20 ${isRTL ? "text-right" : "text-left"}`}
        >
          <span className="inline-block text-[#D4A847] text-xs uppercase tracking-[0.35em] font-semibold mb-5 px-3 py-1.5 rounded-full border border-[#D4A847]/25 bg-[#D4A847]/08">
            {language === "ar" ? "اكتشف" : "Discover"}
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight mb-5 leading-tight"
            data-testid="tracks-title"
          >
            {tracks.title}
          </h2>
          <p className="text-white/45 text-lg sm:text-xl max-w-2xl leading-relaxed">
            {tracks.subtitle}
          </p>
        </motion.div>

        {/* Program cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {allPrograms.map(({ program, trackName }, index) => {
            const Icon = iconMap[program.icon] || Heart;
            const s = programStyles[program.id] || programStyles.nahjak;

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: EASE }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative flex flex-col rounded-2xl overflow-hidden aspect-square"
                style={{
                  background: `linear-gradient(145deg, ${s.gradientFrom} 0%, ${s.gradientTo} 100%)`,
                  border: `1px solid ${s.border}`,
                  boxShadow: `0 0 0 0 ${s.glow}`,
                }}
                data-testid={`program-card-${program.id}`}
              >
                {/* Top color bar */}
                <div className="h-[3px] w-full" style={{ background: s.primary }} />

                {/* Hover glow effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ boxShadow: `inset 0 0 60px ${s.glow}` }}
                />

                <div className={`relative flex flex-col flex-1 p-8 ${isRTL ? "text-right" : "text-left"}`}>

                  {/* Icon + track label row */}
                  <div className={`flex items-center justify-between mb-8 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: `${s.primary}20`, border: `1px solid ${s.primary}40` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: s.primary }} />
                    </div>
                    <span
                      className="text-[10px] uppercase tracking-[0.25em] font-semibold px-2.5 py-1 rounded-full"
                      style={{ color: s.primary, background: `${s.primary}15`, border: `1px solid ${s.primary}25` }}
                    >
                      {trackName}
                    </span>
                  </div>

                  {/* Program name */}
                  <div className="mb-5">
                    <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-medium mb-1.5" style={{ color: s.primary }}>
                      {program.tagline}
                    </p>
                    <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                      {program.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-white/55 text-sm sm:text-base leading-relaxed mb-7 flex-1">
                    {program.description}
                  </p>

                  {/* Achievements */}
                  <ul className="space-y-2.5 mb-8">
                    {program.achievements?.slice(0, 3).map((item: string, idx: number) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-3 text-sm text-white/60 ${isRTL ? "flex-row-reverse" : ""}`}
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: s.primary }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#get-involved"
                    className={`inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:brightness-110 ${isRTL ? "flex-row-reverse self-end" : "self-start"}`}
                    style={{ background: s.btnBg, color: s.btnText, border: `1px solid ${s.border}` }}
                    data-testid={`program-cta-${program.id}`}
                  >
                    {language === "ar" ? "انضم إلينا" : "Join Us"}
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
