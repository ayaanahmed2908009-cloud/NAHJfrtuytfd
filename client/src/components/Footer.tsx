import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { useLocation, Link } from "wouter";
import nahjLogo from "@assets/NAHJ-removebg-preview_1768490166612.png";
import miskLogo from "@assets/download_1768744913793.png";

import sectionBg from "@assets/PHOTO-2024-07-14-22-27-03_1768311299557.jpg";

export function Footer() {
  const { content, isRTL } = useLanguage();
  const { footer } = content;
  const [, navigate] = useLocation();
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="relative py-12 sm:py-16 overflow-hidden"
      data-testid="footer"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-[#0a2a3a]/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`grid md:grid-cols-3 gap-12 mb-12 ${isRTL ? 'text-right' : 'text-left'}`}
        >
          <div>
            <img 
              src={nahjLogo} 
              alt={footer.logo} 
              className="h-28 w-auto mb-4"
            />
            <p className="text-white/70 mb-4">
              {footer.tagline}
            </p>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full ${isRTL ? 'flex-row-reverse' : ''}`}>
              <img src={miskLogo} alt="Misk Foundation" className="h-6 w-auto" />
              <span className="text-white/80 text-sm">
                {isRTL ? 'مطلقة من مؤسسة مسك' : 'Launched by Misk Foundation'}
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">
              {isRTL ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-3">
              {footer.links.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") ? (
                    <Link
                      href={link.href}
                      className="text-white/70"
                      data-testid={`footer-link-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-white/70"
                      data-testid={`footer-link-${link.label.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth" });
                        }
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
              {isRTL ? 'تواصل معنا' : 'Contact'}
            </h4>
            <a 
              href={`mailto:${footer.contact.email}`}
              className="text-white/70"
              data-testid="footer-email"
            >
              {footer.contact.email}
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="pt-8 border-t border-white/10"
        >
          <p className={`text-sm text-white/50 ${isRTL ? 'text-right' : 'text-left'}`}>
            &copy; {currentYear} {footer.copyright}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
