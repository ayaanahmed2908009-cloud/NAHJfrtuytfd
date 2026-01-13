import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Compass, Briefcase, Users } from "lucide-react";

const iconMap: Record<string, any> = {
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
      className="py-16 sm:py-20 md:py-32 bg-[#f8fafc]"
      data-testid="tracks-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a2a3a] mb-3 sm:mb-4"
          >
            {tracks.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-lg text-gray-600"
          >
            {tracks.subtitle}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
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
                  className="border-0 shadow-lg bg-white overflow-hidden h-full"
                  data-testid={`track-card-${track.id}`}
                >
                  <CardHeader className={`pb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.15, type: "spring", stiffness: 200 }}
                        className="w-14 h-14 rounded-xl bg-[#0a2a3a] flex items-center justify-center"
                      >
                        <Icon className="w-7 h-7 text-[#D4A847]" />
                      </motion.div>
                      <div>
                        <CardTitle className="text-xl font-bold text-[#0a2a3a]">
                          {track.name}
                        </CardTitle>
                        <p className="text-sm text-[#D4A847] font-medium">
                          {track.tagline}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className={`${isRTL ? 'text-right' : 'text-left'}`}>
                    <p className="text-gray-600 mb-6">
                      {track.description}
                    </p>
                    
                    {track.subPrograms && (
                      <div className="space-y-4">
                        {track.subPrograms.map((subProgram, idx) => {
                          const SubIcon = iconMap[subProgram.icon] || Briefcase;
                          return (
                            <motion.div 
                              key={idx}
                              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                              className={`flex gap-4 p-4 bg-[#f8fafc] rounded-lg ${isRTL ? 'flex-row-reverse' : ''}`}
                            >
                              <div className="w-10 h-10 rounded-lg bg-[#0a2a3a]/10 flex items-center justify-center flex-shrink-0">
                                <SubIcon className="w-5 h-5 text-[#0a2a3a]" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-[#0a2a3a] mb-1">
                                  {subProgram.name}
                                </h4>
                                <p className="text-sm text-gray-600">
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
