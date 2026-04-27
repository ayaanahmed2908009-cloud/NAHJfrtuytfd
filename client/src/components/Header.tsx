import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { useLocation } from "wouter";
import nahjLogo from "@assets/NAHJ-removebg-preview_1768490166612.png";

interface HeaderProps {
  activeSection?: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, content } = useLanguage();
  const { header } = content;
  const [, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (href.startsWith("/")) {
      navigate(href);
    } else {
      // Hash link (e.g., "#about")
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        // Element doesn't exist on current page, navigate to home first
        navigate("/");
        // Scroll to element after navigation
        setTimeout(() => {
          const targetElement = document.querySelector(href);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-[#0a2a3a]/95 backdrop-blur-sm shadow-lg" 
          : "bg-transparent"
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-32">
            <a
              href="/"
              className="flex items-center"
              data-testid="logo"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
            >
              <img 
                src={nahjLogo} 
                alt={header.logo} 
                className="h-32 w-auto"
                decoding="async"
                {...({ fetchpriority: "high" } as Record<string, string>)}
              />
            </a>

          <nav className="hidden md:flex items-center gap-2" data-testid="nav-desktop">
            {header.navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <div key={link.label} className="relative">
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="px-4 py-2 text-white text-base font-medium hover:text-[#D4A847] transition-colors duration-200"
                    data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </button>
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#D4A847]" />
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="default"
              onClick={toggleLanguage}
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              data-testid="button-lang-toggle"
            >
              {header.langToggle}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white hover:text-white/80"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div 
          className="md:hidden bg-[#0a2a3a]/95 backdrop-blur-sm border-t border-white/10"
          data-testid="nav-mobile"
        >
          <nav className={`flex flex-col p-6 gap-2 ${language === "ar" ? "items-end" : "items-start"}`}>
            {header.navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-3 text-lg font-medium transition-colors duration-200 ${
                    isActive ? "text-[#D4A847]" : "text-white hover:text-[#D4A847]"
                  }`}
                  data-testid={`nav-link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
