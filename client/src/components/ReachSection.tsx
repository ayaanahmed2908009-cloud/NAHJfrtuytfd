import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { MapPin } from "lucide-react";

const COUNTRY_FLAGS: Record<string, string> = {
  "السعودية": "🇸🇦",
  "الكويت": "🇰🇼",
  "ألمانيا": "🇩🇪",
  "الإمارات": "🇦🇪",
  "Saudi Arabia": "🇸🇦",
  "Kuwait": "🇰🇼",
  "Germany": "🇩🇪",
  "UAE": "🇦🇪",
};

interface Location { name: string; country: string }

function groupByCountry(locations: Location[]): Record<string, Location[]> {
  const groups: Record<string, Location[]> = {};
  for (const loc of locations) {
    if (!groups[loc.country]) groups[loc.country] = [];
    groups[loc.country].push(loc);
  }
  return groups;
}

export function ReachSection() {
  const { content, isRTL } = useLanguage();
  const { reach } = content;

  const groups = groupByCountry(reach.locations);

  return (
    <section
      id="reach"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#060e14]"
      dir={isRTL ? "rtl" : "ltr"}
      data-testid="reach-section"
    >
      <div className="absolute inset-0 opacity-15" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(43,185,214,0.12) 0%, transparent 70%)"
      }} />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" data-testid="reach-title">
            {reach.title}
          </h2>
          <div className="w-20 h-1 bg-[#D4A847] rounded-full mx-auto mb-5" />
          <p className="text-white/40 text-lg max-w-xl mx-auto">{reach.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-testid="reach-locations-list">
          {Object.entries(groups).map(([country, cities], groupIdx) => (
            <motion.div
              key={country}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="rounded-2xl border border-white/8 bg-white/3 p-5 flex flex-col gap-3"
              data-testid={`reach-country-${groupIdx}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{COUNTRY_FLAGS[country] ?? "🌍"}</span>
                <span className="text-white/60 text-sm font-medium">{country}</span>
              </div>

              {cities.map((city, cityIdx) => (
                <div
                  key={city.name}
                  className="flex items-center gap-2.5"
                  data-testid={`reach-location-${groupIdx}-${cityIdx}`}
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D4A847] shrink-0" />
                  <span className="text-white font-semibold text-base">{city.name}</span>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 text-center"
        >
          <p className="text-[#D4A847] text-4xl font-bold mb-1">{reach.fallbackCount}</p>
          <p className="text-white/35 text-sm">{reach.fallbackLabel}</p>
        </motion.div>
      </div>
    </section>
  );
}
