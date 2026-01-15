import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Compass, Briefcase, Users } from "lucide-react";

import sectionBg from "@assets/IMG_0241_1768312222850.jpg";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  compass: Compass,
  briefcase: Briefcase,
  users: Users,
};

export function TracksSection() {
  const { content, isRTL } = useLanguage();
  const { tracks } = content;

  return (
    <section 
      id="tracks" 
      className="relative py-20 sm:py-28 md:py-36 overflow-hidden"
      data-testid="tracks-section"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-[#0a2a3a]/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={`mb-16 sm:mb-20 ${isRTL ? 'text-right' : 'text-left'}`}>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6"
          >
            {tracks.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-xl sm:text-2xl text-white/80 leading-relaxed"
          >
            {tracks.subtitle}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {tracks.items.map((track, index) => {
            const Icon = iconMap[track.icon] || Compass;
            
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
              >
                <Card 
                  className="border-white/20 shadow-xl bg-white/10 backdrop-blur-sm overflow-hidden h-full"
                  data-testid={`track-card-${track.id}`}
                >
                  <CardHeader className={`p-8 pb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-center gap-5 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.15, type: "spring", stiffness: 200 }}
                        className="w-18 h-18 min-w-[72px] min-h-[72px] rounded-2xl bg-[#0a2a3a] flex items-center justify-center"
                      >
                        <Icon className="w-9 h-9 text-[#D4A847]" />
                      </motion.div>
                      <div>
                        <CardTitle className="text-2xl sm:text-3xl font-bold text-white mb-2">
                          {track.name}
                        </CardTitle>
                        <p className="text-lg text-[#D4A847] font-semibold">
                          {track.tagline}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className={`p-8 pt-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <p className="text-lg sm:text-xl text-white/90 leading-relaxed mb-8">
                      {track.description}
                    </p>
                    
                    {track.subPrograms && (
                      <div className="space-y-5">
                        {track.subPrograms.map((subProgram, idx) => {
                          const SubIcon = iconMap[subProgram.icon] || Briefcase;
                          return (
                            <motion.div 
                              key={idx}
                              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                              className={`flex gap-5 p-6 bg-white/5 rounded-xl border border-white/10 ${isRTL ? 'flex-row-reverse' : ''}`}
                            >
                              <div className="w-14 h-14 min-w-[56px] rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                <SubIcon className="w-7 h-7 text-white" />
                              </div>
                              <div>
                                <h4 className="text-xl font-bold text-white mb-2">
                                  {subProgram.name}
                                </h4>
                                <p className="text-base sm:text-lg text-white/70 leading-relaxed">
                                  {subProgram.description}
                                </p>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
