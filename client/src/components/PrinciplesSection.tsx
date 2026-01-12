import { motion } from "framer-motion";
import { Layers, Target, Users, Heart } from "lucide-react";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { siteContent } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  target: Target,
  users: Users,
  heart: Heart,
};

export function PrinciplesSection() {
  const { principles } = siteContent;

  return (
    <section 
      id="principles" 
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary-weak)]"
      data-testid="principles-section"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeader title={principles.title} subtitle={principles.subtitle} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-3">
            {principles.items.map((principle, index) => {
              const Icon = iconMap[principle.icon] || Layers;
              return (
                <AccordionItem 
                  key={principle.title} 
                  value={`item-${index}`}
                  className="bg-background rounded-lg border px-6"
                  data-testid={`principle-${index}`}
                >
                  <AccordionTrigger className="py-5 hover:no-underline">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-left font-semibold text-foreground">
                        {principle.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-14">
                    <p className="text-muted-foreground">
                      {principle.description}
                    </p>
                    <div className="mt-3 h-0.5 w-12 bg-[var(--color-accent)]" />
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
