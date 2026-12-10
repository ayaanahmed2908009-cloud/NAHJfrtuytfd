import { useState, useEffect, useCallback } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { TracksSection } from "@/components/TracksSection";
import { ImpactSection } from "@/components/ImpactSection";
import { FounderSection } from "@/components/FounderSection";
import { ReachSection } from "@/components/ReachSection";
import { GetInvolvedSection } from "@/components/GetInvolvedSection";
import { PartnersSection } from "@/components/PartnersSection";
import { PublicationsPreview } from "@/components/PublicationsPreview";
import { BecomeMemberSection } from "@/components/BecomeMemberSection";
import { Footer } from "@/components/Footer";
import { NextSessionBanner } from "@/components/NextSessionBanner";
import { useLanguage } from "@/lib/language-context";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("");
  const { isRTL } = useLanguage();

  useEffect(() => {
    const sections = ["about", "tracks", "impact", "reach", "partners", "get-involved"];
    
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
    const element = document.getElementById("tracks");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const scrollToAbout = useCallback(() => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-background" data-testid="home-page">
      <Header activeSection={activeSection} />
      
      <main>
        <Hero 
          onExploreClick={scrollToTracks} 
          onPartnerClick={scrollToAbout}
        />

        <NextSessionBanner />

        <BecomeMemberSection />
        
        <AboutSection />
        
        <TracksSection />
        
        <ImpactSection />
        
        <ReachSection />
        
        <FounderSection />
        
        <PublicationsPreview />

        <PartnersSection />
        
        <GetInvolvedSection />
      </main>
      
      <Footer />
    </div>
  );
}
