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

        {/* Copyright row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="pt-6 border-t border-white/10"
        >
          <p className={`text-sm text-white/40 ${isRTL ? "text-right" : "text-left"}`}>
            &copy; {currentYear} {footer.copyright}
          </p>
        </motion.div>
      </div>

      {/* ── Misk lockup band ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative z-10 border-t border-white/[0.08] bg-black/20"
        data-testid="footer-misk-band"
      >
        <div className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 flex items-center gap-5 ${isRTL ? "flex-row-reverse" : ""}`}>
          <p className="text-white/35 text-xs font-semibold tracking-[0.2em] uppercase shrink-0">
            {footer.miskBadge}
          </p>
          {/* Misk logo — mix-blend-mode:screen removes the black background */}
          <img
            src={miskLogo}
            alt="Misk Foundation — Mohammed Bin Salman Foundation"
            className="h-14 sm:h-16 w-auto object-contain"
            style={{ mixBlendMode: "screen" }}
          />
        </div>
      </motion.div>
    </footer>
  );
}
