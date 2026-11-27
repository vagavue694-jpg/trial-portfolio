import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

interface ScrollProgressProps {
  isScrolled?: boolean;
}

export default function ScrollProgress({ isScrolled = false }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className={`absolute bottom-0 inset-x-0 h-[3px] pointer-events-none transition-colors duration-300 ${
        isScrolled ? 'bg-stone-200/80' : 'bg-stone-200/35'
      }`}
    >
      <motion.div
        className="h-full w-full bg-stone-900 origin-left"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
      />
    </div>
  );
}
