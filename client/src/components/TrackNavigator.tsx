import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ClipboardList, Video, MessageCircle,
  Search, Calendar, Heart,
  User, Target, Send,
  ArrowRight
} from "lucide-react";
import { siteContent, Track } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  clipboard: ClipboardList,
  video: Video,
  "message-circle": MessageCircle,
  search: Search,
  calendar: Calendar,
  heart: Heart,
  user: User,
  target: Target,
  send: Send,
};

const SPRING = { type: "spring" as const, stiffness: 90, damping: 20, mass: 0.8 };

interface TrackNavigatorProps {
  activeTrack: string;
  onTrackChange: (trackId: string) => void;
}

function TrackPanel({ track, direction, shouldReduceMotion }: { track: Track; direction: number; shouldReduceMotion: boolean | null }) {
  const xOffset = shouldReduceMotion ? 0 : direction * 40;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.05,
      },
    },
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: SPRING,
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.88 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { ...SPRING, stiffness: 150 },
    },
  };

  return (
    <motion.div
      key={track.id}
      initial={{ opacity: 0, x: xOffset }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -xOffset }}
      transition={shouldReduceMotion ? { duration: 0.01 } : SPRING}
      className="mt-8"
    >
      <div className="text-center mb-8" data-testid={`track-panel-${track.id}`}>
        <Badge variant="secondary" className="mb-3" data-testid={`track-tagline-${track.id}`}>
          {track.tagline}
        </Badge>
        <p
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
          data-testid={`track-description-${track.id}`}
        >
          {track.whatItIs}
        </p>
      </div>

      <motion.div
        className="grid md:grid-cols-3 gap-6 mb-10"
        variants={shouldReduceMotion ? undefined : containerVariants}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate={shouldReduceMotion ? undefined : "visible"}
      >
        {track.howItWorks.map((step, index) => {
          const Icon = iconMap[step.icon] || ClipboardList;
          return (
            <motion.div
              key={step.step}
              variants={shouldReduceMotion ? undefined : stepVariants}
              className="text-center"
              data-testid={`track-step-${track.id}-${index}`}
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div
                className="text-sm font-semibold text-[var(--color-accent)] mb-1"
                data-testid={`track-step-title-${track.id}-${index}`}
              >
                {index + 1}. {step.step}
              </div>
              <p
                className="text-sm text-muted-foreground"
                data-testid={`track-step-description-${track.id}-${index}`}
              >
                {step.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mb-10">
        <h4 className="text-lg font-semibold text-foreground mb-4 text-center">
          Outcomes
        </h4>
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          variants={shouldReduceMotion ? undefined : containerVariants}
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate={shouldReduceMotion ? undefined : "visible"}
        >
          {track.outcomes.map((outcome) => (
            <motion.div
              key={outcome}
              variants={shouldReduceMotion ? undefined : badgeVariants}
            >
              <Badge variant="outline" className="py-2 px-4">
                {outcome}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="mb-10">
        <h4 className="text-lg font-semibold text-foreground mb-4 text-center">
          Sample {track.name === "Resala" ? "Sessions" : track.name === "Badir" ? "Roles" : "Opportunities"}
        </h4>
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={shouldReduceMotion ? undefined : containerVariants}
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate={shouldReduceMotion ? undefined : "visible"}
        >
          {track.sampleCards.map((card, index) => (
            <motion.div
              key={index}
              variants={shouldReduceMotion ? undefined : stepVariants}
              whileHover={
                !shouldReduceMotion
                  ? {
                      y: -4,
                      scale: 1.02,
                      boxShadow: "0 12px 32px -8px rgba(0,0,0,0.12)",
                      transition: { type: "spring", stiffness: 300, damping: 20 },
                    }
                  : undefined
              }
              whileTap={!shouldReduceMotion ? { scale: 0.98, y: -1 } : undefined}
            >
              <Card className="h-full hover-elevate" data-testid={`track-sample-card-${track.id}-${index}`}>
                <CardContent className="p-5">
                  <h5
                    className="font-semibold text-foreground mb-3"
                    data-testid={`track-sample-card-title-${track.id}-${index}`}
                  >
                    {card.title}
                  </h5>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    {"speaker" in card && (
                      <>
                        <p>Speaker: {card.speaker}</p>
                        <p>Format: {card.format}</p>
                        <p>Duration: {card.duration}</p>
                      </>
                    )}
                    {"commitment" in card && (
                      <>
                        <p>Commitment: {card.commitment}</p>
                        <p>Impact: {card.impact}</p>
                        <p>Location: {card.location}</p>
                      </>
                    )}
                    {"company" in card && (
                      <>
                        <p>Company: {card.company}</p>
                        <p>Duration: {card.duration}</p>
                        <p>Location: {card.location}</p>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="text-center">
        <Button size="lg" className="group" data-testid={`button-cta-${track.id}`}>
          {track.cta.label}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </motion.div>
  );
}

export function TrackNavigator({ activeTrack, onTrackChange }: TrackNavigatorProps) {
  const { tracks } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [direction, setDirection] = useState(0);
  const activeTrackData = tracks.items.find((t) => t.id === activeTrack) || tracks.items[0];
  const activeIndex = tracks.items.findIndex((t) => t.id === activeTrack);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (["resala", "badir", "nomakkin"].includes(hash)) {
      onTrackChange(hash);
    }
  }, [onTrackChange]);

  useEffect(() => {
    if (activeTrack) {
      window.history.replaceState(null, "", `#${activeTrack}`);
    }
  }, [activeTrack]);

  const handleTrackChange = (trackId: string) => {
    const newIndex = tracks.items.findIndex((t) => t.id === trackId);
    setDirection(newIndex > activeIndex ? 1 : -1);
    onTrackChange(trackId);
  };

  return (
    <section
      id="tracks"
      ref={sectionRef}
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary-weak)]"
      data-testid="tracks-section"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={tracks.title} subtitle={tracks.subtitle} />

        <div
          className="flex justify-center mb-2"
          role="tablist"
          aria-label="Track selection"
        >
          <div className="inline-flex bg-muted rounded-lg p-1 gap-1">
            {tracks.items.map((track) => {
              const isActive = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${track.id}`}
                  onClick={() => handleTrackChange(track.id)}
                  className={`relative px-6 py-2.5 text-sm font-medium rounded-md transition-all duration-150 ${
                    isActive
                      ? "text-primary bg-background shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`tab-${track.id}`}
                >
                  {track.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeTabIndicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-[var(--color-accent)]"
                      transition={shouldReduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`panel-${activeTrack}`}
          aria-labelledby={`tab-${activeTrack}`}
          style={{ overflow: "hidden" }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <TrackPanel
              key={activeTrack}
              track={activeTrackData}
              direction={direction}
              shouldReduceMotion={shouldReduceMotion}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
