import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Heart, Handshake, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "./SectionHeader";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "graduation-cap": GraduationCap,
  "hand-helping": Heart,
  handshake: Handshake,
};

interface PathCardsProps {
  onCardClick: (href: string, tab?: string) => void;
}

interface PathCard {
  title: string;
  description: string;
  icon: string;
  cta: {
    label: string;
    href: string;
    tab?: string;
  };
}

interface PathCardsContent {
  title: string;
  subtitle: string;
  cards: PathCard[];
}

export function PathCards({ onCardClick }: PathCardsProps) {
  const { content } = useLanguage();
  
  const pathCards = (content as { pathCards?: PathCardsContent }).pathCards;
  
  if (!pathCards) {
    return null;
  }

  return (
    <section 
      id="paths" 
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--color-primary-weak)]"
      data-testid="paths-section"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader title={pathCards.title} subtitle={pathCards.subtitle} />

        <div className="grid md:grid-cols-3 gap-6">
          {pathCards.cards.map((card: PathCard, index: number) => {
            const Icon = iconMap[card.icon] || GraduationCap;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card 
                  className="h-full hover-elevate group cursor-pointer transition-all duration-200 hover:border-primary/30"
                  onClick={() => onCardClick(card.cta.href, card.cta.tab)}
                  data-testid={`path-card-${index}`}
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>

                    <h3 
                      className="text-xl font-semibold text-foreground mb-2"
                      data-testid={`path-card-title-${index}`}
                    >
                      {card.title}
                    </h3>

                    <p 
                      className="text-muted-foreground mb-6 flex-1"
                      data-testid={`path-card-description-${index}`}
                    >
                      {card.description}
                    </p>

                    <Button 
                      variant="ghost" 
                      className="w-full justify-between group/btn"
                      data-testid={`button-path-${index}`}
                    >
                      {card.cta.label}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
