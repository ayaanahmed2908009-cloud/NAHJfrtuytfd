import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ 
  title, 
  subtitle, 
  align = "center",
  className = "" 
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      <h2 
        className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3"
        data-testid="section-title"
      >
        {title}
      </h2>
      {subtitle && (
        <p 
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
          data-testid="section-subtitle"
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
