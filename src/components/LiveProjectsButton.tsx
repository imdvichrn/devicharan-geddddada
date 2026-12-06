import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { easePresets } from '@/lib/motion';

interface LiveProjectsButtonProps {
  href?: string;
  label?: string;
}

export function LiveProjectsButton({
  href = "https://github.com/imdvichrn/imdvichrn",
  label = "View Live Projects",
}: LiveProjectsButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative inline-flex items-center justify-center gap-3 px-6 py-3 md:px-8 md:py-4 rounded-2xl cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.05 : 0.4, ease: easePresets.apple }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
    >
      {/* Outer glow effect */}
      <motion.div
        className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/40 via-accent/40 to-primary/40 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
        animate={
          prefersReducedMotion
            ? undefined
            : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
        }
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ backgroundSize: '200% 200%' }}
      />

      {/* Outer stroke border */}
      <div className="absolute inset-0 rounded-2xl p-[2px]">
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/60 via-accent/60 to-primary/60 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundSize: '200% 100%' }}
        />
      </div>

      {/* Inner background */}
      <div className="absolute inset-[2px] rounded-[14px] bg-background/90 backdrop-blur-xl group-hover:bg-background/80 transition-colors duration-300" />

      {/* Top highlight */}
      <div className="absolute inset-[2px] rounded-[14px] bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-primary" aria-hidden="true" />
      </div>

      <span className="relative z-10 text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors">
        {label}
      </span>

      <div className="relative z-10">
        <ExternalLink className="w-4 h-4 md:w-5 md:h-5 text-primary/80 group-hover:text-primary transition-colors duration-300" aria-hidden="true" />
      </div>
    </motion.a>
  );
}
