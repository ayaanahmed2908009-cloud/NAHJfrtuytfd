import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { useLocation, Link } from "wouter";
import nahjLogo from "@assets/NAHJ-removebg-preview_1768490166612.png";
import miskLogo from "@assets/misk-foundation-logo.png";

import sectionBg from "@assets/PHOTO-2024-07-14-22-27-03_1768311299557.jpg";

export function Footer() {
  const { content, isRTL } = useLanguage();
  const { footer } = content;
  const [, navigate] = useLocation();
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      data-testid="footer"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-[#0a2a3a]/90" />
      {/* Main footer content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`grid md:grid-cols-3 gap-12 mb-10 ${isRTL ? "text-right" : "text-left"}`}
        >
          <div>
            <img
              src={nahjLogo}
              alt={footer.logo}
              className="h-28 w-auto mb-4"
            />
            <p className="text-white/70">
              {footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">
              {isRTL ? "روابط سريعة" : "Quick Links"}
            </h4>
            <ul className="space-y-3">
              {footer.links.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") && !link.href.endsWith(".pdf") ? (
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                      data-testid={`footer-link-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </Link>
                  ) : link.href.endsWith(".pdf") ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 hover:text-white transition-colors"
                      data-testid={`footer-link-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                      data-testid={`footer-link-${link.label.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.querySelector(link.href);
                        if (element) element.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">
              {isRTL ? "تواصل معنا" : "Contact"}
            </h4>
            <a
              href={`mailto:${footer.contact.email}`}
              className="text-white/70 hover:text-white transition-colors"
              data-testid="footer-email"
            >
              {footer.contact.email}
            </a>
          </div>
        </motion.div>

        {/* Bottom bar — Misk badge + copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={`pt-6 border-t border-white/10 flex items-center justify-between gap-6 flex-wrap ${isRTL ? "flex-row-reverse" : ""}`}
        >
          {/* Misk badge — small & sleek */}
          <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={miskLogo}
                alt="Misk Foundation"
                className="w-[85%] h-[85%] object-contain"
              />
            </div>
            <span className="text-white/70 text-base font-semibold tracking-[0.12em] uppercase">
              {isRTL ? "مطلقة من مسك" : "Published by Misk"}
            </span>
          </div>

          <p className="text-sm text-white/40">
            &copy; {currentYear} {footer.copyright}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
