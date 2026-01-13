import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";

export function AboutSection() {
  const { content, isRTL } = useLanguage();
  const { about } = content;

  return (
    <section 
      id="about" 
      className="py-20 md:py-32 bg-white"
      data-testid="about-section"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-block px-4 py-2 bg-[#D4A847]/10 text-[#D4A847] text-sm font-medium rounded-full mb-6"
          >
            {about.miskBadge}
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0a2a3a] mb-8"
          >
            {about.title}
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-4xl"
          >
            {about.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
