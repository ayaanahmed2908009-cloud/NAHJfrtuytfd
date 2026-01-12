import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onExploreClick: () => void;
  onPartnerClick: () => void;
}

function TrackIllustration() {
  return (
    <svg
      viewBox="0 0 400 200"
      className="w-full max-w-md mx-auto"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
          <stop offset="50%" stopColor="var(--color-primary)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      
      <circle cx="200" cy="100" r="24" fill="var(--color-primary)" opacity="0.15" />
      <circle cx="200" cy="100" r="16" fill="var(--color-primary)" opacity="0.3" />
      <circle cx="200" cy="100" r="8" fill="var(--color-primary)" />
      
      <motion.path
        d="M 200 100 Q 140 60 80 40"
        stroke="url(#lineGradient)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      />
      <motion.path
        d="M 200 100 Q 200 80 200 30"
        stroke="url(#lineGradient)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.path
        d="M 200 100 Q 260 60 320 40"
        stroke="url(#lineGradient)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
      />
      
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 1 }}
      >
        <circle cx="80" cy="40" r="10" fill="var(--color-accent)" opacity="0.2" />
        <circle cx="80" cy="40" r="6" fill="var(--color-accent)" />
        <text x="80" y="65" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="10" fontWeight="500">
          Resala
        </text>
      </motion.g>
      
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 1.2 }}
      >
        <circle cx="200" cy="30" r="10" fill="var(--color-accent)" opacity="0.2" />
        <circle cx="200" cy="30" r="6" fill="var(--color-accent)" />
        <text x="200" y="55" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="10" fontWeight="500">
          Badir
        </text>
      </motion.g>
      
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 1.4 }}
      >
        <circle cx="320" cy="40" r="10" fill="var(--color-accent)" opacity="0.2" />
        <circle cx="320" cy="40" r="6" fill="var(--color-accent)" />
        <text x="320" y="65" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="10" fontWeight="500">
          Nomakkin
        </text>
      </motion.g>
      
      <text x="200" y="140" textAnchor="middle" fill="var(--color-primary)" fontSize="12" fontWeight="600">
        Nahj
      </text>
    </svg>
  );
}

export function Hero({ onExploreClick, onPartnerClick }: HeroProps) {
  const { hero } = siteContent;

  return (
    <section 
      className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8"
      data-testid="hero-section"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <TrackIllustration />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-6 max-w-4xl mx-auto leading-tight"
          data-testid="hero-headline"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          data-testid="hero-subtext"
        >
          {hero.subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={onExploreClick}
            className="min-w-[200px] group"
            data-testid="button-explore-tracks"
          >
            {hero.primaryCta.label}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onPartnerClick}
            className="min-w-[200px]"
            data-testid="button-partner"
          >
            {hero.secondaryCta.label}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16"
        >
          <button
            onClick={onExploreClick}
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Scroll down"
            data-testid="button-scroll-down"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
