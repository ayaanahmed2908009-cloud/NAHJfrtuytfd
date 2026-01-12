import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function ImpactSection() {
  const { impact } = siteContent;
  const [showAllTime, setShowAllTime] = useState(true);
  const metrics = showAllTime ? impact.metricsSinceFoundation : impact.metricsLastYear;

  return (
    <section 
      id="impact" 
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8"
      data-testid="impact-section"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={impact.title} subtitle={impact.subtitle} />

        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-lg text-muted-foreground">
            {impact.description}
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-muted rounded-lg p-1">
            <Button
              variant={showAllTime ? "default" : "ghost"}
              size="sm"
              onClick={() => setShowAllTime(true)}
              className={!showAllTime ? "text-muted-foreground" : ""}
              data-testid="button-since-founding"
            >
              Since Founding
            </Button>
            <Button
              variant={!showAllTime ? "default" : "ghost"}
              size="sm"
              onClick={() => setShowAllTime(false)}
              className={showAllTime ? "text-muted-foreground" : ""}
              data-testid="button-last-year"
            >
              Last Year
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={`${metric.label}-${showAllTime}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="text-center"
              data-testid={`impact-metric-${index}`}
            >
              <div className="relative inline-block">
                <span 
                  className="text-4xl md:text-5xl font-bold text-foreground"
                  data-testid={`impact-metric-value-${index}`}
                >
                  {metric.value.toLocaleString()}
                </span>
                <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[var(--color-accent)]" />
              </div>
              <p 
                className="mt-4 text-sm text-muted-foreground font-medium"
                data-testid={`impact-metric-label-${index}`}
              >
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
