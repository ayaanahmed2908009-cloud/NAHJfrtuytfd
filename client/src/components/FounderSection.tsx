import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";
import { siteContent } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function FounderSection() {
  const { founder } = siteContent;
  const [showMore, setShowMore] = useState(false);

  const initials = founder.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <section 
      id="founder" 
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8"
      data-testid="founder-section"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeader title="Founder's Message" align="center" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="relative inline-block mb-8">
            <Avatar className="w-24 h-24 mx-auto border-4 border-[var(--color-accent)] shadow-lg">
              <AvatarFallback className="text-2xl font-semibold bg-primary/10 text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className="relative max-w-2xl mx-auto mb-6">
            <Quote className="absolute -left-2 -top-2 w-8 h-8 text-[var(--color-accent)] opacity-30" />
            <blockquote className="text-xl md:text-2xl text-foreground italic leading-relaxed px-6">
              "{founder.quote}"
            </blockquote>
            <Quote className="absolute -right-2 -bottom-2 w-8 h-8 text-[var(--color-accent)] opacity-30 rotate-180" />
          </div>

          <div className="mb-4">
            <p className="font-semibold text-foreground">{founder.name}</p>
            <p className="text-sm text-muted-foreground">{founder.title}</p>
          </div>

          <div className="h-0.5 w-16 mx-auto bg-[var(--color-accent)] mb-6" />

          {!showMore ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMore(true)}
              className="text-primary"
              data-testid="button-read-more"
            >
              Read more
            </Button>
          ) : (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="text-muted-foreground max-w-xl mx-auto"
            >
              {founder.readMore}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
