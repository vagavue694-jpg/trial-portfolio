import { motion, useScroll, useSpring } from 'motion/react';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[60] h-[3px] bg-stone-200/50 pointer-events-none"
    >
      <motion.div
        className="h-full w-full bg-stone-900 origin-left"
        style={{ scaleX }}
      />
    </div>
  );
}
