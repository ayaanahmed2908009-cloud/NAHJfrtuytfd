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
      className="py-20 md:py-32 bg-[#f8fafc]"
      data-testid="tracks-section"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0a2a3a] mb-4">
            {tracks.title}
          </h2>
          <p className="text-lg text-gray-600">
            {tracks.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tracks.items.map((track) => {
            const Icon = iconMap[track.icon] || Compass;
            
            return (
              <Card 
                key={track.id} 
                className="border-0 shadow-lg bg-white overflow-hidden"
                data-testid={`track-card-${track.id}`}
              >
                <CardHeader className={`pb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="w-14 h-14 rounded-xl bg-[#0a2a3a] flex items-center justify-center">
                      <Icon className="w-7 h-7 text-[#D4A847]" />
                    </div>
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
                          <div 
                            key={idx} 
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
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
