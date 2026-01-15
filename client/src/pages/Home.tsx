import { useState, useEffect, useCallback, useRef } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { TracksSection } from "@/components/TracksSection";
import { ImpactSection } from "@/components/ImpactSection";
import { GetInvolvedSection } from "@/components/GetInvolvedSection";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";

import heroVideo from "@assets/Internships_Cohort_2_(2)_1768489482332.mp4";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("");
  const { isRTL } = useLanguage();

  useEffect(() => {
    const sections = ["about", "tracks", "impact", "get-involved"];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -50% 0px" }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTracks = useCallback(() => {
    const tracksElement = document.getElementById("tracks");
    if (tracksElement) {
      tracksElement.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const scrollToAbout = useCallback(() => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className={`min-h-screen ${isRTL ? 'font-arabic' : ''}`} data-testid="home-page">
      {/* Fixed video background */}
      <div className="fixed inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="global-background-video"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#0a2a3a]/70" />
      </div>

      <div className="relative z-10">
        <Header activeSection={activeSection} />
        
        <main>
          <Hero 
            onExploreClick={scrollToTracks} 
            onPartnerClick={scrollToAbout}
          />
          
          <AboutSection />
          
          <TracksSection />
          
          <ImpactSection />
          
          <GetInvolvedSection />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}
