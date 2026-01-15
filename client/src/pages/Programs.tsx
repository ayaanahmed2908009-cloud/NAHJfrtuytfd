import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeft, ArrowRight, Heart, Briefcase, Users } from "lucide-react";

import programBg1 from "@assets/IMG_1007_1768311260426.jpg";
import programBg2 from "@assets/IMG_0241_1768312222850.jpg";
import programBg3 from "@assets/IMG_6100_1768312217786.jpg";

const programImages = [programBg1, programBg2, programBg3];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  briefcase: Briefcase,
  users: Users,
};

export default function Programs() {
  const { content, isRTL, language } = useLanguage();
  const { tracks } = content;

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className={`min-h-screen bg-[#0a2a3a] ${isRTL ? 'font-arabic' : ''}`} data-testid="programs-page">
      <Header activeSection="tracks" />
      
      <main className="pt-20">
        <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className={`mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
                data-testid="programs-title"
              >
                {tracks.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg sm:text-xl text-white/70 max-w-3xl"
                data-testid="programs-subtitle"
              >
                {tracks.subtitle}
              </motion.p>
            </div>

            <Accordion type="single" collapsible className="space-y-6">
              {tracks.items.map((program, index) => {
                const Icon = iconMap[program.icon] || Heart;
                
                return (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    data-testid={`program-card-${program.id}`}
                  >
                    <Card className="overflow-hidden border-white/20 bg-white/10 backdrop-blur-sm">
                      <AccordionItem value={program.id} className="border-0">
                        <AccordionTrigger 
                          className={`w-full ${isRTL ? 'text-right' : 'text-left'}`}
                          data-testid={`program-toggle-${program.id}`}
                        >
                          <div className="w-full p-6 sm:p-8 relative">
                            <div 
                              className="absolute inset-0 bg-cover bg-center opacity-20"
                              style={{ backgroundImage: `url(${programImages[index]})` }}
                            />
                            
                            <div className={`relative z-10 flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                              <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <div className="w-14 h-14 rounded-xl bg-[#D4A847]/20 flex items-center justify-center">
                                  <Icon className="w-7 h-7 text-[#D4A847]" />
                                </div>
                                <div>
                                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
                                    {program.name}
                                  </h2>
                                  <span className="text-sm sm:text-base text-[#D4A847] font-medium">
                                    {program.tagline}
                                  </span>
                                </div>
                              </div>
                              
                              <p className={`mt-4 text-base sm:text-lg text-white/80 leading-relaxed max-w-4xl ${isRTL ? 'mr-0' : 'ml-0'}`}>
                                {program.description}
                              </p>
                            </div>
                          </div>
                        </AccordionTrigger>
                        
                        <AccordionContent>
                          <CardContent className={`p-6 sm:p-8 border-t border-white/10 ${isRTL ? 'text-right' : 'text-left'}`}>
                            <div 
                              className="absolute inset-0 bg-cover bg-center opacity-10"
                              style={{ backgroundImage: `url(${programImages[index]})` }}
                            />
                            
                            <div className="relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-12">
                              <div>
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-4">
                                  {language === 'ar' ? 'عن البرنامج' : 'About the Program'}
                                </h3>
                                <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                                  {program.details}
                                </p>
                              </div>
                              
                              <div>
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-4">
                                  {language === 'ar' ? 'الإنجازات' : 'Achievements'}
                                </h3>
                                <ul className="space-y-3">
                                  {program.achievements?.map((achievement, idx) => (
                                    <li
                                      key={idx}
                                      className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                                    >
                                      <div className="w-2 h-2 rounded-full bg-[#D4A847]" />
                                      <span className="text-base sm:text-lg text-white/90">
                                        {achievement}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                            
                            <div className={`relative z-10 mt-8 pt-6 border-t border-white/10 flex ${isRTL ? 'justify-start' : 'justify-end'}`}>
                              <a href="/#get-involved">
                                <Button
                                  size="lg"
                                  data-testid={`program-cta-${program.id}`}
                                >
                                  <span className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                    {language === 'ar' ? 'انضم للبرنامج' : 'Join Program'}
                                    <ArrowIcon className="w-4 h-4" />
                                  </span>
                                </Button>
                              </a>
                            </div>
                          </CardContent>
                        </AccordionContent>
                      </AccordionItem>
                    </Card>
                  </motion.div>
                );
              })}
            </Accordion>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
