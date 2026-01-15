import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Users, Clock, Compass } from "lucide-react";

export function ImpactSection() {
  const { content, isRTL } = useLanguage();
  const { impact } = content;

  const icons = [Users, Clock, Compass];

  return (
    <section 
      id="impact" 
      className="py-20 sm:py-24 lg:py-32 bg-white"
      data-testid="impact-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={`mb-14 sm:mb-16 lg:mb-20 ${isRTL ? 'text-right' : 'text-left'}`}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-[#EBF5FB] text-[#5BA4D9] text-sm font-semibold mb-5"
          >
            {impact.title}
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E293B] mb-4"
          >
            {impact.subtitle}
          </motion.h2>
          
          <div className="w-16 h-1 bg-[#D4A847] rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {impact.items.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: "easeOut" }}
                className={`p-8 sm:p-10 rounded-xl border border-[#E2E8F0] bg-white ${isRTL ? 'text-right' : 'text-left'}`}
                data-testid={`impact-item-${idx}`}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#EBF5FB] flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#5BA4D9]" />
                </div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.12, type: "spring", stiffness: 120 }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1E293B] mb-2"
                >
                  {item.value}
                </motion.div>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-0.5 bg-[#D4A847]" />
                  <span className="text-lg sm:text-xl font-semibold text-[#1E293B]">
                    {item.label}
                  </span>
                </div>
                
                <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
