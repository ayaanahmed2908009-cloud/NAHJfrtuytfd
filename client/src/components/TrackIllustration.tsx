import { motion } from "framer-motion";

export function TrackIllustration() {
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
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      />
      <motion.path
        d="M 200 100 Q 200 80 200 30"
        stroke="url(#lineGradient)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.path
        d="M 200 100 Q 260 60 320 40"
        stroke="url(#lineGradient)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.7 }}
      />
      
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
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
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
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
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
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
