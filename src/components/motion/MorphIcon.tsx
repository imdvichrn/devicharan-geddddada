import { motion, useReducedMotion } from 'motion/react';
import { springPresets, transitionPresets } from '@/lib/motion';

export type MorphIconVariant = 'menu-close' | 'plus-minus' | 'arrow-check' | 'copy-check';

export interface MorphIconProps {
  variant: MorphIconVariant;
  active: boolean;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

/**
 * MorphIcon — Reduced-motion-safe SVG path & stroke morphing primitive.
 * Supports:
 * - menu-close: hamburger menu <-> close X
 * - plus-minus: accordion plus (+) <-> minus (-)
 * - arrow-check: arrow-right (->) <-> confirmed checkmark
 * - copy-check: copy sheets <-> confirmed checkmark
 */
export function MorphIcon({
  variant,
  active,
  size = 16,
  strokeWidth = 1.85,
  className = '',
}: MorphIconProps) {
  const prefersReducedMotion = useReducedMotion();
  const springTransition = prefersReducedMotion ? { duration: 0.01 } : springPresets.snappy;
  const quickTransition = prefersReducedMotion ? { duration: 0.01 } : transitionPresets.quick;

  if (variant === 'menu-close') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`shrink-0 ${className}`}
        aria-hidden="true"
      >
        <motion.path
          initial={false}
          animate={{ d: active ? 'M6 6L18 18' : 'M4 7L20 7' }}
          transition={springTransition}
        />
        <motion.path
          initial={false}
          d="M4 12L20 12"
          animate={{
            opacity: active ? 0 : 1,
            scaleX: active ? 0.25 : 1,
          }}
          style={{ transformOrigin: '12px 12px' }}
          transition={quickTransition}
        />
        <motion.path
          initial={false}
          animate={{ d: active ? 'M6 18L18 6' : 'M4 17L20 17' }}
          transition={springTransition}
        />
      </svg>
    );
  }

  if (variant === 'plus-minus') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`shrink-0 ${className}`}
        aria-hidden="true"
      >
        <path d="M5 12L19 12" />
        <motion.path
          initial={false}
          d="M12 5L12 19"
          animate={{
            rotate: active ? 90 : 0,
            opacity: active ? 0 : 1,
            scaleY: active ? 0.4 : 1,
          }}
          style={{ transformOrigin: '12px 12px' }}
          transition={springTransition}
        />
      </svg>
    );
  }

  if (variant === 'arrow-check') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`shrink-0 overflow-visible ${className}`}
        aria-hidden="true"
      >
        <motion.g
          initial={false}
          animate={{
            opacity: active ? 0 : 1,
            x: active ? 4 : 0,
            scale: active ? 0.85 : 1,
          }}
          style={{ transformOrigin: '12px 12px' }}
          transition={quickTransition}
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </motion.g>
        <motion.path
          initial={false}
          d="M5 12.5l4.5 4.5L19 7.5"
          animate={{
            pathLength: active ? 1 : 0,
            opacity: active ? 1 : 0,
            scale: active ? 1 : 0.85,
          }}
          style={{ transformOrigin: '12px 12px' }}
          transition={springTransition}
        />
      </svg>
    );
  }

  // variant === 'copy-check'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <motion.g
        initial={false}
        animate={{
          opacity: active ? 0 : 1,
          scale: active ? 0.8 : 1,
        }}
        style={{ transformOrigin: '12px 12px' }}
        transition={quickTransition}
      >
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </motion.g>
      <motion.path
        initial={false}
        d="M5 12.5l4.5 4.5L19 7.5"
        animate={{
          pathLength: active ? 1 : 0,
          opacity: active ? 1 : 0,
          scale: active ? 1 : 0.8,
        }}
        style={{ transformOrigin: '12px 12px' }}
        transition={springTransition}
      />
    </svg>
  );
}

export default MorphIcon;
