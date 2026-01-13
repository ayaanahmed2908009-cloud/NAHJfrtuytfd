import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";

export function ImpactSection() {
  const { content, isRTL } = useLanguage();
  const { impact } = content;

  return (
    <section 
      id="impact" 
      className="py-16 sm:py-20 md:py-32 bg-[#0a2a3a]"
      data-testid="impact-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4"
          >
            {impact.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-lg text-white/70"
          >
            {impact.subtitle}
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {impact.items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
              className={`p-5 sm:p-6 md:p-8 rounded-xl md:rounded-2xl bg-white/5 backdrop-blur border border-white/10 ${isRTL ? 'text-right' : 'text-left'}`}
              data-testid={`impact-item-${idx}`}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.15, type: "spring", stiffness: 150 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#D4A847] mb-2 sm:mb-4"
              >
                {item.value}
              </motion.div>
              <div className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2">
                {item.label}
              </div>
              <p className="text-sm sm:text-base text-white/60">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
