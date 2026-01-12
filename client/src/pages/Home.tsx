import { useState, useEffect, useCallback, useRef } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MetricsSection } from "@/components/MetricsSection";
import { FrameworkFlow } from "@/components/FrameworkFlow";
import { TrackNavigator } from "@/components/TrackNavigator";
import { OpportunityMatcher } from "@/components/OpportunityMatcher";
import { ImpactSection } from "@/components/ImpactSection";
import { PrinciplesSection } from "@/components/PrinciplesSection";
import { FounderSection } from "@/components/FounderSection";
import { PathCards } from "@/components/PathCards";
import { GetInvolvedSection } from "@/components/GetInvolvedSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [activeTrack, setActiveTrack] = useState("resala");
  const [isDark, setIsDark] = useState(false);
  const tracksSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const newValue = !prev;
      localStorage.setItem("theme", newValue ? "dark" : "light");
      document.documentElement.classList.toggle("dark", newValue);
      return newValue;
    });
  }, []);

  useEffect(() => {
    const sections = ["tracks", "framework", "impact", "principles", "get-involved"];
    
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

  const scrollToTracks = useCallback((trackId?: string) => {
    if (trackId) {
      setActiveTrack(trackId);
    }
    const tracksElement = document.getElementById("tracks");
    if (tracksElement) {
      tracksElement.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const scrollToGetInvolved = useCallback(() => {
    const element = document.getElementById("get-involved");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleFrameworkStepClick = useCallback((trackId: string) => {
    setActiveTrack(trackId);
    scrollToTracks();
  }, [scrollToTracks]);

  const handlePathCardClick = useCallback((href: string, tab?: string) => {
    if (tab) {
      setActiveTrack(tab);
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-background" data-testid="home-page">
      <Header 
        activeSection={activeSection} 
        onToggleTheme={toggleTheme}
        isDark={isDark}
      />
      
      <main>
        <Hero 
          onExploreClick={() => scrollToTracks()} 
          onPartnerClick={scrollToGetInvolved}
        />
        
        <MetricsSection />
        
        <FrameworkFlow 
          onStepClick={handleFrameworkStepClick}
          activeTrack={activeTrack}
        />
        
        <div ref={tracksSectionRef}>
          <TrackNavigator 
            activeTrack={activeTrack}
            onTrackChange={setActiveTrack}
          />
        </div>
        
        <OpportunityMatcher />
        
        <ImpactSection />
        
        <PrinciplesSection />
        
        <FounderSection />
        
        <PathCards onCardClick={handlePathCardClick} />
        
        <GetInvolvedSection />
      </main>
      
      <Footer />
    </div>
  );
}
