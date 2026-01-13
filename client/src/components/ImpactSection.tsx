import { useLanguage } from "@/lib/language-context";

export function ImpactSection() {
  const { content, isRTL } = useLanguage();
  const { impact } = content;

  return (
    <section 
      id="impact" 
      className="py-20 md:py-32 bg-[#0a2a3a]"
      data-testid="impact-section"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {impact.title}
          </h2>
          <p className="text-lg text-white/70">
            {impact.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {impact.items.map((item, idx) => (
            <div 
              key={idx} 
              className={`p-8 rounded-2xl bg-white/5 backdrop-blur border border-white/10 ${isRTL ? 'text-right' : 'text-left'}`}
              data-testid={`impact-item-${idx}`}
            >
              <div className="text-5xl md:text-6xl font-bold text-[#D4A847] mb-4">
                {item.value}
              </div>
              <div className="text-xl font-semibold text-white mb-2">
                {item.label}
              </div>
              <p className="text-white/60">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
