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
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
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
              />
            </a>

          <nav className="hidden md:flex items-center gap-1" data-testid="nav-desktop">
            {header.navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "") || 
                (link.href === "/programs" && activeSection === "tracks");
              return (
                <div key={link.label} className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavClick(link.href)}
                    data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Button>
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#D4A847]" />
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              data-testid="button-lang-toggle"
            >
              {header.langToggle}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div 
          className="md:hidden bg-[#0a2a3a]/95 backdrop-blur-sm"
          data-testid="nav-mobile"
        >
          <nav className={`flex flex-col p-4 gap-1 ${language === "ar" ? "items-end" : "items-start"}`}>
            {header.navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "") ||
                (link.href === "/programs" && activeSection === "tracks");
              return (
                <Button
                  key={link.label}
                  variant={isActive ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => handleNavClick(link.href)}
                  data-testid={`nav-link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.label}
                </Button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
