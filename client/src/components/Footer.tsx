import { siteContent } from "@/lib/content";
import nahjLogo from "@assets/nahj-نهج_1768294965304.png";

export function Footer() {
  const { footer } = siteContent;
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-muted/30"
      data-testid="footer"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img 
              src={nahjLogo} 
              alt={footer.logo} 
              className="h-20 w-auto mb-2"
            />
            <p className="text-sm text-muted-foreground">
              {footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a 
                  href={`mailto:${footer.contact.email}`}
                  className="hover:text-primary transition-colors"
                  data-testid="footer-email"
                >
                  {footer.contact.email}
                </a>
              </li>
              <li>
                <a 
                  href={`tel:${footer.contact.phone.replace(/\D/g, "")}`}
                  className="hover:text-primary transition-colors"
                  data-testid="footer-phone"
                >
                  {footer.contact.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
