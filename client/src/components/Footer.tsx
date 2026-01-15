import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import nahjLogo from "@assets/WhatsApp_Image_2026-01-14_at_11.43.04_PM_1768489855754.jpeg";

export function Footer() {
  const { content, isRTL } = useLanguage();
  const { footer } = content;
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="py-12 sm:py-16 bg-[#0a2a3a]"
      data-testid="footer"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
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
              className="h-20 w-auto mb-4"
            />
            <p className="text-white/70 mb-4">
              {footer.tagline}
            </p>
            <span className="inline-block px-3 py-1 bg-[#D4A847]/20 text-[#D4A847] text-sm rounded-full">
              {footer.miskBadge}
            </span>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">
              {isRTL ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-3">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-[#D4A847] transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </a>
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
              className="text-white/70 hover:text-[#D4A847] transition-colors"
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
