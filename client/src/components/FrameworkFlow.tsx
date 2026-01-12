import { motion } from "framer-motion";
import { Lightbulb, HandHeart, Rocket } from "lucide-react";
import { siteContent } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

const stepIcons = [Lightbulb, HandHeart, Rocket];

interface FrameworkFlowProps {
  onStepClick: (trackId: string) => void;
  activeTrack?: string;
}

export function FrameworkFlow({ onStepClick, activeTrack }: FrameworkFlowProps) {
  const { framework } = siteContent;

  return (
    <section 
      id="framework" 
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8"
      data-testid="framework-section"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={framework.title} subtitle={framework.subtitle} />

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-[16.67%] right-[16.67%] h-0.5 -translate-y-1/2">
            <div className="h-full bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-40" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {framework.steps.map((step, index) => {
              const Icon = stepIcons[index];
              const isActive = activeTrack === step.id;
              
              return (
                <motion.button
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  onClick={() => onStepClick(step.id)}
                  className={`relative text-center group cursor-pointer p-6 rounded-lg transition-colors hover-elevate ${
                    isActive ? "bg-primary/5" : ""
                  }`}
                  data-testid={`framework-step-${step.id}`}
                  aria-label={`Go to ${step.track} track`}
                >
                  <div className="relative z-10">
                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 transition-colors ${
                      isActive ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary group-hover:bg-primary/20"
                    }`}>
                      <Icon className="w-7 h-7" />
                    </div>

                    <div 
                      className="text-sm font-semibold text-[var(--color-accent)] mb-1"
                      data-testid={`framework-step-number-${step.id}`}
                    >
                      Step {step.number}
                    </div>

                    <h3 
                      className="text-2xl font-bold text-foreground mb-2"
                      data-testid={`framework-step-title-${step.id}`}
                    >
                      {step.title}
                    </h3>

                    <div className={`relative inline-block ${isActive ? "after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-[var(--color-accent)]" : ""}`}>
                      <span 
                        className="text-lg font-medium text-primary"
                        data-testid={`framework-step-track-${step.id}`}
                      >
                        {step.track}
                      </span>
                    </div>

                    <p 
                      className="mt-3 text-muted-foreground text-sm"
                      data-testid={`framework-step-description-${step.id}`}
                    >
                      {step.description}
                    </p>
                  </div>

                  {index < framework.steps.length - 1 && (
                    <div className="md:hidden flex justify-center my-4">
                      <div className="w-0.5 h-8 bg-[var(--color-accent)] opacity-40" />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
