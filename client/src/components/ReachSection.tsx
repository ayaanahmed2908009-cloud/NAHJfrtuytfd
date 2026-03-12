import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";

const LOCATION_META = [
  { flag: "🇸🇦", lat: "24°43'N", lng: "46°40'E", color: "#D4A847" },
  { flag: "🇸🇦", lat: "21°33'N", lng: "39°10'E", color: "#D4A847" },
  { flag: "🇸🇦", lat: "26°25'N", lng: "50°05'E", color: "#D4A847" },
  { flag: "🇰🇼", lat: "29°22'N", lng: "47°58'E", color: "#2BB9D6" },
  { flag: "🇩🇪", lat: "52°31'N", lng: "13°24'E", color: "#2BB9D6" },
  { flag: "🇦🇪", lat: "25°12'N", lng: "55°16'E", color: "#2BB9D6" },
];

interface Location { name: string; country: string }

function RadarPulse({ color }: { color: string }) {
  return (
    <span className="relative flex h-3 w-3">
      <span
        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
        style={{ backgroundColor: color }}
      />
      <span
        className="relative inline-flex rounded-full h-3 w-3"
        style={{ backgroundColor: color }}
      />
    </span>
  );
}

function LocationCard({
  loc,
  meta,
  index,
  active,
  onHover,
}: {
  loc: Location;
  meta: (typeof LOCATION_META)[0];
  index: number;
  active: number | null;
  onHover: (i: number | null) => void;
}) {
  const isActive = active === index;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      onTouchStart={() => onHover(isActive ? null : index)}
      className="relative group cursor-default"
      data-testid={`reach-location-${index}`}
    >
      <div
        className="relative rounded-2xl border p-5 transition-all duration-300 overflow-hidden"
        style={{
          background: isActive
            ? `linear-gradient(135deg, rgba(${meta.color === "#D4A847" ? "212,168,71" : "43,185,214"},0.08) 0%, rgba(10,42,58,0.6) 100%)`
            : "rgba(255,255,255,0.02)",
          borderColor: isActive ? meta.color + "55" : "rgba(255,255,255,0.07)",
          boxShadow: isActive ? `0 0 32px ${meta.color}18` : "none",
          transform: isActive ? "translateY(-3px)" : "translateY(0)",
        }}
      >
        {/* subtle scan line on hover */}
        {isActive && (
          <motion.div
            initial={{ top: "0%" }}
            animate={{ top: "110%" }}
            transition={{ duration: 0.8, ease: "linear" }}
            className="absolute inset-x-0 h-px opacity-30 pointer-events-none z-10"
            style={{ background: `linear-gradient(90deg, transparent, ${meta.color}, transparent)` }}
          />
        )}

        <div className="flex items-start justify-between mb-4">
          <span className="text-3xl">{meta.flag}</span>
          <RadarPulse color={meta.color} />
        </div>

        <p className="text-white font-bold text-lg leading-tight mb-1">{loc.name}</p>
        <p className="text-white/45 text-sm mb-4">{loc.country}</p>

        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="text-xs font-mono px-2 py-0.5 rounded"
            style={{
              color: meta.color,
              background: meta.color + "15",
            }}
          >
            {meta.lat}
          </span>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded"
            style={{
              color: meta.color,
              background: meta.color + "15",
            }}
          >
            {meta.lng}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function ReachSection() {
  const { content, isRTL } = useLanguage();
  const { reach } = content;
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section
      id="reach"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#060e14] overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
      data-testid="reach-section"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(43,185,214,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(43,185,214,1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, #060e14 100%)"
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-[#D4A847]/20 bg-[#D4A847]/5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A847] animate-pulse" />
            <span className="text-[#D4A847] text-xs font-mono tracking-widest uppercase">
              {reach.fallbackCount} {reach.fallbackLabel}
            </span>
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            data-testid="reach-title"
          >
            {reach.title}
          </h2>
          <div className="w-20 h-1 bg-[#D4A847] rounded-full mx-auto mb-5" />
          <p className="text-white/40 text-lg max-w-xl mx-auto">{reach.subtitle}</p>
        </motion.div>

        {/* Cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          data-testid="reach-locations-list"
        >
          {reach.locations.map((loc, i) => (
            <LocationCard
              key={loc.name}
              loc={loc}
              meta={LOCATION_META[i]}
              index={i}
              active={activeCard}
              onHover={setActiveCard}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
