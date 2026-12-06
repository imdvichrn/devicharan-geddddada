import React, { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useReducedMotion } from 'motion/react';

export interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  'aria-label'?: string;
}

/**
 * MagneticButton — Tactile Physics-Based Spring Interaction Component
 *
 * Pulls buttons and interactive links slightly toward the cursor on fine-pointer desktop
 * devices using motion/react springs. Automatically disabled on touch & reduced-motion devices.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  as = 'button',
  href,
  target,
  rel,
  disabled,
  'aria-label': ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setIsFinePointer(mq.matches);
    sync();

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', sync);
      return () => mq.removeEventListener('change', sync);
    }
    return undefined;
  }, []);

  const isMagneticActive = isFinePointer && !prefersReducedMotion && !disabled;

  const x = useSpring(0, { stiffness: 220, damping: 20, mass: 0.2 });
  const y = useSpring(0, { stiffness: 220, damping: 20, mass: 0.2 });

  useEffect(() => {
    if (!isMagneticActive) {
      x.set(0);
      y.set(0);
    }
  }, [isMagneticActive, x, y]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isMagneticActive) return;
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    x.set(distanceX * 0.28);
    y.set(distanceY * 0.28);
  };

  const handleMouseLeave = () => {
    if (!isMagneticActive) return;
    x.set(0);
    y.set(0);
  };

  const Component = as === 'a' ? motion.a : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={isMagneticActive ? handleMouseMove : undefined}
      onMouseLeave={isMagneticActive ? handleMouseLeave : undefined}
      style={isMagneticActive ? { x, y } : undefined}
      className="inline-block"
    >
      <Component
        onClick={onClick}
        href={href}
        target={target}
        rel={rel}
        disabled={disabled}
        aria-label={ariaLabel}
        className={`relative inline-flex items-center justify-center transition-transform active:scale-95 ${className}`}
      >
        {children}
      </Component>
    </motion.div>
  );
}

export default MagneticButton;
