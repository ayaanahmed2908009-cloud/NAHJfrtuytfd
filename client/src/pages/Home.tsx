import { useState, useEffect, useCallback } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { TracksSection } from "@/components/TracksSection";
import { ImpactSection } from "@/components/ImpactSection";
import { GetInvolvedSection } from "@/components/GetInvolvedSection";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import { useLocation } from "wouter";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("");
  const { isRTL } = useLanguage();
  const [, navigate] = useLocation();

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

  const navigateToPrograms = useCallback(() => {
    navigate("/programs");
  }, [navigate]);

  const scrollToAbout = useCallback(() => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className={`min-h-screen bg-background ${isRTL ? 'font-arabic' : ''}`} data-testid="home-page">
      <Header activeSection={activeSection} />
      
      <main>
        <Hero 
          onExploreClick={navigateToPrograms} 
          onPartnerClick={scrollToAbout}
        />
        
        <AboutSection />
        
        <TracksSection />
        
        <ImpactSection />
        
        <GetInvolvedSection />
      </main>
      
      <Footer />
    </div>
  );
}
