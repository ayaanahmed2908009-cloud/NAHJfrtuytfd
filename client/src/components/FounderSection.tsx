import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Quote } from "lucide-react";

export function FounderSection() {
  const { language, isRTL } = useLanguage();

  const founderQuote = language === 'ar' 
    ? "نؤمن بأن كل شاب يحمل في داخله إمكانات غير محدودة. مهمتنا في نهج هي إطلاق هذه الإمكانات وتمكين الشباب من رسم مستقبلهم المهني بثقة ووعي. نحن لا نبني برامج فحسب، بل نبني جيلاً قادراً على قيادة التغيير."
    : "We believe every young person carries unlimited potential within. Our mission at Nahj is to unlock this potential and empower youth to chart their career paths with confidence and awareness. We don't just build programs—we build a generation capable of leading change.";

  const founderName = language === 'ar' ? "راكان العتيبي" : "Rakan Al Otaibi";
  const founderTitle = language === 'ar' ? "المؤسس والرئيس التنفيذي" : "Founder & CEO";

  return (
    <section 
      id="founder"
      className="relative bg-white py-20 sm:py-28 lg:py-32"
      data-testid="founder-section"
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-16">
        <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="w-full lg:w-2/5 flex-shrink-0"
          >
            <div className="relative">
              {/* Decorative accent */}
              <div className={`absolute -top-4 ${isRTL ? '-right-4' : '-left-4'} w-24 h-24 bg-[#D4A847]/10 rounded-full`} />
              <div className={`absolute -bottom-4 ${isRTL ? '-left-4' : '-right-4'} w-16 h-16 bg-[#0a2a3a]/5 rounded-full`} />
              
              {/* Portrait placeholder - using a professional silhouette style */}
              <div className="relative aspect-[3/4] max-w-sm mx-auto lg:mx-0 bg-gradient-to-br from-[#0a2a3a] to-[#1a4a5a] rounded-lg overflow-hidden shadow-xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Stylized portrait placeholder */}
                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white/10 flex items-center justify-center">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white/20" />
                  </div>
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2a3a]/80 via-transparent to-transparent" />
                
                {/* Name overlay */}
                <div className={`absolute bottom-0 left-0 right-0 p-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <p className="text-white font-medium text-lg sm:text-xl">{founderName}</p>
                  <p className="text-white/70 text-sm sm:text-base">{founderTitle}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1], delay: 0.1 }}
            className={`w-full lg:w-3/5 ${isRTL ? 'text-right' : 'text-left'}`}
          >
            {/* Quote icon */}
            <Quote className={`w-12 h-12 sm:w-16 sm:h-16 text-[#D4A847]/30 mb-6 ${isRTL ? 'rotate-180' : ''}`} />
            
            {/* Section label */}
            <span className="text-[#D4A847] text-sm uppercase tracking-[0.2em] font-medium mb-4 block">
              {language === 'ar' ? 'رسالة المؤسس' : 'Founder\'s Message'}
            </span>
            
            {/* Quote text */}
            <blockquote className="text-[#0a2a3a] text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed mb-8">
              "{founderQuote}"
            </blockquote>
            
            {/* Signature line */}
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-px bg-[#D4A847]" />
              <div>
                <p className="text-[#0a2a3a] font-semibold text-lg">{founderName}</p>
                <p className="text-[#0a2a3a]/60 text-sm">{founderTitle}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
