import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Presentation, Clock, Briefcase } from "lucide-react";
import { siteContent } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  presentation: Presentation,
  clock: Clock,
  briefcase: Briefcase,
};

function AnimatedCounter({ 
  value, 
  duration = 2000,
  shouldAnimate 
}: { 
  value: number; 
  duration?: number;
  shouldAnimate: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration, shouldAnimate]);

  return <span>{count.toLocaleString()}</span>;
}

export function MetricsSection() {
  const { metrics } = siteContent;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id="metrics" 
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary-weak)]"
      data-testid="metrics-section"
    >
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeader title={metrics.title} subtitle={metrics.subtitle} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {metrics.items.map((metric, index) => {
            const Icon = iconMap[metric.icon] || Users;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div 
                      className="flex flex-col items-center cursor-help"
                      data-testid={`metric-${metric.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="relative">
                        <span 
                          className="text-4xl md:text-5xl font-bold text-foreground"
                          data-testid={`metric-value-${metric.label.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          <AnimatedCounter value={metric.value} shouldAnimate={isInView} />
                        </span>
                        <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[var(--color-accent)]" />
                      </div>
                      <p 
                        className="mt-4 text-sm text-muted-foreground font-medium"
                        data-testid={`metric-label-${metric.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {metric.label}
                      </p>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{metric.tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
