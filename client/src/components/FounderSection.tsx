import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Quote } from "lucide-react";
import founderPortrait from "@assets/B78A1104_copy_1768594317287.jpg";
import sectionBg from "@assets/IMG_6100_1768312217786.jpg";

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
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      data-testid="founder-section"
    >
      {/* Background image with light overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-white/90" />
      
      <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-16">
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
              <div className={`absolute -top-6 ${isRTL ? '-right-6' : '-left-6'} w-32 h-32 bg-[#D4A847]/10 rounded-full`} />
              <div className={`absolute -bottom-4 ${isRTL ? '-left-4' : '-right-4'} w-20 h-20 bg-[#0a2a3a]/5 rounded-full`} />
              
              {/* Portrait image */}
              <div className="relative max-w-sm mx-auto lg:mx-0 overflow-hidden rounded-lg shadow-xl">
                <img 
                  src={founderPortrait} 
                  alt={founderName}
                  className="w-full h-auto object-cover"
                />
                {/* Subtle gradient overlay at bottom for text legibility if needed */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
                
                {/* Name overlay */}
                <div className={`absolute bottom-0 left-0 right-0 p-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <p className="text-white font-medium text-lg sm:text-xl drop-shadow-lg">{founderName}</p>
                  <p className="text-white/90 text-sm sm:text-base drop-shadow-md">{founderTitle}</p>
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
