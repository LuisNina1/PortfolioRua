import React, { ReactNode } from 'react';
import { motion } from 'motion/react';

interface AnimatedSectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export function AnimatedSection({ children, id, className = '' }: AnimatedSectionProps) {
  return (
    <section id={id} className={`w-full overflow-hidden ${className}`}>
      {children}
    </section>
  );
}

export const revealVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.15,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};
